import { createHash, randomInt, timingSafeEqual } from "crypto";
import { doc, getDoc, setDoc, deleteDoc, serverTimestamp } from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase";

const OTP_TTL_MS = 5 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const COLLECTION = "otp_sessions";

function otpSecret(): string {
  return process.env.OTP_SECRET || process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "krm-otp-secret";
}

export function generateOtpCode(): string {
  return String(randomInt(100000, 999999));
}

export function hashOtp(phone: string, code: string): string {
  return createHash("sha256").update(`${phone}:${code}:${otpSecret()}`).digest("hex");
}

function safeEqualHex(a: string, b: string): boolean {
  try {
    const ba = Buffer.from(a, "hex");
    const bb = Buffer.from(b, "hex");
    if (ba.length !== bb.length) return false;
    return timingSafeEqual(ba, bb);
  } catch {
    return false;
  }
}

export function normalizeIndianPhone(phone: string): string | null {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return digits;
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  return null;
}

export async function storeOtp(phone: string, code: string): Promise<boolean> {
  const db = getFirebaseDb();
  if (!db) return false;
  const hash = hashOtp(phone, code);
  await setDoc(doc(db, COLLECTION, phone), {
    hash,
    attempts: 0,
    expiresAt: Date.now() + OTP_TTL_MS,
    createdAt: serverTimestamp(),
  });
  return true;
}

export async function verifyStoredOtp(
  phone: string,
  code: string
): Promise<{ ok: boolean; error?: string }> {
  const db = getFirebaseDb();
  if (!db) return { ok: false, error: "OTP service unavailable" };

  const ref = doc(db, COLLECTION, phone);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    return { ok: false, error: "OTP expired or not sent. Request a new code." };
  }

  const data = snap.data() as { hash: string; attempts: number; expiresAt: number };
  if (Date.now() > data.expiresAt) {
    await deleteDoc(ref);
    return { ok: false, error: "OTP expired. Request a new code." };
  }

  if ((data.attempts || 0) >= MAX_ATTEMPTS) {
    await deleteDoc(ref);
    return { ok: false, error: "Too many attempts. Request a new OTP." };
  }

  const incoming = hashOtp(phone, code);
  if (!safeEqualHex(incoming, data.hash)) {
    await setDoc(ref, { ...data, attempts: (data.attempts || 0) + 1 }, { merge: true });
    return { ok: false, error: "Incorrect OTP. Try again." };
  }

  await deleteDoc(ref);
  return { ok: true };
}

export type SmsSendResult = { sent: boolean; provider?: string; error?: string };

/** Send OTP SMS via Fast2SMS / MSG91 / Twilio (first configured wins) */
export async function sendOtpSms(phone: string, code: string): Promise<SmsSendResult> {
  const message = `Kannan Rice Mill: Your OTP is ${code}. Valid for 5 minutes. Do not share.`;

  const fast2sms = process.env.FAST2SMS_API_KEY?.trim();
  if (fast2sms) {
    try {
      const res = await fetch("https://www.fast2sms.com/dev/bulkV2", {
        method: "POST",
        headers: {
          authorization: fast2sms,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          route: "otp",
          variables_values: code,
          numbers: phone,
          flash: 0,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { return?: boolean; message?: string | string[] };
      if (res.ok && data.return !== false) {
        return { sent: true, provider: "fast2sms" };
      }
      return {
        sent: false,
        provider: "fast2sms",
        error: Array.isArray(data.message) ? data.message.join(", ") : data.message || "Fast2SMS failed",
      };
    } catch (e) {
      return { sent: false, provider: "fast2sms", error: e instanceof Error ? e.message : "Fast2SMS error" };
    }
  }

  const msg91 = process.env.MSG91_AUTH_KEY?.trim();
  const msg91Template = process.env.MSG91_TEMPLATE_ID?.trim();
  if (msg91) {
    try {
      const url = new URL("https://control.msg91.com/api/v5/otp");
      url.searchParams.set("mobile", `91${phone}`);
      url.searchParams.set("otp", code);
      url.searchParams.set("authkey", msg91);
      if (msg91Template) url.searchParams.set("template_id", msg91Template);
      const res = await fetch(url.toString(), { method: "POST" });
      if (res.ok) return { sent: true, provider: "msg91" };
      const text = await res.text();
      return { sent: false, provider: "msg91", error: text.slice(0, 200) || "MSG91 failed" };
    } catch (e) {
      return { sent: false, provider: "msg91", error: e instanceof Error ? e.message : "MSG91 error" };
    }
  }

  const twilioSid = process.env.TWILIO_ACCOUNT_SID?.trim();
  const twilioToken = process.env.TWILIO_AUTH_TOKEN?.trim();
  const twilioFrom = process.env.TWILIO_FROM_NUMBER?.trim();
  if (twilioSid && twilioToken && twilioFrom) {
    try {
      const body = new URLSearchParams({
        To: `+91${phone}`,
        From: twilioFrom,
        Body: message,
      });
      const res = await fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`,
        {
          method: "POST",
          headers: {
            Authorization: `Basic ${Buffer.from(`${twilioSid}:${twilioToken}`).toString("base64")}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body,
        }
      );
      if (res.ok) return { sent: true, provider: "twilio" };
      const text = await res.text();
      return { sent: false, provider: "twilio", error: text.slice(0, 200) || "Twilio failed" };
    } catch (e) {
      return { sent: false, provider: "twilio", error: e instanceof Error ? e.message : "Twilio error" };
    }
  }

  return {
    sent: false,
    error:
      "No SMS provider configured. Add FAST2SMS_API_KEY (or MSG91 / Twilio) in env, or enable Firebase Phone Auth.",
  };
}

export function isSmsProviderConfigured(): boolean {
  return Boolean(
    process.env.FAST2SMS_API_KEY?.trim() ||
      process.env.MSG91_AUTH_KEY?.trim() ||
      (process.env.TWILIO_ACCOUNT_SID?.trim() &&
        process.env.TWILIO_AUTH_TOKEN?.trim() &&
        process.env.TWILIO_FROM_NUMBER?.trim())
  );
}
