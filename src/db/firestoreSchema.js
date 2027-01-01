/**
 * BlackLine Studios Mobile — Canonical Cloud Firestore Schema & Collection Constants
 *
 * Pure DB architecture definition (NO CRUD/query execution wired here yet).
 * Keeps collection paths, enum values, deterministic slot lock IDs, and
 * document shape builders centralized for when CRUD is enabled.
 */

export const COLLECTIONS = {
  STUDIOS: 'studios',
  SERVICES: 'services',
  BARBERS: 'barbers',
  LOOKBOOK: 'lookbook',
  LOYALTY_REWARDS: 'loyaltyRewards',
  USERS: 'users',
  APPOINTMENTS: 'appointments',
  SLOT_LOCKS: 'slotLocks',
};

export const SUBCOLLECTIONS = {
  BARBER_REVIEWS: 'reviews',
  USER_NOTIFICATIONS: 'notifications',
  USER_LOYALTY_LEDGER: 'loyaltyLedger',
  USER_REDEEMED_REWARDS: 'redeemedRewards',
};

export const DEFAULT_STUDIO_ID = 'flagship-babcock';

export const USER_ROLES = {
  PATRON: 'patron',
  BARBER: 'barber',
  ADMIN: 'admin',
};

export const SERVICE_CATEGORIES = {
  HAIRCUTS: 'haircuts',
  BEARD: 'beard',
  COMBOS: 'combos',
};

export const LOOKBOOK_CATEGORIES = {
  FADES: 'fades',
  CROPS: 'crops',
  BEARD: 'beard',
  CLASSIC: 'classic',
};

export const APPOINTMENT_STATUS = {
  CONFIRMED: 'confirmed',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  NO_SHOW: 'no_show',
};

export const PAYMENT_STATUS = {
  PAY_IN_STUDIO: 'pay_in_studio',
  PAID: 'paid',
  REFUNDED: 'refunded',
};

export const NOTIFICATION_CATEGORIES = {
  BOOKINGS: 'bookings',
  VIP: 'vip',
  SYSTEM: 'system',
};

export const SLOT_LOCK_STATUS = {
  BOOKED: 'booked',
  BLOCKED: 'blocked',
};

export const REWARD_REDEMPTION_STATUS = {
  ACTIVE: 'active',
  USED: 'used',
  EXPIRED: 'expired',
};

/**
 * Generates deterministic slot lock document IDs to prevent double booking
 * atomically inside a Firestore transaction:
 * e.g. buildSlotLockId('mateo', '2024-10-15', '14:00') -> 'mateo_2024-10-15_1400'
 */
export function buildSlotLockId(barberId, dateKey, time24h) {
  const cleanBarber = String(barberId || '').trim().toLowerCase();
  const cleanDate = String(dateKey || '').trim();
  const cleanTime = String(time24h || '').replace(/[^0-9]/g, '');
  return `${cleanBarber}_${cleanDate}_${cleanTime}`;
}

/**
 * Converts 12-hour slot labels like '02:00 PM' into normalized 24-hour '14:00'.
 */
export function to24HourSlot(timeLabel) {
  const match = String(timeLabel || '')
    .trim()
    .match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return String(timeLabel || '').trim();
  let hours = parseInt(match[1], 10);
  const minutes = match[2];
  const meridiem = match[3].toUpperCase();
  if (meridiem === 'PM' && hours !== 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;
  return `${String(hours).padStart(2, '0')}:${minutes}`;
}

/**
 * Default initial document factory for a newly registered patron under users/{uid}.
 */
export function createPatronUserDoc({
  uid,
  name,
  email = '',
  phone = '',
  memberCode,
  referralCode,
  createdAt,
}) {
  const trimmedName = String(name || 'VIP Patron').trim();
  const firstName = trimmedName.split(/\s+/)[0] || 'Patron';

  return {
    uid,
    role: USER_ROLES.PATRON,
    name: trimmedName,
    firstName,
    phone,
    email,
    avatarUrl: null,
    memberCode: memberCode || `#BLS-${uid.slice(0, 4).toUpperCase()}`,
    referralCode:
      referralCode || `${firstName.toUpperCase().slice(0, 6)}-VIP25`,
    memberSince: String(new Date().getFullYear()),
    tier: 'TIER I • FOUNDING VIP',
    loyaltyPoints: 0,
    visitsCount: 0,
    attendanceScore: 100,
    preferredBarberId: 'mateo',
    preferences: {
      smsAlerts: true,
      calendarSync: true,
      beveragePref: 'Single-Malt / Espresso',
    },
    barberFormula: {
      fadeType: 'Low Drop Skin Fade',
      guardSize: '#1.5 Blend',
      topStyle: 'Textured Scissor Crop',
      neckline: 'Natural Tapered',
      beardStyle: 'Straight-Razor Cheek Sculpt',
      towelFinish: 'Warm Eucalyptus Steam',
      notes: '',
      updatedAt: createdAt,
    },
    savedLookIds: [],
    createdAt,
    updatedAt: createdAt,
  };
}

/**
 * Canonical appointment document factory for appointments/{appointmentId}.
 */
export function createAppointmentDoc({
  refCode,
  studioId = DEFAULT_STUDIO_ID,
  userId,
  patronName,
  patronPhone,
  barber,
  services,
  dateKey,
  timeSlotLabel,
  scheduledAt,
  barberNotes = '',
  createdAt,
}) {
  const time24h = to24HourSlot(timeSlotLabel);
  const slotLockId = buildSlotLockId(barber.id, dateKey, time24h);
  const servicesSnapshot = services.map((svc) => ({
    id: svc.id,
    name: svc.name,
    priceCents: Math.round((svc.priceCents ?? svc.price * 100)),
    durationMinutes: svc.durationMinutes ?? svc.duration,
  }));
  const totalPriceCents = servicesSnapshot.reduce(
    (sum, s) => sum + s.priceCents,
    0
  );
  const totalDurationMinutes = servicesSnapshot.reduce(
    (sum, s) => sum + s.durationMinutes,
    0
  );

  return {
    refCode,
    studioId,
    userId,
    patronName,
    patronPhone,
    barberId: barber.id,
    barberName: barber.name,
    barberRole: barber.role,
    barberAvatarUrl: barber.apptAvatarUrl || barber.apptAvatar || barber.avatar,
    serviceIds: servicesSnapshot.map((s) => s.id),
    servicesSnapshot,
    serviceTitle: servicesSnapshot.map((s) => s.name).join(' + '),
    totalPriceCents,
    totalDurationMinutes,
    dateKey,
    timeSlot: time24h,
    timeSlotLabel,
    slotLockId,
    scheduledAt,
    status: APPOINTMENT_STATUS.CONFIRMED,
    paymentStatus: PAYMENT_STATUS.PAY_IN_STUDIO,
    paymentMethod: null,
    barberNotes: String(barberNotes || '').slice(0, 500),
    calendarSynced: false,
    cancelReason: null,
    cancellationFeeWaived: true,
    cancelledAt: null,
    createdAt,
    updatedAt: createdAt,
  };
}

/**
 * Canonical zero-PII concurrency lock document for slotLocks/{slotLockId}.
 */
export function createSlotLockDoc({
  barberId,
  dateKey,
  timeSlotLabel,
  appointmentId,
  userId,
  createdAt,
}) {
  return {
    barberId,
    dateKey,
    timeSlot: to24HourSlot(timeSlotLabel),
    appointmentId,
    userId,
    status: SLOT_LOCK_STATUS.BOOKED,
    createdAt,
  };
}
