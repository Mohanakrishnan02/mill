import { NextRequest, NextResponse } from "next/server";
import { sendBothOrderNotifications } from "@/lib/whatsapp-api";
import { createEkartShipment } from "@/lib/ekart/client";
import {
  deliveryProviderLabel,
  selectDeliveryProvider,
} from "@/lib/delivery-config";
import { updateOrderStatus } from "@/lib/firestore-orders";
import { getTrackOrderUrl } from "@/lib/whatsapp-order";
import type { CartItem, ShippingAddress } from "@/types";

type FulfillBody = {
  orderId: string;
  address: ShippingAddress;
  items: CartItem[];
  totalKg: number;
  total: number;
  paymentId?: string;
  deliveryDistanceKm?: number | null;
  isDemo?: boolean;
};

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as FulfillBody;

    if (!body.orderId || !body.address || !body.items?.length) {
      return NextResponse.json({ error: "Missing order details" }, { status: 400 });
    }

    const provider = selectDeliveryProvider(
      body.deliveryDistanceKm ?? null,
      body.totalKg,
    );

    let awb = body.orderId;
    let trackingUrl = getTrackOrderUrl(body.orderId);
    let deliveryMessage = "Order confirmed. Our team will deliver from Vellalur mill.";
    let shipmentProvider: "local" | "ekart" | "pending" = "local";

    if (provider === "local") {
      await updateOrderStatus(body.orderId, "placed", body.orderId);
    } else {
      const shipment = await createEkartShipment({
        orderId: body.orderId,
        address: body.address,
        items: body.items.map((i) => ({
          name: i.name,
          variantLabel: i.variantLabel,
          quantity: i.quantity,
          weightKg: i.weightKg,
        })),
        totalKg: body.totalKg,
        totalAmount: body.total,
        paymentId: body.paymentId,
      });

      awb = shipment.awb || body.orderId;
      trackingUrl = shipment.trackingUrl || getTrackOrderUrl(body.orderId);
      deliveryMessage =
        shipment.message ||
        "Order confirmed. Outstation dispatch will be arranged shortly.";
      shipmentProvider = shipment.provider === "pending" ? "pending" : "ekart";

      await updateOrderStatus(body.orderId, "placed", awb);
    }

    // WhatsApp AFTER tracking id is ready — customer gets Tracking ID + track link
    const notifyPayload = {
      orderId: body.orderId,
      total: body.total,
      phone: body.address.phone,
      paymentId: body.paymentId,
      isDemo: body.isDemo,
      address: body.address,
      items: body.items,
      trackingId: awb,
      trackingUrl,
    };

    const { customer: customerNotify, mill: millAlert } =
      await sendBothOrderNotifications(notifyPayload);

    return NextResponse.json({
      success: true,
      provider: shipmentProvider === "pending" ? "ekart" : shipmentProvider,
      providerLabel: deliveryProviderLabel(
        shipmentProvider === "pending" ? "ekart" : shipmentProvider === "ekart" ? "ekart" : "local"
      ),
      awb,
      trackingUrl,
      trackingId: awb,
      message: deliveryMessage,
      customerConfirmSent: customerNotify.sent,
      customerConfirmViaApi: customerNotify.viaApi,
      millAlertSent: millAlert.sent,
      millAlertViaApi: millAlert.viaApi,
    });
  } catch (error) {
    console.error("Order fulfill error:", error);
    return NextResponse.json({ error: "Failed to process delivery" }, { status: 500 });
  }
}
