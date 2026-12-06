import { collection, doc, getDocs, setDoc, writeBatch } from "firebase/firestore";
import { getFirebaseDb, isFirebaseConfigured } from "./firebase";
import { products } from "./products";
import { BRAND_CONFIG } from "@/config/brand";

/** Seed the 8 rice varieties + store settings into Firestore (idempotent). */
export async function seedFirestoreCatalog(): Promise<{
  ok: boolean;
  products: number;
  message: string;
}> {
  const db = getFirebaseDb();
  if (!db || !isFirebaseConfigured()) {
    return { ok: false, products: 0, message: "Firebase not configured" };
  }

  const batch = writeBatch(db);
  for (const p of products) {
    batch.set(doc(db, "products", p.id), {
      ...p,
      sizes: p.variants.map((v) => ({
        id: v.id,
        label: v.label,
        weightKg: v.weightKg,
        price: v.price,
        mrp: v.mrp,
        inStock: v.inStock,
      })),
      updatedAt: new Date().toISOString(),
    });
  }

  batch.set(doc(db, "settings", "store"), {
    ...BRAND_CONFIG.delivery,
    millLat: BRAND_CONFIG.contact.lat,
    millLng: BRAND_CONFIG.contact.lng,
    brandName: BRAND_CONFIG.name,
    village: BRAND_CONFIG.originVillage,
    updatedAt: new Date().toISOString(),
  });

  await batch.commit();
  return { ok: true, products: products.length, message: "Seeded products + settings/store" };
}

export async function fetchFirestoreProducts() {
  const db = getFirebaseDb();
  if (!db) return null;
  const snap = await getDocs(collection(db, "products"));
  if (snap.empty) return null;
  return snap.docs.map((d) => d.data());
}
