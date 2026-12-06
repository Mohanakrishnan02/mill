"use client";

import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
  type ConfirmationResult,
} from "firebase/auth";
import { getFirebaseAuth } from "@/lib/firebase";

declare global {
  interface Window {
    __krmRecaptcha?: RecaptchaVerifier;
    __krmConfirmation?: ConfirmationResult;
  }
}

export async function clearRecaptcha() {
  try {
    window.__krmRecaptcha?.clear();
  } catch {
    /* ignore */
  }
  window.__krmRecaptcha = undefined;
  window.__krmConfirmation = undefined;
}

function ensureRecaptcha(containerId: string): RecaptchaVerifier {
  const auth = getFirebaseAuth();
  if (!auth) throw new Error("Firebase Auth not configured");

  if (window.__krmRecaptcha) return window.__krmRecaptcha;

  window.__krmRecaptcha = new RecaptchaVerifier(auth, containerId, {
    size: "invisible",
    callback: () => {
      /* solved */
    },
    "expired-callback": () => {
      clearRecaptcha();
    },
  });
  return window.__krmRecaptcha;
}

/** Send real SMS OTP via Firebase Phone Authentication */
export async function sendFirebasePhoneOtp(
  phone10: string,
  containerId = "krm-recaptcha"
): Promise<{ ok: boolean; error?: string }> {
  const auth = getFirebaseAuth();
  if (!auth) return { ok: false, error: "Firebase Auth not ready" };

  try {
    await clearRecaptcha();
    const verifier = ensureRecaptcha(containerId);
    const confirmation = await signInWithPhoneNumber(auth, `+91${phone10}`, verifier);
    window.__krmConfirmation = confirmation;
    return { ok: true };
  } catch (e) {
    await clearRecaptcha();
    const msg = e instanceof Error ? e.message : "Failed to send OTP";
    // Common Firebase messages
    if (/billing|BILLING|quota|TOO_MANY/i.test(msg)) {
      return {
        ok: false,
        error:
          "Firebase Phone Auth needs Blaze billing / SMS quota. Use Fast2SMS instead (FAST2SMS_API_KEY).",
      };
    }
    if (/invalid-app-credential|app-not-authorized|captcha/i.test(msg)) {
      return {
        ok: false,
        error:
          "Enable Phone sign-in in Firebase Console → Authentication, and add this domain under Authorized domains.",
      };
    }
    return { ok: false, error: msg };
  }
}

export async function verifyFirebasePhoneOtp(
  code: string
): Promise<{ ok: boolean; error?: string }> {
  const confirmation = window.__krmConfirmation;
  if (!confirmation) {
    return { ok: false, error: "OTP session expired. Request a new code." };
  }
  try {
    await confirmation.confirm(code);
    await clearRecaptcha();
    return { ok: true };
  } catch {
    return { ok: false, error: "Incorrect OTP. Try again." };
  }
}
