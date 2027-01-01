import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInAnonymously,
  sendPasswordResetEmail,
  signOut as firebaseSignOut,
  updateProfile,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { auth, db } from '../config/firebaseConfig';
import { COLLECTIONS, createPatronUserDoc } from '../db/firestoreSchema';

export function mapAuthError(error) {
  const code = error?.code || '';
  switch (code) {
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Invalid email or password. Please try again.';
    case 'auth/email-already-in-use':
      return 'An account already exists with this email. Try signing in.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters long.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment before trying again.';
    case 'auth/network-request-failed':
      return 'Network unavailable. Check your connection and retry.';
    case 'auth/operation-not-allowed':
      return 'This sign-in method is not enabled yet in Firebase Auth.';
    default:
      return error?.message || 'Authentication failed. Please try again.';
  }
}

/**
 * Ensures a rule-compliant users/{uid} patron document exists in Cloud Firestore.
 */
export async function ensurePatronProfile(firebaseUser, overrides = {}) {
  const userRef = doc(db, COLLECTIONS.USERS, firebaseUser.uid);
  const snap = await getDoc(userRef);

  if (snap.exists()) {
    return snap.data();
  }

  const nowTs = Timestamp.now();
  const baseName =
    overrides.name ||
    firebaseUser.displayName ||
    (firebaseUser.isAnonymous ? 'Marcus Johnson' : 'BlackLine Patron');

  const docData = createPatronUserDoc({
    uid: firebaseUser.uid,
    name: baseName,
    email: firebaseUser.email || overrides.email || '',
    phone: overrides.phone || (firebaseUser.isAnonymous ? '(210) 555-8291' : ''),
    createdAt: serverTimestamp(),
  });

  // Nested formula timestamp uses client Timestamp so rules validate `is timestamp`
  docData.barberFormula.updatedAt = nowTs;

  await setDoc(userRef, docData);
  const createdSnap = await getDoc(userRef);
  return createdSnap.exists() ? createdSnap.data() : docData;
}

export async function registerPatronWithEmail({
  name,
  email,
  password,
  phone = '',
}) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanName = String(name || '').trim() || 'BlackLine Patron';

  const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
  await updateProfile(cred.user, { displayName: cleanName });

  const profile = await ensurePatronProfile(cred.user, {
    name: cleanName,
    email: cleanEmail,
    phone: String(phone || '').trim(),
  });

  return { user: cred.user, profile };
}

export async function loginPatronWithEmail({ email, password }) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
  const profile = await ensurePatronProfile(cred.user);
  return { user: cred.user, profile };
}

export async function loginAsVipGuest() {
  const cred = await signInAnonymously(auth);
  const profile = await ensurePatronProfile(cred.user, {
    name: 'Marcus Johnson',
    phone: '(210) 555-8291',
  });
  return { user: cred.user, profile };
}

export async function sendPatronPasswordReset(email) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  if (!cleanEmail) {
    throw new Error('Enter your email address first to receive a reset link.');
  }
  await sendPasswordResetEmail(auth, cleanEmail);
}

export async function logoutPatron() {
  await firebaseSignOut(auth);
}

export function subscribeToAuthState(callback) {
  return onAuthStateChanged(auth, callback);
}
