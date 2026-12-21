import { NextResponse } from "next/server";
import { isSmsProviderConfigured } from "@/lib/otp";
import { getGreenApiState, isGreenApiConfigured } from "@/lib/whatsapp-api";

/** Lets checkout UI know which free OTP channels are ready */
export async function GET() {
  const keysPresent = isGreenApiConfigured();
  const state = keysPresent ? await getGreenApiState() : null;
  const whatsapp = keysPresent && state === "authorized";
  const sms = isSmsProviderConfigured();

  return NextResponse.json({
    whatsapp,
    whatsappKeys: keysPresent,
    whatsappState: state,
    sms,
    firebaseRecommended: !whatsapp && !sms,
    preferred: whatsapp ? "whatsapp" : sms ? "sms" : "firebase",
    note: whatsapp
      ? "Free WhatsApp OTP via Green API is active"
      : keysPresent && state !== "authorized"
        ? `Green API keys set but WhatsApp not linked (state: ${state || "unknown"}). Scan QR in console.`
        : sms
          ? "SMS OTP provider is active"
          : "No server OTP keys — checkout uses free Firebase Phone Auth",
  });
}
