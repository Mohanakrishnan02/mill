import { BRAND_CONFIG } from "@/config/brand";

/** Mill / brand config — sourced from BRAND_CONFIG (Kannan Rice Mill, Vellalur). */
export const MILL = {
  name: BRAND_CONFIG.name,
  tamilName: BRAND_CONFIG.tamilName,
  fullName: BRAND_CONFIG.name,
  tagline: BRAND_CONFIG.tagline,
  siteUrl:
    (typeof process !== "undefined" && process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "")) ||
    (typeof process !== "undefined" && process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL.replace(/\/$/, "")}`
      : "http://localhost:3000"),
  phone: BRAND_CONFIG.contact.orderPhone,
  phoneDisplay: BRAND_CONFIG.contact.orderPhoneDisplay,
  whatsapp: BRAND_CONFIG.contact.orderWhatsapp,
  millAlertPhone: BRAND_CONFIG.contact.millDeskPhone,
  millAlertDisplay: BRAND_CONFIG.contact.millDeskDisplay,
  millAlertWhatsapp: BRAND_CONFIG.contact.millDeskWhatsapp,
  email: BRAND_CONFIG.contact.email,
  address: BRAND_CONFIG.contact.addressLine,
  fullAddress: BRAND_CONFIG.contact.address,
  city: BRAND_CONFIG.contact.city,
  pincode: BRAND_CONFIG.contact.pincode,
  state: BRAND_CONFIG.contact.state,
  village: BRAND_CONFIG.originVillage,
  villageTamil: BRAND_CONFIG.originVillageTamil,
  locationBadge: BRAND_CONFIG.locationBadge,
  locationTamil: BRAND_CONFIG.locationTamil,
  lat: BRAND_CONFIG.contact.lat,
  lng: BRAND_CONFIG.contact.lng,
  hours: BRAND_CONFIG.contact.hours,
  mapsUrl: BRAND_CONFIG.contact.mapsLink,
  foundedYear: BRAND_CONFIG.foundedYear,
  yearsExperience: BRAND_CONFIG.yearsExperience,
  orderPrefix: BRAND_CONFIG.orderPrefix,
} as const;

export const DELIVERY = {
  freeKm: BRAND_CONFIG.delivery.freeKm,
  ratePerKm: BRAND_CONFIG.delivery.perKmRate,
  maxKm: BRAND_CONFIG.delivery.maxLocalKm,
  minKgBeyondMaxKm: BRAND_CONFIG.delivery.bulkThresholdKg,
  discountPercent: BRAND_CONFIG.delivery.onlineDiscountPct,
} as const;

export const CART_STORAGE_KEY = BRAND_CONFIG.storageKey;
