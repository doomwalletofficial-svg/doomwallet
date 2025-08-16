import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

function requireEnv(name: string): string | null {
  const value = (import.meta as any).env?.[name];
  if (!value || typeof value !== 'string' || value.trim() === '') return null;
  return value;
}

const config = {
  apiKey: requireEnv('VITE_FIREBASE_API_KEY'),
  authDomain: requireEnv('VITE_FIREBASE_AUTH_DOMAIN'),
  projectId: requireEnv('VITE_FIREBASE_PROJECT_ID'),
  storageBucket: requireEnv('VITE_FIREBASE_STORAGE_BUCKET'),
  messagingSenderId: requireEnv('VITE_FIREBASE_MESSAGING_SENDER_ID'),
  appId: requireEnv('VITE_FIREBASE_APP_ID')
} as const;

export const isFirebaseReady: boolean = Object.values(config).every(Boolean);

// Initialize Firebase only if env is present
export const app = isFirebaseReady ? initializeApp(config as any) : undefined as any;
export const auth = isFirebaseReady ? getAuth(app) : undefined as any;
export const db = isFirebaseReady ? getFirestore(app) : undefined as any;

if (!isFirebaseReady && typeof window !== 'undefined') {
  console.warn('[Firebase] Missing environment variables. App will run in unauthenticated mode.');
}
