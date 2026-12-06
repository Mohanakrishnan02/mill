import { NextResponse } from "next/server";
import { isSmsProviderConfigured } from "@/lib/otp";
import { isGreenApiConfigured } from "@/lib/whatsapp-api";

/** Lets checkout UI know which free OTP channels are ready */
export async function GET() {
  const whatsapp = isGreenApiConfigured();
  const sms = isSmsProviderConfigured();

  return NextResponse.json({
    whatsapp,
    sms,
    firebaseRecommended: !whatsapp && !sms,
    preferred: whatsapp ? "whatsapp" : sms ? "sms" : "firebase",
    note: whatsapp
      ? "Free WhatsApp OTP via Green API is active"
      : sms
        ? "SMS OTP provider is active"
        : "No server OTP keys — checkout uses free Firebase Phone Auth",
  });
}
