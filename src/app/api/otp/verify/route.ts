import { NextRequest, NextResponse } from "next/server";
import { normalizeIndianPhone, verifyStoredOtp } from "@/lib/otp";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { phone?: string; otp?: string };
    const phone = normalizeIndianPhone(body.phone || "");
    const otp = (body.otp || "").replace(/\D/g, "");

    if (!phone) {
      return NextResponse.json({ error: "Invalid mobile number" }, { status: 400 });
    }
    if (otp.length !== 6) {
      return NextResponse.json({ error: "Enter the 6-digit OTP" }, { status: 400 });
    }

    const result = await verifyStoredOtp(phone, otp);
    if (!result.ok) {
      return NextResponse.json({ error: result.error || "Invalid OTP" }, { status: 400 });
    }

    return NextResponse.json({ success: true, phone, verified: true });
  } catch (error) {
    console.error("OTP verify error:", error);
    return NextResponse.json({ error: "Failed to verify OTP" }, { status: 500 });
  }
}
