import {
  doc,
  onSnapshot,
  serverTimestamp,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { db } from '../config/firebaseConfig';
import { COLLECTIONS } from '../db/firestoreSchema';

/**
 * Real-time subscription to users/{uid} so profile, preferences, formula,
 * savedLookIds, and server-managed loyaltyPoints stay live across all screens.
 */
export function subscribeUserProfile(uid, onUpdate, onError) {
  if (!uid) return () => {};
  const userRef = doc(db, COLLECTIONS.USERS, uid);
  return onSnapshot(
    userRef,
    (snap) => {
      if (snap.exists()) {
        onUpdate(snap.data());
      }
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

/**
 * Persists safe owner-editable patron contact details & hospitality preferences
 * strictly adhering to isOwnerSafeProfileUpdate in firestore.rules.
 */
export async function updatePatronProfileDoc(uid, currentProfile, patch) {
  const userRef = doc(db, COLLECTIONS.USERS, uid);
  const nextName = String(
    patch.name !== undefined ? patch.name : currentProfile.name || 'VIP Patron'
  )
    .trim()
    .slice(0, 100);
  const nextFirstName = (nextName.split(/\s+/)[0] || 'Patron').slice(0, 60);
  const nextPhone = String(
    patch.phone !== undefined ? patch.phone : currentProfile.phone || ''
  )
    .trim()
    .slice(0, 30);
  const nextEmail = String(
    patch.email !== undefined ? patch.email : currentProfile.email || ''
  )
    .trim()
    .toLowerCase()
    .slice(0, 254);

  const nextPreferences = {
    smsAlerts: Boolean(
      patch.smsAlerts !== undefined
        ? patch.smsAlerts
        : currentProfile.smsAlerts
    ),
    calendarSync: Boolean(
      patch.calendarSync !== undefined
        ? patch.calendarSync
        : currentProfile.calendarSync
    ),
    beveragePref: String(
      patch.beveragePref !== undefined
        ? patch.beveragePref
        : currentProfile.beveragePref || 'Single-Malt / Espresso'
    ).slice(0, 100),
  };

  await updateDoc(userRef, {
    name: nextName || 'VIP Patron',
    firstName: nextFirstName,
    phone: nextPhone,
    email: nextEmail,
    preferences: nextPreferences,
    updatedAt: serverTimestamp(),
  });
}

/**
 * Persists the patron's personal grooming formula strictly matching
 * isValidBarberFormula in firestore.rules.
 */
export async function updatePatronFormulaDoc(uid, currentFormula, patch) {
  const userRef = doc(db, COLLECTIONS.USERS, uid);
  const merged = {
    fadeType: String(
      patch.fadeType ?? currentFormula.fadeType ?? 'Low Drop Skin Fade'
    ).slice(0, 100),
    guardSize: String(
      patch.guardSize ?? currentFormula.guardSize ?? '#1.5 Blend'
    ).slice(0, 60),
    topStyle: String(
      patch.topStyle ?? currentFormula.topStyle ?? 'Textured Scissor Crop'
    ).slice(0, 100),
    neckline: String(
      patch.neckline ?? currentFormula.neckline ?? 'Natural Tapered'
    ).slice(0, 100),
    beardStyle: String(
      patch.beardStyle ??
        currentFormula.beardStyle ??
        'Straight-Razor Cheek Sculpt'
    ).slice(0, 100),
    towelFinish: String(
      patch.towelFinish ?? currentFormula.towelFinish ?? 'Warm Eucalyptus Steam'
    ).slice(0, 100),
    notes: String(patch.notes ?? currentFormula.notes ?? '').slice(0, 500),
    updatedAt: Timestamp.now(),
  };

  await updateDoc(userRef, {
    barberFormula: merged,
    updatedAt: serverTimestamp(),
  });
}

/**
 * Persists capped savedLookIds array (<= 50 items) to users/{uid}.
 */
export async function updatePatronSavedLooksDoc(uid, nextSavedLookIds) {
  const userRef = doc(db, COLLECTIONS.USERS, uid);
  const sanitized = Array.from(new Set(nextSavedLookIds || []))
    .filter((id) => typeof id === 'string' && id.length > 0 && id.length <= 80)
    .slice(0, 50);

  await updateDoc(userRef, {
    savedLookIds: sanitized,
    updatedAt: serverTimestamp(),
  });
}
