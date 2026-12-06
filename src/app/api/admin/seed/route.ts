import { NextResponse } from "next/server";
import { seedFirestoreCatalog } from "@/lib/firestore-products";

export async function POST() {
  try {
    const result = await seedFirestoreCatalog();
    return NextResponse.json(result, { status: result.ok ? 200 : 503 });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json({ ok: false, message: "Seed failed" }, { status: 500 });
  }
}
