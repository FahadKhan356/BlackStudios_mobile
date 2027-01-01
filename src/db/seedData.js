import {
  ALL_MOBILE_SERVICES,
  LOOKBOOK_ITEMS,
  LOUNGE_MENU,
  LOYALTY_REWARDS,
  MOBILE_BARBERS,
  STUDIO_HOURS,
} from '../data/mobileData';
import { DEFAULT_STUDIO_ID } from './firestoreSchema';

/**
 * BlackLine Studios Mobile — Rule-Compliant Firestore Seed Catalog Dataset
 *
 * Ready for admin/CLI seeding once CRUD integration is requested.
 * Matches every schema validator in firestore.rules and docs/FIRESTORE_DB_DESIGN.md.
 */

export const SEED_STUDIO_DOC = {
  id: DEFAULT_STUDIO_ID,
  name: 'BlackLine Studios Flagship',
  tagline: 'Atelier Obsidian Grooming & Craft Lounge',
  address: '1214 Babcock Rd, Studio 4B',
  suite: 'Studio 4B',
  city: 'San Antonio',
  state: 'TX',
  zip: '78201',
  phone: '(210) 555-0198',
  smsDesk: '(210) 555-0198',
  timezone: 'America/Chicago',
  coordinates: { lat: 29.4869, lng: -98.5542 },
  isOpenOverride: null,
  cancellationWindowHours: 2,
  loyaltyPointsPerDollar: 1,
  parkingNotes:
    'Complimentary reserved patron parking directly behind Building B. Private entry at Studio 4B.',
  weeklyHours: STUDIO_HOURS.map((h) => ({
    day: h.day,
    label: h.hours,
    isClosed: false,
  })),
  loungeMenu: LOUNGE_MENU.map((drink) => ({
    id: drink.id,
    name: drink.name,
    detail: drink.detail,
    icon: drink.icon,
    complimentary: drink.complimentary,
  })),
};

const SIGNATURE_IDS = new Set(['h3', 'h1', 'b1', 'c1']);

export const SEED_SERVICES = ALL_MOBILE_SERVICES.map((svc, idx) => ({
  id: svc.id,
  studioId: DEFAULT_STUDIO_ID,
  category: svc.category,
  name: svc.name,
  description: svc.description,
  priceCents: svc.price * 100,
  priceDisplay: svc.price,
  durationMinutes: svc.duration,
  tag: svc.tag || null,
  badge: svc.badge || null,
  isSignature: SIGNATURE_IDS.has(svc.id),
  isVip: svc.id === 'c1',
  isActive: true,
  sortOrder: idx + 1,
  steps: svc.steps || [],
  recommendedAddOnIds: svc.recommendedAddOns || [],
  recommendedBarberIds: svc.recommendedBarberIds || [],
}));

export const SEED_BARBERS = MOBILE_BARBERS.map((barber, idx) => ({
  id: barber.id,
  studioId: DEFAULT_STUDIO_ID,
  staffUid: null,
  name: barber.name,
  firstName: barber.name.split(' ')[0],
  role: barber.role,
  craftTitle: barber.craftTitle,
  specialty: barber.specialty,
  specialties: barber.specialties || [],
  bio: barber.bio,
  experienceYears: parseInt(barber.experience, 10) || 8,
  experienceLabel: barber.experience,
  cutsCompletedCount: idx === 0 ? 4800 : idx === 1 ? 3600 : 3100,
  ratingAvg: parseFloat(barber.rating),
  reviewCount: barber.reviewCount,
  chairLabel: barber.chair,
  instagram: barber.instagram,
  avatarUrl: barber.avatar,
  bookingAvatarUrl: barber.bookingAvatar,
  apptAvatarUrl: barber.apptAvatar,
  isActive: true,
  sortOrder: idx + 1,
  workingHours: {
    mon: ['09:30', '10:30', '11:15', '13:00', '14:00', '15:00', '16:15', '17:30', '18:15'],
    tue: ['09:30', '10:30', '11:15', '13:00', '14:00', '15:00', '16:15', '17:30', '18:15'],
    wed: ['09:30', '10:30', '11:15', '13:00', '14:00', '15:00', '16:15', '17:30', '18:15'],
    thu: ['09:30', '10:30', '11:15', '13:00', '14:00', '15:00', '16:15', '17:30', '18:15'],
    fri: ['09:30', '10:30', '11:15', '13:00', '14:00', '15:00', '16:15', '17:30', '18:15'],
    sat: ['09:30', '10:30', '11:15', '13:00', '14:00', '15:00', '16:15'],
    sun: [],
  },
}));

export const SEED_LOOKBOOK = LOOKBOOK_ITEMS.map((item, idx) => ({
  id: item.id,
  studioId: DEFAULT_STUDIO_ID,
  title: item.title,
  subtitle: item.subtitle,
  category: item.category,
  barberId: item.barberId,
  serviceId: item.serviceId,
  formula: item.formula,
  durationLabel: item.duration,
  imageUrl: item.image,
  isFeatured: idx < 4,
  sortOrder: idx + 1,
}));

export const SEED_LOYALTY_REWARDS = LOYALTY_REWARDS.map((reward, idx) => ({
  id: reward.id,
  studioId: DEFAULT_STUDIO_ID,
  title: reward.title,
  subtitle: reward.subtitle,
  pointsCost: reward.points,
  icon: reward.icon,
  tag: reward.tag,
  isActive: true,
  sortOrder: idx + 1,
}));
