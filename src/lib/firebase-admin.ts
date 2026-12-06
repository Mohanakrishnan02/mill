/**
 * Server-safe Firestore helpers.
 * Uses the Web SDK with public env vars (same project as client).
 * When FIREBASE_SERVICE_ACCOUNT_JSON is set later, swap to Admin SDK.
 */
import { getFirebaseDb, isFirebaseConfigured } from "./firebase";

export function getServerFirestore() {
  if (!isFirebaseConfigured()) return null;
  return getFirebaseDb();
}

export function assertFirebaseReady() {
  if (!isFirebaseConfigured()) {
    throw new Error(
      "Firebase is not configured. Set NEXT_PUBLIC_FIREBASE_* env vars."
    );
  }
}
