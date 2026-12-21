import { NextRequest, NextResponse } from "next/server";
import {
  generateOtpCode,
  isSmsProviderConfigured,
  normalizeIndianPhone,
  sendOtpSms,
  storeOtp,
} from "@/lib/otp";
import { isGreenApiConfigured, sendOtpViaWhatsApp } from "@/lib/whatsapp-api";

/**
 * Free-first OTP send:
 * 1) WhatsApp via Green API (free when mill WA is linked)
 * 2) SMS (Fast2SMS / MSG91 / Twilio) if keys exist
 * Otherwise tell client to use Firebase Phone Auth (free path on client).
 */
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { phone?: string };
    const phone = normalizeIndianPhone(body.phone || "");
    if (!phone) {
      return NextResponse.json({ error: "Enter a valid 10-digit mobile number" }, { status: 400 });
    }

    const code = generateOtpCode();

    // Free: WhatsApp OTP through mill's Green API instance
    if (isGreenApiConfigured()) {
      const wa = await sendOtpViaWhatsApp(phone, code);
      if (wa.sent) {
        const saved = await storeOtp(phone, code);
        if (!saved) {
          return NextResponse.json(
            { error: "Could not start OTP session. Check Firebase connection." },
            { status: 500 }
          );
        }
        return NextResponse.json({
          success: true,
          phone,
          provider: "whatsapp",
          channel: "whatsapp",
          expiresInSec: 300,
          message: `OTP sent on WhatsApp to +91 ${phone}`,
        });
      }
      // Not authorized / send failed — fall through to SMS or Firebase
      console.warn("Green API OTP skip:", wa.error);
    }

    // Paid/optional SMS
    if (isSmsProviderConfigured()) {
      const saved = await storeOtp(phone, code);
      if (!saved) {
        return NextResponse.json(
          { error: "Could not start OTP session. Check Firebase connection." },
          { status: 500 }
        );
      }
      const sms = await sendOtpSms(phone, code);
      if (sms.sent) {
        return NextResponse.json({
          success: true,
          phone,
          provider: sms.provider,
          channel: "sms",
          expiresInSec: 300,
          message: `OTP sent by SMS to +91 ${phone}`,
        });
      }
      return NextResponse.json(
        { error: sms.error || "Failed to send OTP SMS", provider: sms.provider },
        { status: 502 }
      );
    }

    // No server free provider — client should use Firebase Phone Auth
    return NextResponse.json(
      {
        error: "Use Firebase Phone Auth for free SMS OTP",
        code: "USE_FIREBASE_PHONE",
        firebaseFallback: true,
        freeSetup: {
          firebase:
            "Firebase Console → Authentication → Sign-in method → enable Phone (free test numbers + live SMS on Blaze free quota).",
          whatsapp:
            "Or create a free Green API instance, link mill WhatsApp, set GREEN_API_INSTANCE_ID + GREEN_API_TOKEN — OTP arrives on WhatsApp for free.",
        },
      },
      { status: 503 }
    );
  } catch (error) {
    console.error("OTP send error:", error);
    return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 });
  }
}
