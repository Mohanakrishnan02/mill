import { IMAGES } from "./images";
import { BRAND_CONFIG } from "@/config/brand";

export const JOURNEY = {
  yearsExperience: BRAND_CONFIG.yearsExperience,
  foundedYear: BRAND_CONFIG.foundedYear,
  videoUrl:
    "https://videos.pexels.com/video-files/3129671/3129671-hd_1920_1080_25fps.mp4",
  videoPoster: IMAGES.journey.fields,
} as const;

export type JourneyStep = {
  id: string;
  titleEn: string;
  titleTa: string;
  descEn: string;
  descTa: string;
  image: string;
  icon: string;
};

export type JourneyMilestone = {
  year: string;
  titleEn: string;
  titleTa: string;
  descEn: string;
  descTa: string;
  quoteEn?: string;
  quoteTa?: string;
  emoji?: string;
};

/** True family journey of Kannan Rice Mill — worker → leases → mother → son */
export const familyGenerations = [
  {
    emoji: "👨‍🌾",
    titleEn: "Father — from worker to mill keeper",
    titleTa: "தந்தை — தொழிலாளியிலிருந்து ஆலை காவலர் வரை",
    descEn:
      "He began as a rice-mill worker, later took mills on lease — first for about 7–8 years, then another lease where people came to know the name Kannan Rice Mill for nearly 8 years. Moves for his son's education took the family through more mills (about 1 year, then 2 years, then 5+ years) until the present chapter.",
    descTa:
      "நெல் ஆலையில் தொழிலாளியாக தொடங்கி, பின்னர் குத்தகையில் ஆலை நடத்தினார் — முதலில் சுமார் 7–8 ஆண்டுகள்; பிறகு மற்றொரு குத்தகையில் கண்ணன் ரைஸ் மில் என்ற பெயர் மக்களிடம் பிரபலமானது (~8 ஆண்டுகள்). மகனின் படிப்பிற்காக இடம்பெயர்ந்து மேலும் ஆலைகளில் (1 ஆண்டு, 2 ஆண்டு, 5+ ஆண்டு) பணியாற்றினார்.",
    quoteEn: "Honest weight. No shortcuts. Every bag like the last.",
    quoteTa: "நேர்மையான எடை. குறுக்கு வழி இல்லை. ஒவ்வொரு பையும் முந்தையதைப் போல.",
  },
  {
    emoji: "👩‍🌾",
    titleEn: "Mother — carried the mill forward",
    titleTa: "தாய் — ஆலையை தொடர்ந்து காத்தார்",
    descEn:
      "After Appa passed on 10 May 2021 (during the corona years), Amma took over the rice mill and followed the same procedures her husband lived by — so customers never felt the standard break.",
    descTa:
      "2021 மே 10 அன்று (கொரோனா காலத்தில்) அப்பா மறைந்த பிறகு, அம்மா ஆலையை ஏற்று, கணவர் பின்பற்றிய அதே முறைகளைத் தொடர்ந்தார் — வாடிக்கையாளர்களுக்கு தரம் மாறாமல் இருந்தது.",
    quoteEn: "His process stays. The kitchen must still trust every bag.",
    quoteTa: "அவர் முறை தொடர்கிறது. ஒவ்வொரு பையையும் சமையலறை நம்ப வேண்டும்.",
  },
  {
    emoji: "👨‍💼",
    titleEn: "Son — from Chennai career to Kannan Rice Mill",
    titleTa: "மகன் — சென்னை வேலையிலிருந்து கண்ணன் ரைஸ் மில் வரை",
    descEn:
      "After graduating and working as an employee in Chennai, he gained experience, then chose the family craft — taking over the mill and strengthening the Kannan Rice Mill name for homes near Vellalur and families across the world.",
    descTa:
      "பட்டம் பெற்று சென்னையில் பணியாற்றிய பிறகு, அனுபவம் பெற்று குடும்பத் தொழிலுக்குத் திரும்பினார் — ஆலையை ஏற்று கண்ணன் ரைஸ் மில் பெயரை வெள்ளலூர் அருகேயும் உலகெங்கும் உள்ள குடும்பங்களுக்கும் வலுப்படுத்தினார்.",
    quoteEn: "We don't change the grain's honesty — we only grow the reach.",
    quoteTa: "தானியத்தின் நேர்மையை மாற்ற மாட்டோம் — அடைவை மட்டும் வளர்ப்போம்.",
  },
] as const;

export const storyQuotes = [
  {
    en: "Every bag must cook the way the last one did.",
    ta: "ஒவ்வொரு பையும் முந்தைய பை போலவே சமைக்க வேண்டும்.",
    byEn: "— Father's standard",
    byTa: "— அப்பாவின் தரம்",
  },
  {
    en: "Lease or own land — the milling way stays the same.",
    ta: "குத்தகை அல்லது சொந்த இடம் — அரைப்பு முறை ஒன்றுதான்.",
    byEn: "— Family principle",
    byTa: "— குடும்ப கொள்கை",
  },
  {
    en: "From worker's hands to a name people call Kannan Rice Mill.",
    ta: "தொழிலாளியின் கைகளிலிருந்து கண்ணன் ரைஸ் மில் என்ற பெயர் வரை.",
    byEn: "— Our roots",
    byTa: "— எங்கள் வேர்",
  },
] as const;

export const journeySteps: JourneyStep[] = [
  {
    id: "fields",
    titleEn: "Paddy Fields",
    titleTa: "நெல் வயல்கள்",
    descEn: "We source paddy from trusted farmers across Vellalur and Madurai district.",
    descTa: "வெள்ளலூர் மற்றும் மதுரை மாவட்ட விவசாயிகளிடமிருந்து நம்பகமான நெல்லை தேர்ந்தெடுக்கிறோம்.",
    image: IMAGES.journey.fields,
    icon: "🌾",
  },
  {
    id: "harvest",
    titleEn: "Hand Harvest",
    titleTa: "கையால் அறுவடை",
    descEn: "Seasonal harvest at peak ripeness — only the best grains enter our mill.",
    descTa: "சரியான பழுப்பு நிலையில் அறுவடை — சிறந்த நெல் மட்டுமே ஆலைக்கு வருகிறது.",
    image: IMAGES.journey.harvest,
    icon: "✂️",
  },
  {
    id: "drying",
    titleEn: "Sun Drying",
    titleTa: "வெயிலில் உலர்த்தல்",
    descEn: "Natural sun-drying preserves aroma, taste, and traditional grain quality.",
    descTa: "இயற்கை வெயில் உலர்த்தல் — நறுமணம், சுவை, பாரம்பரிய தரத்தை காக்கிறது.",
    image: IMAGES.journey.drying,
    icon: "☀️",
  },
  {
    id: "milling",
    titleEn: "Stone Milling",
    titleTa: "கல் அரைத்தல்",
    descEn: "Traditional stone-mill process — unpolished rice with full nutrition intact.",
    descTa: "பாரம்பரிய கல் அரைப்பு — பொலிஷ் இல்லாத, முழு ஊட்டச்சத்துடன் அரிசி.",
    image: IMAGES.journey.milling,
    icon: "⚙️",
  },
  {
    id: "sorting",
    titleEn: "Hand Sorting",
    titleTa: "கையால் தேர்வு",
    descEn: "Every batch is hand-checked — broken grains and impurities removed.",
    descTa: "ஒவ்வொரு தொகுப்பும் கையால் பரிசோதனை — உடைந்த நெல், கழிவுகள் நீக்கப்படுகின்றன.",
    image: IMAGES.journey.sorting,
    icon: "🤲",
  },
  {
    id: "packing",
    titleEn: "Packed & Delivered",
    titleTa: "பேக்கிங் & டெலிவரி",
    descEn: "Fresh packs from 1 kg to 25 kg — delivered straight to your doorstep.",
    descTa: "1 kg முதல் 25 kg வரை — உங்கள் வீட்டு வாசலில் நேரடி டெலிவரி.",
    image: IMAGES.journey.packing,
    icon: "📦",
  },
];

export const journeyMilestones: JourneyMilestone[] = [
  {
    year: "Start",
    emoji: "🛠️",
    titleEn: "Father begins as a mill worker",
    titleTa: "தந்தை ஆலை தொழிலாளியாக தொடக்கம்",
    descEn:
      "Before any lease or brand name, Appa learned rice milling from the ground up — hard work on the mill floor, honest habits, and respect for every grain.",
    descTa:
      "குத்தகை அல்லது பிராண்ட் பெயருக்கு முன், அப்பா ஆலை தரையிலிருந்து நெல் அரைப்பைக் கற்றார் — கடின உழைப்பு, நேர்மை, ஒவ்வொரு தானியத்திற்கும் மரியாதை.",
    quoteEn: "First you serve the mill. Then the mill trusts you.",
    quoteTa: "முதலில் ஆலைக்கு சேவை செய். பிறகு ஆலை உன்னை நம்பும்.",
  },
  {
    year: "Lease 1",
    emoji: "📜",
    titleEn: "First lease — 7 to 8 years",
    titleTa: "முதல் குத்தகை — 7 முதல் 8 ஆண்டுகள்",
    descEn:
      "He took over a rice mill on lease and ran it for about seven to eight years — building trust with local families through consistent milling.",
    descTa:
      "குத்தகையில் ஒரு நெல் ஆலையை ஏற்று சுமார் ஏழு முதல் எட்டு ஆண்டுகள் நடத்தினார் — நிலையான அரைப்பால் உள்ளூர் குடும்பங்களுடன் நம்பிக்கை கட்டினார்.",
    quoteEn: "Lease the building. Own the standard.",
    quoteTa: "கட்டிடம் குத்தகை. தரம் சொந்தம்.",
  },
  {
    year: "Kannan name",
    emoji: "🏷️",
    titleEn: "Second lease — people call it Kannan Rice Mill",
    titleTa: "இரண்டாவது குத்தகை — கண்ணன் ரைஸ் மில் என்று அழைத்தனர்",
    descEn:
      "At another leased mill, the boards may have carried different names — but people popularly knew it as Kannan Rice Mill. That chapter lasted around eight years.",
    descTa:
      "மற்றொரு குத்தகை ஆலையில் பலகை பெயர்கள் வேறுபட்டிருக்கலாம் — ஆனால் மக்கள் கண்ணன் ரைஸ் மில் என்றே அழைத்தனர். அந்த அத்தியாயம் சுமார் எட்டு ஆண்டுகள்.",
    quoteEn: "A name becomes true when neighbours say it with trust.",
    quoteTa: "அண்டைவீட்டார் நம்பிக்கையுடன் சொல்லும்போது பெயர் உண்மையாகிறது.",
  },
  {
    year: "Moves",
    emoji: "🎒",
    titleEn: "Moves for son's education",
    titleTa: "மகன் கல்விக்காக இடம்பெயர்வு",
    descEn:
      "For his son's studies the family relocated — working about one year at one mill, two years at another place, then more than five years at the next rice mill — always carrying the same milling discipline.",
    descTa:
      "மகன் படிப்பிற்காக குடும்பம் இடம்பெயர்ந்தது — ஒரு ஆலையில் சுமார் ஒரு ஆண்டு, மற்றொரு இடத்தில் இரண்டு ஆண்டுகள், அடுத்த ஆலையில் ஐந்து ஆண்டுகளுக்கு மேல் — எப்போதும் அதே அரைப்பு ஒழுக்கம்.",
    quoteEn: "Education for the son. Consistency for the customer.",
    quoteTa: "மகனுக்கு கல்வி. வாடிக்கையாளருக்கு நிலைத்தன்மை.",
  },
  {
    year: "2021",
    emoji: "🕊️",
    titleEn: "10 May 2021 — Mother holds the mill",
    titleTa: "10 மே 2021 — தாய் ஆலையை ஏற்றார்",
    descEn:
      "In the corona period, on 10 May 2021, Appa passed away. Amma took over the rice mill and continued the same procedures he followed — so the family's promise to customers stayed unbroken.",
    descTa:
      "கொரோனா காலத்தில், 2021 மே 10 அன்று அப்பா மறைந்தார். அம்மா ஆலையை ஏற்று அவர் பின்பற்றிய அதே முறைகளைத் தொடர்ந்தார் — வாடிக்கையாளர்களுக்கான குடும்ப வாக்குறுதி உடைக்கப்படவில்லை.",
    quoteEn: "Grief at home. Duty at the mill.",
    quoteTa: "வீட்டில் துக்கம். ஆலையில் கடமை.",
  },
  {
    year: "Today",
    emoji: "🚀",
    titleEn: "Son returns — Kannan Rice Mill grows",
    titleTa: "மகன் திரும்புகிறார் — கண்ணன் ரைஸ் மில் வளர்கிறது",
    descEn:
      "After graduation and years as an employee in Chennai, the son stepped into business — taking over the mill and strengthening the Kannan Rice Mill brand from Vellalur to kitchens worldwide.",
    descTa:
      "பட்டப்படிப்பும் சென்னையில் பல ஆண்டு பணியும் முடிந்ததும், மகன் வணிகத்திற்கு வந்தார் — ஆலையை ஏற்று வெள்ளலூரிலிருந்து உலக சமையலறைகள் வரை கண்ணன் ரைஸ் மில் பிராண்டை வலுப்படுத்தினார்.",
    quoteEn: "Same father's way. Wider family's reach.",
    quoteTa: "அதே அப்பா முறை. விரிந்த குடும்ப அடைவு.",
  },
];

export const journeyStats = [
  { value: 23, suffix: "+", labelEn: "Years of milling trust", labelTa: "அரைப்பு நம்பிக்கை ஆண்டுகள்" },
  { value: 3, suffix: "", labelEn: "Generations of care", labelTa: "தலைமுறை அக்கறை" },
  { value: 8, suffix: "", labelEn: "Rice varieties", labelTa: "அரிசி வகைகள்" },
  { value: 100, suffix: "%", labelEn: "Father's process kept", labelTa: "அப்பா முறை பாதுகாப்பு" },
] as const;
