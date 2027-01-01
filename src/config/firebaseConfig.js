import { Platform } from 'react-native';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, initializeFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

/**
 * BlackLine Studios Mobile — Firebase Modular SDK Configuration
 * Project: blackline-studios-mob-sa-6c16e (Spark Plan, Standard Firestore)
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

const isNewApp = getApps().length === 0;
export const firebaseApp = isNewApp ? initializeApp(firebaseConfig) : getApp();

// React Native's XHR/Fetch networking requires long-polling auto-detect to avoid
// WebChannel stream stalls on iOS/Android Expo Go & Simulators.
function initFirestoreInstance() {
  if (Platform.OS === 'web') {
    return getFirestore(firebaseApp);
  }
  try {
    return initializeFirestore(firebaseApp, {
      experimentalAutoDetectLongPolling: true,
    });
  } catch (err) {
    return getFirestore(firebaseApp);
  }
}

export const db = initFirestoreInstance();
export const auth = getAuth(firebaseApp);
