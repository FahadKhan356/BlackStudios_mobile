import {
  collection,
  doc,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  Timestamp,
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
