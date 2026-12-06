/** Site-wide bilingual UI copy — active language only via LanguageContext */
export const UI = {
  nav: {
    home: { en: "Home", ta: "முகப்பு" },
    story: { en: "Story", ta: "கதை" },
    shop: { en: "Shop", ta: "கடை" },
    contact: { en: "Contact", ta: "தொடர்பு" },
    cart: { en: "Cart", ta: "வண்டி" },
    call: { en: "Call", ta: "அழை" },
  },
  hero: {
    badge: { en: "🌾 Mill-fresh · Hand-sorted daily", ta: "🌾 ஆலை புதிய · தினம் கையால் தேர்வு" },
    title1: { en: "Fresh mill rice.", ta: "ஆலை புதிய அரிசி." },
    title2: { en: "Same taste every bag.", ta: "ஒவ்வொரு பையும் ஒரே சுவை." },
    body: {
      en: "Stone-milled, hand-sorted rice from Kannan Rice Mill, Vellalur. Order for home — or send a pack to family anywhere.",
      ta: "வெள்ளலூர் கண்ணன் ரைஸ் மில் — கல் அரைப்பு, கையால் தேர்வு. வீட்டிற்கு ஆர்டர் செய்யுங்கள் — அல்லது எங்கும் உள்ள குடும்பத்திற்கு அனுப்புங்கள்.",
    },
    explore: { en: "Shop rice", ta: "அரிசி வாங்க" },
    call: { en: "Call", ta: "அழைக்க" },
    chips: [
      {
        t: { en: "Mill-direct packs", ta: "ஆலை நேரடி பை" },
        d: { en: "1–25 kg, packed fresh", ta: "1–25 kg, புதிதாக பேக்" },
      },
      {
        t: { en: "Send anywhere", ta: "எங்கும் அனுப்பலாம்" },
        d: { en: "Home, India & abroad", ta: "வீடு, இந்தியா & வெளிநாடு" },
      },
      {
        t: { en: "Open daily", ta: "தினமும் திறந்திருக்கும்" },
        d: { en: "9 AM – 6 PM · stock ready", ta: "காலை 9 – மாலை 6 · ஸ்டாக் தயார்" },
      },
    ],
  },
  brands: {
    title: {
      en: "Choose your rice",
      ta: "உங்கள் அரிசியை தேர்ந்தெடுக்கவும்",
    },
    body: {
      en: "Eight varieties. One clear standard — pure, consistent, mill-direct.",
      ta: "எட்டு வகைகள். ஒரே தரம் — தூய்மை, நிலைத்தன்மை, ஆலை நேரடி.",
    },
    segments: {
      All: { en: "All", ta: "அனைத்தும்" },
      Premium: { en: "Premium", ta: "பிரீமியம்" },
      Popular: { en: "Popular", ta: "பிரபலம்" },
      Daily: { en: "Daily", ta: "தினசரி" },
      Boiled: { en: "Boiled", ta: "புழுங்கல்" },
    } as Record<string, { en: string; ta: string }>,
  },
  story: {
    badge: { en: "Family mill", ta: "குடும்ப ஆலை" },
    title: { en: "Three hands. One standard.", ta: "மூன்று கைகள். ஒரே தரம்." },
    body: {
      en: "Appa built the milling way. Amma kept it after 25 May 2021. Today the son runs Kannan Rice Mill — same process, wider reach.",
      ta: "அப்பா அரைப்பு முறையை உருவாக்கினார். 2021 மே 25க்குப் பிறகு அம்மா தொடர்ந்தார். இன்று மகன் கண்ணன் ரைஸ் மில் நடத்துகிறார் — அதே முறை, விரிந்த அடைவு.",
    },
  },
  contact: {
    title: { en: "Order or talk to us", ta: "ஆர்டர் அல்லது பேசுங்கள்" },
    body: {
      en: "Home packs, bulk quotes, or rice for family abroad — call the mill.",
      ta: "வீட்டு பை, மொத்த விலை, வெளிநாட்டு குடும்ப அரிசி — ஆலையை அழைக்கவும்.",
    },
    order: { en: "Rice order", ta: "அரிசி ஆர்டர்" },
    millDesk: { en: "Mill desk", ta: "ஆலை மேசை" },
    tap: { en: "tap to call", ta: "அழைக்க தட்டவும்" },
    shipNote: {
      en: "We help pack & dispatch for India and overseas sends.",
      ta: "இந்தியா மற்றும் வெளிநாட்டு அனுப்புதலுக்கு பேக் & அனுப்புதல் உதவி.",
    },
  },
  productsPage: {
    title: { en: "Our rice", ta: "எங்கள் அரிசி" },
    body: {
      en: "Online payment only · Cart saved automatically",
      ta: "ஆன்லைன் பேமெண்ட் மட்டும் · வண்டி தானாக சேமிக்கப்படும்",
    },
  },
  product: {
    addCart: { en: "ADD TO CART", ta: "வண்டியில் சேர்" },
    buyNow: { en: "BUY NOW", ta: "இப்போது வாங்கு" },
    from: { en: "From", ta: "முதல்" },
    off: { en: "off", ta: "தள்ளுபடி" },
  },
  footer: {
    quick: { en: "Quick Links", ta: "விரைவு இணைப்புகள்" },
    delivery: { en: "Order & Delivery", ta: "ஆர்டர் & டெலிவரி" },
    touch: { en: "Get in Touch", ta: "தொடர்பு கொள்ள" },
  },
} as const;

/** Tamil product blurbs — shown when Tamil is selected */
export const PRODUCT_DESC_TA: Record<string, string> = {
  jgl: "தினசரி சாப்பாட்டிற்கு நேர்மையான எடை, நியாய விலை.",
  "akshaya-rice": "மென்மையான வெள்ளை அரிசி — சாம்பார் சாதம், தயிர் சாதத்திற்கு.",
  "ponni-boiled-rice": "புழுங்கல் பொன்னி — தினசரி சாப்பாட்டிற்கு.",
  "ponni-raw-rice": "பொன்னி பச்சரிசி — பஞ்சுபோல், ஒட்டாத சாதம்.",
  "rnr-15048": "மென்மையான, ஒட்டாத குடும்ப அரிசி.",
  "kichili-samba": "நறுமண சம்பா — விருந்தினர் உணவிற்கு.",
  "mappillai-samba": "சிவப்பு அரிசி — ஆரோக்கிய தினசரி உணவு.",
  "seeraga-samba": "பிரியாணிக்கு சிறிய நறுமண தானியம்.",
};
