import {
  collection,
  doc,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from '../config/firebaseConfig';
import {
  COLLECTIONS,
  DEFAULT_STUDIO_ID,
  buildSlotLockId,
  createAppointmentDoc,
  createSlotLockDoc,
  to24HourSlot,
} from '../db/firestoreSchema';

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];
const MONTH_FULL = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/**
 * Generates upcoming bookable days with Firestore-valid YYYY-MM-DD dateKeys.
 */
export function buildUpcomingDays(count = 7) {
  const days = [];
  const base = new Date();
  for (let i = 0; i < count; i += 1) {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const dayName = DAY_NAMES[d.getDay()];
    const monthShort = MONTH_SHORT[d.getMonth()];
    const monthFull = MONTH_FULL[d.getMonth()];
    days.push({
      dateKey: `${yyyy}-${mm}-${dd}`,
      dayName,
      dayNum: dd,
      fullLabel: `${dayName}, ${monthShort} ${d.getDate()}`,
      monthYearLabel: `${monthFull} ${yyyy}`,
      hasDot: i > 0 && d.getDay() !== 0,
      closed: d.getDay() === 0,
    });
  }
  return days;
}

export function buildScheduledTimestamp(dateKey, time24h) {
  const [y, m, d] = String(dateKey).split('-').map((n) => parseInt(n, 10));
  const [hh, min] = String(time24h || '14:00')
    .split(':')
    .map((n) => parseInt(n, 10));
  const dt = new Date(y, (m || 1) - 1, d || 1, hh || 14, min || 0, 0, 0);
  return Timestamp.fromDate(dt);
}

/**
 * Real-time subscription to booked/blocked slotLocks for a barber on a dateKey.
 */
export function subscribeLockedSlots(barberId, dateKey, onUpdate, onError) {
  if (!barberId || !dateKey) return () => {};
  const q = query(
    collection(db, COLLECTIONS.SLOT_LOCKS),
    where('barberId', '==', barberId),
    where('dateKey', '==', dateKey)
  );
  return onSnapshot(
    q,
    (snap) => {
      const lockedSet = new Set();
      snap.forEach((docSnap) => {
        const data = docSnap.data();
        if (data?.timeSlot) {
          lockedSet.add(data.timeSlot);
        }
      });
      onUpdate(lockedSet);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

/**
 * Atomically locks slotLocks/{barberId}_{dateKey}_{HHmm} and writes appointments/{id}.
 * Prevents race-condition double booking on Spark Free Tier without Cloud Functions.
 */
export async function createAtomicBooking({
  userId,
  patronName,
  patronPhone,
  barber,
  services,
  dateKey,
  dateFullLabel,
  timeSlotLabel,
  barberNotes = '',
}) {
  const time24h = to24HourSlot(timeSlotLabel);
  const slotLockId = buildSlotLockId(barber.id, dateKey, time24h);
  const refCode = `#BLS-${Math.floor(8100 + Math.random() * 1800)}`;
  const scheduledAt = buildScheduledTimestamp(dateKey, time24h);

  const slotLockRef = doc(db, COLLECTIONS.SLOT_LOCKS, slotLockId);
  const appointmentRef = doc(collection(db, COLLECTIONS.APPOINTMENTS));

  const apptDoc = createAppointmentDoc({
    refCode,
    studioId: DEFAULT_STUDIO_ID,
    userId,
    patronName: patronName || 'VIP Patron',
    patronPhone: patronPhone || '',
    barber,
    services,
    dateKey,
    timeSlotLabel,
    scheduledAt,
    barberNotes,
    createdAt: serverTimestamp(),
  });

  const lockDoc = createSlotLockDoc({
    barberId: barber.id,
    dateKey,
    timeSlotLabel,
    appointmentId: appointmentRef.id,
    userId,
    createdAt: serverTimestamp(),
  });

  await runTransaction(db, async (tx) => {
    const existingLock = await tx.get(slotLockRef);
    if (existingLock.exists()) {
      throw new Error(
        'That time slot was just reserved. Please pick another time.'
      );
    }
    tx.set(slotLockRef, lockDoc);
    tx.set(appointmentRef, apptDoc);
  });

  return {
    id: appointmentRef.id,
    refCode,
    timingBadge: dateFullLabel || dateKey,
    timingIcon: 'schedule',
    isPrimaryTiming: true,
    status: 'Confirmed',
    barberRole: barber.role,
    barberCraftTitle: barber.craftTitle,
    barberRating: barber.rating,
    barberName: barber.name,
    barberId: barber.id,
    avatar: barber.apptAvatar || barber.avatar,
    serviceTitle: apptDoc.serviceTitle,
    dateKey,
    timeSlot: time24h,
    timeSlotLabel,
    slotLockId,
    dateTimeText: `${dateFullLabel || dateKey} • ${timeSlotLabel}`,
    durationText: `${apptDoc.totalDurationMinutes} min appointment window`,
    locationTitle: 'BlackLine Studios Flagship',
    locationSub: '1214 Babcock Rd, San Antonio, TX 78201',
    price: `$${(apptDoc.totalPriceCents / 100).toFixed(2)}`,
    primaryCard: true,
    calendarSynced: false,
  };
}

function formatDateKeyLabel(dateKey) {
  const parts = String(dateKey || '').split('-');
  if (parts.length !== 3) return dateKey || '';
  const dt = new Date(
    parseInt(parts[0], 10),
    parseInt(parts[1], 10) - 1,
    parseInt(parts[2], 10)
  );
  if (Number.isNaN(dt.getTime())) return dateKey;
  return `${DAY_NAMES[dt.getDay()]}, ${MONTH_SHORT[dt.getMonth()]} ${dt.getDate()}`;
}

function normalizeAppointmentDoc(id, data, index) {
  const dateLabel = formatDateKeyLabel(data.dateKey);
  const timeLabel = data.timeSlotLabel || data.timeSlot || '';
  const priceDollars =
    typeof data.totalPriceCents === 'number'
      ? `$${(data.totalPriceCents / 100).toFixed(2)}`
      : '$0.00';
  const scheduledMs =
    data.scheduledAt && typeof data.scheduledAt.toMillis === 'function'
      ? data.scheduledAt.toMillis()
      : 0;

  return {
    id,
    refCode: data.refCode || '#BLS-8492',
    timingBadge: dateLabel,
    timingIcon: index === 0 ? 'schedule' : 'calendar-today',
    isPrimaryTiming: index === 0,
    status:
      data.status === 'confirmed'
        ? 'Confirmed'
        : data.status === 'completed'
        ? 'Fulfilled'
        : 'Cancelled',
    rawStatus: data.status,
    barberRole: data.barberRole || 'Master Barber',
    barberName: data.barberName || 'Mateo Cruz',
    barberId: data.barberId || 'mateo',
    avatar: data.barberAvatarUrl || '',
    serviceTitle: data.serviceTitle || 'Studio Appointment',
    dateKey: data.dateKey,
    timeSlot: data.timeSlot,
    timeSlotLabel: timeLabel,
    slotLockId: data.slotLockId,
    scheduledMs,
    dateTimeText: `${dateLabel} • ${timeLabel}`,
    dateText:
      data.status === 'cancelled'
        ? `Cancelled • ${dateLabel}`
        : `${dateLabel} • Completed`,
    durationText: `${data.totalDurationMinutes || 45} min appointment window`,
    locationTitle: '1214 Babcock Rd, Studio 4B',
    locationSub: 'San Antonio, TX • Flagship',
    price: priceDollars,
    primaryCard: index === 0,
    calendarSynced: Boolean(data.calendarSynced),
    feeNote: data.cancellationFeeWaived !== false ? 'Fee Waived' : 'Policy Applied',
    policyNote:
      data.cancelReason ||
      'Canceled more than 2 hours in advance in compliance with studio terms.',
  };
}

/**
 * Real-time subscription to all appointments owned by a Firebase Auth user.
 */
export function subscribeUserAppointments(userId, onUpdate, onError) {
  if (!userId) return () => {};
  const q = query(
    collection(db, COLLECTIONS.APPOINTMENTS),
    where('userId', '==', userId)
  );
  return onSnapshot(
    q,
    (snap) => {
      const rawDocs = snap.docs.map((d) => ({ id: d.id, data: d.data() }));
      const upcomingRaw = rawDocs
        .filter((r) => r.data.status === 'confirmed')
        .sort(
          (a, b) =>
            (a.data.scheduledAt?.toMillis?.() || 0) -
            (b.data.scheduledAt?.toMillis?.() || 0)
        );
      const pastRaw = rawDocs
        .filter((r) => r.data.status === 'completed')
        .sort(
          (a, b) =>
            (b.data.scheduledAt?.toMillis?.() || 0) -
            (a.data.scheduledAt?.toMillis?.() || 0)
        );
      const cancelledRaw = rawDocs
        .filter(
          (r) => r.data.status === 'cancelled' || r.data.status === 'no_show'
        )
        .sort(
          (a, b) =>
            (b.data.updatedAt?.toMillis?.() || 0) -
            (a.data.updatedAt?.toMillis?.() || 0)
        );

      onUpdate({
        upcoming: upcomingRaw.map((r, i) =>
          normalizeAppointmentDoc(r.id, r.data, i)
        ),
        past: pastRaw.map((r, i) => normalizeAppointmentDoc(r.id, r.data, i)),
        cancelled: cancelledRaw.map((r, i) =>
          normalizeAppointmentDoc(r.id, r.data, i)
        ),
      });
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

/**
 * Cancels an appointment and atomically releases its slotLock so the chair reopens.
 */
export async function cancelAppointmentTransaction({
  appointmentId,
  slotLockId,
  cancelReason = 'Canceled more than 2 hours in advance in compliance with studio terms.',
}) {
  const apptRef = doc(db, COLLECTIONS.APPOINTMENTS, appointmentId);
  const lockRef = slotLockId ? doc(db, COLLECTIONS.SLOT_LOCKS, slotLockId) : null;

  await runTransaction(db, async (tx) => {
    const apptSnap = await tx.get(apptRef);
    if (!apptSnap.exists()) {
      throw new Error('Appointment not found.');
    }
    if (lockRef) {
      const lockSnap = await tx.get(lockRef);
      if (lockSnap.exists()) {
        tx.delete(lockRef);
      }
    }
    tx.update(apptRef, {
      status: 'cancelled',
      cancelledAt: serverTimestamp(),
      cancelReason: String(cancelReason).slice(0, 300),
      cancellationFeeWaived: true,
      updatedAt: serverTimestamp(),
    });
  });
}

/**
 * Atomically reschedules an appointment: checks & acquires new slotLock,
 * releases old slotLock, and updates the appointment schedule fields.
 */
export async function rescheduleAppointmentTransaction({
  appointment,
  newDateKey,
  newTimeSlotLabel,
  userId,
}) {
  const newTime24h = to24HourSlot(newTimeSlotLabel);
  const newSlotLockId = buildSlotLockId(
    appointment.barberId,
    newDateKey,
    newTime24h
  );
  const newScheduledAt = buildScheduledTimestamp(newDateKey, newTime24h);

  const apptRef = doc(db, COLLECTIONS.APPOINTMENTS, appointment.id);
  const newLockRef = doc(db, COLLECTIONS.SLOT_LOCKS, newSlotLockId);
  const oldLockRef =
    appointment.slotLockId && appointment.slotLockId !== newSlotLockId
      ? doc(db, COLLECTIONS.SLOT_LOCKS, appointment.slotLockId)
      : null;

  await runTransaction(db, async (tx) => {
    const newLockSnap = await tx.get(newLockRef);
    if (newLockSnap.exists()) {
      throw new Error('Selected time slot is already booked. Pick another slot.');
    }
    if (oldLockRef) {
      const oldLockSnap = await tx.get(oldLockRef);
      if (oldLockSnap.exists()) {
        tx.delete(oldLockRef);
      }
    }
    tx.set(
      newLockRef,
      createSlotLockDoc({
        barberId: appointment.barberId,
        dateKey: newDateKey,
        timeSlotLabel: newTimeSlotLabel,
        appointmentId: appointment.id,
        userId,
        createdAt: serverTimestamp(),
      })
    );
    tx.update(apptRef, {
      dateKey: newDateKey,
      timeSlot: newTime24h,
      timeSlotLabel: newTimeSlotLabel,
      slotLockId: newSlotLockId,
      scheduledAt: newScheduledAt,
      updatedAt: serverTimestamp(),
    });
  });
}

/**
 * Marks an appointment's calendarSynced flag in Firestore.
 */
export async function markAppointmentCalendarSynced(appointmentId) {
  const apptRef = doc(db, COLLECTIONS.APPOINTMENTS, appointmentId);
  await updateDoc(apptRef, {
    calendarSynced: true,
    updatedAt: serverTimestamp(),
  });
}
