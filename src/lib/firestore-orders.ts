import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
  type Firestore,
} from "firebase/firestore";
import { getFirebaseDb, isFirebaseConfigured } from "./firebase";
import { generateOrderId } from "./order-id";
import type { CartItem, ShippingAddress } from "@/types";

export type OrderStatus =
  | "pending_confirmation"
  | "placed"
  | "preparing"
  | "out_for_delivery"
  | "delivered";

export type PaymentMode = "upi" | "cash_on_confirm" | "razorpay" | "free";

export type FirestoreOrder = {
  id: string;
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  addressDetail?: ShippingAddress;
  distanceKm: number | null;
  deliveryFee: number;
  items: Array<{
    name: string;
    variantLabel: string;
    quantity: number;
    weightKg: number;
    price: number;
  }>;
  subtotal: number;
  discount: number;
  total: number;
  totalKg: number;
  paymentMode: PaymentMode;
  paymentId?: string;
  status: OrderStatus;
  awbNumber?: string | null;
  createdAt?: unknown;
  updatedAt?: unknown;
};

export type CreateOrderInput = {
  address: ShippingAddress;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  totalKg: number;
  distanceKm: number | null;
  paymentMode: PaymentMode;
  paymentId?: string;
  status?: OrderStatus;
  orderId?: string;
};

function mapItems(items: CartItem[]) {
  return items.map((i) => ({
    name: i.name,
    variantLabel: i.variantLabel,
    quantity: i.quantity,
    weightKg: i.weightKg,
    price: i.price * i.quantity,
    unitPrice: i.price,
  }));
}

function formatAddress(a: ShippingAddress): string {
  return [
    a.addressLine1,
    a.addressLine2,
    a.city,
    a.state,
    a.pincode,
  ]
    .filter(Boolean)
    .join(", ");
}

export async function createFirestoreOrder(
  input: CreateOrderInput,
  dbOverride?: Firestore | null
): Promise<{ orderId: string; saved: boolean }> {
  const orderId = input.orderId || generateOrderId();
  const db = dbOverride ?? getFirebaseDb();

  const payload: FirestoreOrder = {
    id: orderId,
    customerName: input.address.fullName,
    phone: input.address.phone,
    email: input.address.email || undefined,
    address: formatAddress(input.address),
    addressDetail: input.address,
    distanceKm: input.distanceKm,
    deliveryFee: input.deliveryFee,
    items: mapItems(input.items),
    subtotal: input.subtotal,
    discount: input.discount,
    total: input.total,
    totalKg: input.totalKg,
    paymentMode: input.paymentMode,
    paymentId: input.paymentId,
    status: input.status || "pending_confirmation",
    awbNumber: null,
  };

  if (!db || !isFirebaseConfigured()) {
    return { orderId, saved: false };
  }

  await setDoc(doc(db, "orders", orderId), {
    ...payload,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return { orderId, saved: true };
}

export async function getFirestoreOrder(
  orderId: string
): Promise<FirestoreOrder | null> {
  const db = getFirebaseDb();
  if (!db || !orderId.trim()) return null;
  const snap = await getDoc(doc(db, "orders", orderId.trim().toUpperCase()));
  if (!snap.exists()) {
    const snapExact = await getDoc(doc(db, "orders", orderId.trim()));
    if (!snapExact.exists()) return null;
    return snapExact.data() as FirestoreOrder;
  }
  return snap.data() as FirestoreOrder;
}

export async function updateOrderStatus(
  orderId: string,
  status: OrderStatus,
  awbNumber?: string
): Promise<boolean> {
  const db = getFirebaseDb();
  if (!db) return false;
  await setDoc(
    doc(db, "orders", orderId),
    {
      status,
      ...(awbNumber !== undefined ? { awbNumber } : {}),
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
  return true;
}
