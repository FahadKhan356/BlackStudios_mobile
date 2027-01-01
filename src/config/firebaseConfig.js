import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

/**
 * BlackLine Studios Mobile — Firebase Modular SDK Configuration
 * Project: blackline-studios-mob-sa-6c16e (Spark Plan, Standard Firestore)
 *
 * Uses EXPO_PUBLIC_FIREBASE_* environment variables when present, falling back
 * to the public client Firebase Web SDK config registered for this Expo app.
 */
export const firebaseConfig = {
  apiKey:
    process.env.EXPO_PUBLIC_FIREBASE_API_KEY ||
    'AIzaSyBn_U-snaTjU5gCFFWc8Ui_ohbmi6VR4P8',
  authDomain:
    process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN ||
    'blackline-studios-mob-sa-6c16e.firebaseapp.com',
  projectId:
    process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID ||
    'blackline-studios-mob-sa-6c16e',
  storageBucket:
    process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET ||
    'blackline-studios-mob-sa-6c16e.firebasestorage.app',
  messagingSenderId:
    process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '37287150848',
  appId:
    process.env.EXPO_PUBLIC_FIREBASE_APP_ID ||
    '1:37287150848:web:ddd338616d4a6ea74f1fe5',
  measurementId:
    process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID || 'G-8Y3RFSL02Z',
};

export const FIREBASE_PROJECT_META = {
  projectId: 'blackline-studios-mob-sa-6c16e',
  displayName: 'blackline-studios-mob-sa',
  databaseId: '(default)',
  edition: 'STANDARD',
  plan: 'SPARK_FREE',
};

export const firebaseApp =
  getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(firebaseApp);
export const auth = getAuth(firebaseApp);
