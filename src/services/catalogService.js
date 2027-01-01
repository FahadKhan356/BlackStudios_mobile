import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  where,
} from 'firebase/firestore';
import { db } from '../config/firebaseConfig';
import { COLLECTIONS, DEFAULT_STUDIO_ID } from '../db/firestoreSchema';
import { MOBILE_BARBERS } from '../data/mobileData';

function normalizeServiceDoc(id, data) {
  return {
    id,
    studioId: data.studioId || DEFAULT_STUDIO_ID,
    category: data.category || 'haircuts',
    name: data.name || 'Service',
    description: data.description || '',
    priceCents: typeof data.priceCents === 'number' ? data.priceCents : 0,
    price:
      typeof data.priceCents === 'number'
        ? Math.round(data.priceCents / 100)
        : data.price || 0,
    durationMinutes:
      typeof data.durationMinutes === 'number'
        ? data.durationMinutes
        : data.duration || 30,
    duration:
      typeof data.durationMinutes === 'number'
        ? data.durationMinutes
        : data.duration || 30,
    tag: data.tag || null,
    badge: data.badge || null,
    isSignature: Boolean(data.isSignature),
    isVip: Boolean(data.isVip),
    isActive: data.isActive !== false,
    sortOrder: data.sortOrder ?? 99,
    steps: Array.isArray(data.steps) ? data.steps : [],
    recommendedAddOns: Array.isArray(data.recommendedAddOnIds)
      ? data.recommendedAddOnIds
      : [],
    recommendedBarberIds: Array.isArray(data.recommendedBarberIds)
      ? data.recommendedBarberIds
      : [],
  };
}

function normalizeBarberDoc(id, data) {
  const localSeed = MOBILE_BARBERS.find((b) => b.id === id);
  const cutsNum = Number(data.cutsCompletedCount || 0);
  const cutsLabel =
    cutsNum >= 1000
      ? `${(cutsNum / 1000).toFixed(1)}k+`
      : String(cutsNum || localSeed?.cutsCompleted || '1k+');

  return {
    id,
    studioId: data.studioId || DEFAULT_STUDIO_ID,
    name: data.name || localSeed?.name || 'Barber',
    firstName: data.firstName || (data.name || '').split(' ')[0],
    role: data.role || 'Master Barber',
    craftTitle: data.craftTitle || data.role || 'Master Craftsman',
    specialty: data.specialty || '',
    specialties: Array.isArray(data.specialties) ? data.specialties : [],
    bio: data.bio || '',
    experienceYears: data.experienceYears ?? 8,
    experience: `${data.experienceYears ?? 8} Years`,
    cutsCompletedCount: cutsNum,
    cutsCompleted: cutsLabel,
    ratingAvg: Number(data.ratingAvg ?? 5.0),
    rating: Number(data.ratingAvg ?? 5.0).toFixed(1),
    reviewCount: Number(data.reviewCount ?? 0),
    chair: data.chairLabel || localSeed?.chair || 'Main Atelier',
    instagram: data.instagram || '',
    avatar: data.avatarUrl || localSeed?.avatar || '',
    bookingAvatar:
      data.bookingAvatarUrl || data.avatarUrl || localSeed?.bookingAvatar || '',
    apptAvatar:
      data.apptAvatarUrl || data.avatarUrl || localSeed?.apptAvatar || '',
    nextSlots: localSeed?.nextSlots || [
      'Today • 2:30 PM',
      'Tue • 11:15 AM',
      'Tue • 2:00 PM',
    ],
    reviews: localSeed?.reviews || [],
    isActive: data.isActive !== false,
    sortOrder: data.sortOrder ?? 99,
  };
}

function normalizeLookbookDoc(id, data) {
  return {
    id,
    studioId: data.studioId || DEFAULT_STUDIO_ID,
    title: data.title || '',
    subtitle: data.subtitle || '',
    category: data.category || 'fades',
    barberId: data.barberId || 'mateo',
    serviceId: data.serviceId || 'h3',
    formula: data.formula || '',
    duration: data.durationLabel || '45 min',
    image: data.imageUrl || '',
    isFeatured: Boolean(data.isFeatured),
    sortOrder: data.sortOrder ?? 99,
  };
}

function normalizeRewardDoc(id, data) {
  return {
    id,
    studioId: data.studioId || DEFAULT_STUDIO_ID,
    title: data.title || '',
    subtitle: data.subtitle || '',
    points: Number(data.pointsCost ?? 0),
    pointsCost: Number(data.pointsCost ?? 0),
    icon: data.icon || 'stars',
    tag: data.tag || 'VIP PERK',
    isActive: data.isActive !== false,
    sortOrder: data.sortOrder ?? 99,
  };
}

/**
 * Fetches all 5 public catalog collections from Cloud Firestore in parallel.
 */
export async function fetchStudioCatalog() {
  const [studioSnap, servicesSnap, barbersSnap, lookbookSnap, rewardsSnap] =
    await Promise.all([
      getDoc(doc(db, COLLECTIONS.STUDIOS, DEFAULT_STUDIO_ID)),
      getDocs(
        query(
          collection(db, COLLECTIONS.SERVICES),
          where('isActive', '==', true),
          orderBy('sortOrder', 'asc')
        )
      ),
      getDocs(
        query(
          collection(db, COLLECTIONS.BARBERS),
          where('isActive', '==', true),
          orderBy('sortOrder', 'asc')
        )
      ),
      getDocs(
        query(
          collection(db, COLLECTIONS.LOOKBOOK),
          orderBy('sortOrder', 'asc')
        )
      ),
      getDocs(
        query(
          collection(db, COLLECTIONS.LOYALTY_REWARDS),
          where('isActive', '==', true),
          orderBy('sortOrder', 'asc')
        )
      ),
    ]);

  const studio = studioSnap.exists()
    ? { id: studioSnap.id, ...studioSnap.data() }
    : null;

  const services = servicesSnap.docs.map((d) =>
    normalizeServiceDoc(d.id, d.data())
  );
  const barbers = barbersSnap.docs.map((d) =>
    normalizeBarberDoc(d.id, d.data())
  );
  const lookbook = lookbookSnap.docs.map((d) =>
    normalizeLookbookDoc(d.id, d.data())
  );
  const loyaltyRewards = rewardsSnap.docs.map((d) =>
    normalizeRewardDoc(d.id, d.data())
  );

  return { studio, services, barbers, lookbook, loyaltyRewards };
}
