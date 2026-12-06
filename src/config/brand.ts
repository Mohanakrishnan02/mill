export const BRAND_CONFIG = {
  name: "Kannan Rice Mill",
  tamilName: "கண்ணன் ரைஸ் மில்",
  tagline: "Pure rice. Honest consistency.",
  originVillage: "Vellalur",
  originVillageTamil: "வெள்ளலூர்",
  locationBadge: "Vellalur, Madurai • Since 2003",
  locationTamil: "வெள்ளலூர், மதுரை",
  foundedYear: 2003,
  yearsExperience: 23,
  orderPrefix: "KRM",
  storageKey: "krm_cart_v1",
  palette: {
    cream: "#FAF6EB",
    forestGreen: "#1E4D2B",
    mossGreen: "#2F6B3A",
    mustardGold: "#D4A017",
    lightGold: "#E8C547",
  },
  contact: {
    address: "Sivagangai Main Road, Vellalur, Melur Taluk, Madurai, TN 625106",
    addressLine: "Sivagangai Main Road, Vellalur",
    city: "Madurai",
    taluk: "Melur Taluk",
    pincode: "625106",
    state: "Tamil Nadu",
    /** Approx. Vellalur, Melur Taluk */
    lat: 10.032,
    lng: 78.352,
    hours: "Every day · 9 AM – 6 PM",
    orderPhone: "7339604011",
    orderPhoneDisplay: "+91 73396 04011",
    orderWhatsapp: "917339604011",
    millDeskPhone: "9843362736",
    millDeskDisplay: "+91 98433 62736",
    millDeskWhatsapp: "919843362736",
    email: "kannanricemillvellalur@gmail.com",
    mapsLink:
      "https://maps.google.com/?q=Kannan+Rice+Mill+Vellalur+Madurai+625106",
  },
  delivery: {
    freeKm: 5,
    perKmRate: 5,
    maxLocalKm: 25,
    bulkThresholdKg: 50,
    onlineDiscountPct: 3,
  },
  /** Mill UPI payee — override with NEXT_PUBLIC_UPI_ID if needed */
  upi: {
    id: "massmohan202021-4@okicici",
    name: "Kannan Rice Mill",
  },
} as const;

export type BrandConfig = typeof BRAND_CONFIG;
