import { NextRequest, NextResponse } from "next/server";
import { createFirestoreOrder, type PaymentMode } from "@/lib/firestore-orders";
import { generateOrderId } from "@/lib/order-id";
import type { CartItem, ShippingAddress } from "@/types";

type Body = {
  address: ShippingAddress;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  totalKg: number;
  distanceKm?: number | null;
  paymentMode?: PaymentMode;
  paymentId?: string;
  orderId?: string;
};

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Body;
    if (!body.address?.fullName || !body.address?.phone || !body.items?.length) {
      return NextResponse.json({ error: "Missing order details" }, { status: 400 });
    }

    const orderId = body.orderId || generateOrderId();
    const result = await createFirestoreOrder({
      ...body,
      orderId,
      distanceKm: body.distanceKm ?? null,
      paymentMode: body.paymentMode || "cash_on_confirm",
      status: "pending_confirmation",
    });

    return NextResponse.json({
      success: true,
      orderId: result.orderId,
      saved: result.saved,
      awbNumber: result.orderId,
    });
  } catch (error) {
    console.error("Create order error:", error);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
