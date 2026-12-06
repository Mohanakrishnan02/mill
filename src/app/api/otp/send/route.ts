import { NextRequest, NextResponse } from "next/server";
import {
  generateOtpCode,
  isSmsProviderConfigured,
  normalizeIndianPhone,
  sendOtpSms,
  storeOtp,
} from "@/lib/otp";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { phone?: string };
    const phone = normalizeIndianPhone(body.phone || "");
    if (!phone) {
      return NextResponse.json({ error: "Enter a valid 10-digit mobile number" }, { status: 400 });
    }

    if (!isSmsProviderConfigured()) {
      return NextResponse.json(
        {
          error:
            "SMS OTP not configured. Add FAST2SMS_API_KEY (recommended for India) in .env.local, or use Firebase Phone Auth.",
          code: "SMS_NOT_CONFIGURED",
          firebaseFallback: true,
        },
        { status: 503 }
      );
    }

    const code = generateOtpCode();
    const saved = await storeOtp(phone, code);
    if (!saved) {
      return NextResponse.json(
        { error: "Could not start OTP session. Check Firebase connection." },
        { status: 500 }
      );
    }

    const sms = await sendOtpSms(phone, code);
    if (!sms.sent) {
      return NextResponse.json(
        { error: sms.error || "Failed to send OTP SMS", provider: sms.provider },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      phone,
      provider: sms.provider,
      expiresInSec: 300,
      message: `OTP sent to +91 ${phone}`,
    });
  } catch (error) {
    console.error("OTP send error:", error);
    return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 });
  }
}
