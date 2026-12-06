/** Site-wide bilingual UI copy — English + Tamil in parallel */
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
    badge: { en: "Vellalur, Madurai • Since 2003", ta: "வெள்ளலூர், மதுரை • 2003 முதல்" },
    title1: { en: "Pure rice.", ta: "தூய்மையான அரிசி." },
    title2: { en: "Honest consistency.", ta: "நேர்மையான தரம்." },
    body: {
      en: "A family milling story — from Appa's worker days and leased mills, through Amma's care after 2021, to the son strengthening Kannan Rice Mill. Same process every batch; ship from Vellalur to kitchens worldwide.",
      ta: "குடும்ப அரைப்பு கதை — அப்பாவின் தொழிலாளி நாட்கள் மற்றும் குத்தகை ஆலைகள், 2021க்குப் பிறகு அம்மாவின் பராமரிப்பு, மகன் வலுப்படுத்தும் கண்ணன் ரைஸ் மில். ஒவ்வொரு தொகுப்பும் அதே முறை; வெள்ளலூரிலிருந்து உலக சமையலறைகள் வரை.",
    },
    explore: { en: "Explore Our Rice", ta: "அரிசி பார்க்க" },
    call: { en: "Call", ta: "அழைக்க" },
    chips: [
      {
        t: { en: "Hand-sorted batches", ta: "கையால் தேர்ந்த தொகுப்பு" },
        d: { en: "Checked before every pack", ta: "ஒவ்வொரு பைக்கும் பரிசோதனை" },
      },
      {
        t: { en: "Ship worldwide", ta: "உலகம் முழுவதும் அனுப்பலாம்" },
        d: {
          en: "Gift rice to family in Dubai, Singapore & beyond",
          ta: "துபாய், சிங்கப்பூர் உறவினர்களுக்கு பரிசு அரிசி",
        },
      },
      {
        t: { en: "Always available", ta: "எப்போதும் கிடைக்கும்" },
        d: { en: "Every day · 9 AM – 6 PM · stock ready", ta: "தினமும் காலை 9 – மாலை 6 · ஸ்டாக் தயார்" },
      },
    ],
  },
  featured: {
    title: {
      en: "Rice you don't have to think about",
      ta: "யோசிக்காமல் வாங்கும் அரிசி",
    },
    body: {
      en: "Great rice isn't a special occasion — it's the quiet confidence that tonight's pot will turn out exactly like last night's. That's what we mill for in Vellalur.",
      ta: "நல்ல அரிசி விசேஷம் மட்டும் அல்ல — இன்றிரவு சாதம் நேற்றிரவு போலவே வரும் என்ற நம்பிக்கை. அதற்காகவே வெள்ளலூரில் அரைக்கிறோம்.",
    },
  },
  brands: {
    title: {
      en: "Eight varieties. One Vellalur standard.",
      ta: "எட்டு வகைகள். ஒரே வெள்ளலூர் தரம்.",
    },
    body: {
      en: "Each pack is positioned for a distinct kitchen and budget — but every bag carries the same promise: pure, consistent, mill-direct rice.",
      ta: "ஒவ்வொரு வகையும் வெவ்வேறு சமையலறைக்கும் பட்ஜெட்டிற்கும் — ஆனால் ஒவ்வொரு பையும் ஒரே வாக்குறுதி: தூய்மை, நிலைத்தன்மை, ஆலையிலிருந்து நேரடி.",
    },
    segments: {
      All: { en: "All", ta: "அனைத்தும்" },
      Premium: { en: "Premium", ta: "பிரீமியம்" },
      Popular: { en: "Popular", ta: "பிரபலம்" },
      Daily: { en: "Daily", ta: "தினசரி" },
      Boiled: { en: "Boiled", ta: "புழுங்கல்" },
    } as Record<string, { en: string; ta: string }>,
  },
  ship: {
    badge: { en: "From Vellalur to the world", ta: "வெள்ளலூரிலிருந்து உலகுக்கு" },
    title: {
      en: "Buy here. Send love home — or abroad.",
      ta: "இங்கே வாங்கவும். வீட்டிற்கும் வெளிநாட்டிற்கும் அனுப்பவும்.",
    },
  },
  audience: {
    title: {
      en: "For your kitchen — or for family far away",
      ta: "உங்கள் சமையலறைக்கு — அல்லது தூரத்து குடும்பத்திற்கு",
    },
  },
  contact: {
    title: { en: "One call away", ta: "ஒரு அழைப்பு தூரம்" },
    body: {
      en: "Whether you need today's rice for home or a bulk quote — our Vellalur team picks up.",
      ta: "வீட்டிற்கு இன்றைய அரிசி வேண்டுமா, மொத்த விலை வேண்டுமா — வெள்ளலூர் குழு பதிலளிக்கும்.",
    },
    order: { en: "Rice order", ta: "அரிசி ஆர்டர்" },
    millDesk: { en: "Mill desk", ta: "ஆலை மேசை" },
    tap: { en: "tap to call", ta: "அழைக்க தட்டவும்" },
  },
  productsPage: {
    title: { en: "Traditional Rice Varieties", ta: "பாரம்பரிய அரிசி வகைகள்" },
    body: {
      en: "heritage varieties — cart saved automatically · Online payment only (No COD)",
      ta: "பாரம்பரிய வகைகள் — வண்டி தானாக சேமிக்கப்படும் · ஆன்லைன் பேமெண்ட் மட்டும் (COD இல்லை)",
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

/** Tamil product blurbs — shown under English description */
export const PRODUCT_DESC_TA: Record<string, string> = {
  jgl: "தினசரி சாப்பாட்டிற்கு நேர்மையான எடை, நியாய விலை — வெள்ளலூர் ஆலை அரிசி.",
  "akshaya-rice": "மென்மையான வெள்ளை அரிசி — சாம்பார் சாதம், தயிர் சாதத்திற்கு ஏற்றது.",
  "ponni-boiled-rice": "நீராவியில் புழுங்கிய பொன்னி — ஊட்டச்சத்துடன் தென்னிந்திய வீடுகளின் அன்றாட அரிசி.",
  "ponni-raw-rice": "கிளாசிக் பொன்னி பச்சரிசி — பஞ்சுபோல், ஒட்டாத சாதம்.",
  "rnr-15048": "பிரபலமான அதிக மகசூல் அரிசி — குடும்ப சாப்பாட்டிற்கு மென்மையான, ஒட்டாத தானியம்.",
  "kichili-samba": "நறுமண சம்பா — விருந்து மற்றும் விருந்தினர் உணவிற்கு மென்மையான தானியம்.",
  "mappillai-samba": "பாரம்பரிய சிவப்பு அரிசி — ஆரோக்கிய தினசரி உணவிற்கு வலிமை மற்றும் ஊட்டம்.",
  "seeraga-samba": "சிறிய நறுமண தானியம் — பிரியாணி கிளாசிக்; தனியாக வேகும், வாசனை மிகுந்தது.",
};
