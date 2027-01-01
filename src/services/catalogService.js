import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
} from 'firebase/firestore';
import { db } from '../config/firebaseConfig';
import { COLLECTIONS, DEFAULT_STUDIO_ID } from '../db/firestoreSchema';

function normalizeServiceDoc(id, data) {
  return {
    id,
    studioId: data.studioId || DEFAULT_STUDIO_ID,
    category: data.category || 'haircuts',
    name: data.name || '',
    description: data.description || '',
    priceCents: typeof data.priceCents === 'number' ? data.priceCents : 0,
    price:
      typeof data.priceCents === 'number'
        ? Math.round(data.priceCents / 100)
        : 0,
    durationMinutes:
      typeof data.durationMinutes === 'number' ? data.durationMinutes : 0,
    duration:
      typeof data.durationMinutes === 'number' ? data.durationMinutes : 0,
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
  const cutsNum = Number(data.cutsCompletedCount || 0);
  const cutsLabel =
    cutsNum >= 1000 ? `${(cutsNum / 1000).toFixed(1)}k+` : String(cutsNum);

  return {
    id,
    studioId: data.studioId || DEFAULT_STUDIO_ID,
    name: data.name || '',
    firstName: data.firstName || (data.name || '').split(' ')[0] || '',
    role: data.role || '',
    craftTitle: data.craftTitle || data.role || '',
    specialty: data.specialty || '',
    specialties: Array.isArray(data.specialties) ? data.specialties : [],
    bio: data.bio || '',
    experienceYears: Number(data.experienceYears || 0),
    experience: `${Number(data.experienceYears || 0)} Years`,
    cutsCompletedCount: cutsNum,
    cutsCompleted: cutsLabel,
    ratingAvg: Number(data.ratingAvg || 0),
    rating: Number(data.ratingAvg || 0).toFixed(1),
    reviewCount: Number(data.reviewCount || 0),
    chair: data.chairLabel || '',
    instagram: data.instagram || '',
    avatar: data.avatarUrl || '',
    bookingAvatar: data.bookingAvatarUrl || data.avatarUrl || '',
    apptAvatar: data.apptAvatarUrl || data.avatarUrl || '',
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
    barberId: data.barberId || '',
    serviceId: data.serviceId || '',
    formula: data.formula || '',
    duration: data.durationLabel || '',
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
    points: Number(data.pointsCost || 0),
    pointsCost: Number(data.pointsCost || 0),
    icon: data.icon || 'stars',
    tag: data.tag || '',
    isActive: data.isActive !== false,
    sortOrder: data.sortOrder ?? 99,
  };
}

/**
 * Fetches all 5 live catalog collections from Cloud Firestore in parallel.
 * Uses automatic single-field sortOrder queries + client isActive filter
 * and Promise.allSettled so one collection never blocks the entire studio catalog.
 */
export async function fetchStudioCatalog() {
  const [studioRes, servicesRes, barbersRes, lookbookRes, rewardsRes] =
    await Promise.allSettled([
      getDoc(doc(db, COLLECTIONS.STUDIOS, DEFAULT_STUDIO_ID)),
      getDocs(
        query(collection(db, COLLECTIONS.SERVICES), orderBy('sortOrder', 'asc'))
      ),
      getDocs(
        query(collection(db, COLLECTIONS.BARBERS), orderBy('sortOrder', 'asc'))
      ),
      getDocs(
        query(collection(db, COLLECTIONS.LOOKBOOK), orderBy('sortOrder', 'asc'))
      ),
      getDocs(
        query(
          collection(db, COLLECTIONS.LOYALTY_REWARDS),
          orderBy('sortOrder', 'asc')
        )
      ),
    ]);

  const firstRejection = [
    studioRes,
    servicesRes,
    barbersRes,
    lookbookRes,
    rewardsRes,
  ].find((r) => r.status === 'rejected');

  const studio =
    studioRes.status === 'fulfilled' && studioRes.value.exists()
      ? { id: studioRes.value.id, ...studioRes.value.data() }
      : null;

  const services =
    servicesRes.status === 'fulfilled'
      ? servicesRes.value.docs
          .map((d) => normalizeServiceDoc(d.id, d.data()))
          .filter((s) => s.isActive)
      : [];

  const barbers =
    barbersRes.status === 'fulfilled'
      ? barbersRes.value.docs
          .map((d) => normalizeBarberDoc(d.id, d.data()))
          .filter((b) => b.isActive)
      : [];

  const lookbook =
    lookbookRes.status === 'fulfilled'
      ? lookbookRes.value.docs.map((d) => normalizeLookbookDoc(d.id, d.data()))
      : [];

  const loyaltyRewards =
    rewardsRes.status === 'fulfilled'
      ? rewardsRes.value.docs
          .map((d) => normalizeRewardDoc(d.id, d.data()))
          .filter((r) => r.isActive)
      : [];

  if (
    !studio &&
    services.length === 0 &&
    barbers.length === 0 &&
    firstRejection
  ) {
    throw firstRejection.reason;
  }

  return { studio, services, barbers, lookbook, loyaltyRewards };
}
