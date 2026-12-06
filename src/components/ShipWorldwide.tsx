import Link from "next/link";
import { Globe2, Gift, Plane, PackageCheck } from "lucide-react";
import { MILL } from "@/lib/mill-config";

const DESTINATIONS = [
  "Dubai",
  "Singapore",
  "Chennai",
  "Madurai",
  "Bangalore",
  "Malaysia",
  "USA",
  "UK",
  "Gulf",
  "All cities",
];

const POINTS = [
  {
    icon: Gift,
    title: "Send to family abroad",
    titleTa: "வெளிநாட்டு குடும்பத்திற்கு அனுப்பவும்",
    desc: "Order mill-fresh rice here and gift it to relatives in Dubai, Singapore, and beyond.",
    descTa: "இங்கே ஆர்டர் செய்து துபாய், சிங்கப்பூர் உறவினர்களுக்கு பரிசாக அனுப்புங்கள்.",
  },
  {
    icon: Plane,
    title: "India + worldwide dispatch",
    titleTa: "இந்தியா + உலக அனுப்புதல்",
    desc: "Local doorstep near Vellalur, outstation across India, and courier support for overseas parcels.",
    descTa: "வெள்ளலூர் அருகே உள்ளூர் டெலிவரி, இந்தியா முழுவதும், வெளிநாட்டு கோரியர் உதவி.",
  },
  {
    icon: PackageCheck,
    title: "Always in stock",
    titleTa: "எப்போதும் ஸ்டாக் உள்ளது",
    desc: "Eight varieties packed fresh — ready whenever your family needs a reliable bag.",
    descTa: "எட்டு வகைகளும் புதிதாக பேக் — உங்கள் குடும்பத்திற்கு எப்போதும் தயார்.",
  },
];

export function ShipWorldwide() {
  return (
    <section className="relative overflow-hidden bg-[#14261C] py-14 text-white sm:py-16">
      <div className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-[#D4A017]/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-[#2F6B3A]/40 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex flex-col items-center gap-0.5 rounded-2xl border border-[#E8C547]/35 bg-[#E8C547]/10 px-4 py-2 text-[#E8C547]">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em]">
              <Globe2 className="h-3.5 w-3.5" />
              From Vellalur to the world
            </span>
            <span lang="ta" className="text-[11px]" style={{ fontFamily: "var(--font-tamil)" }}>
              வெள்ளலூரிலிருந்து உலகுக்கு
            </span>
          </p>
          <h2
            className="mt-5 text-3xl sm:text-4xl"
            style={{ fontFamily: "var(--font-yeseva)" }}
          >
            Buy here. Send love home — or abroad.
          </h2>
          <p
            lang="ta"
            className="mt-2 text-lg text-[#E8C547]/90"
            style={{ fontFamily: "var(--font-tamil)" }}
          >
            இங்கே வாங்கவும். வீட்டிற்கும் வெளிநாட்டிற்கும் அனுப்பவும்.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
            Many customers order Kannan Rice Mill packs for parents, siblings, and relatives living
            overseas. Our rice travels from Sivagangai Main Road, Vellalur to kitchens in Dubai,
            Singapore, Chennai, and cities worldwide — mill-fresh, anytime.
          </p>
          <p
            lang="ta"
            className="mt-2 text-sm leading-relaxed text-white/55"
            style={{ fontFamily: "var(--font-tamil)" }}
          >
            பல வாடிக்கையாளர்கள் பெற்றோர், உடன்பிறப்புகள், வெளிநாட்டு உறவினர்களுக்கு அரிசி அனுப்புகிறார்கள்.
            வெள்ளலூர் சிவகங்கை மெயின் ரோட்டிலிருந்து துபாய், சிங்கப்பூர், சென்னை மற்றும் உலகம் முழுவதும் —
            ஆலை புதிய அரிசி, எப்போதும்.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {POINTS.map(({ icon: Icon, title, titleTa, desc, descTa }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition hover:border-[#E8C547]/35"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8C547]/15 text-[#E8C547]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#E8C547]" style={{ fontFamily: "var(--font-yeseva)" }}>
                {title}
              </h3>
              <p lang="ta" className="mt-1 text-sm text-[#E8C547]/80" style={{ fontFamily: "var(--font-tamil)" }}>
                {titleTa}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{desc}</p>
              <p lang="ta" className="mt-1 text-xs leading-relaxed text-white/50" style={{ fontFamily: "var(--font-tamil)" }}>
                {descTa}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {DESTINATIONS.map((city) => (
            <span
              key={city}
              className="rounded-full border border-[#E8C547]/25 bg-[#E8C547]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#E8C547]"
            >
              {city}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/products"
            className="rounded-full bg-[#D4A017] px-6 py-3 text-sm font-bold text-[#14261C] shadow-lg shadow-[#D4A017]/25 transition hover:scale-[1.03]"
          >
            Order rice to send
          </Link>
          <a
            href={`https://wa.me/${MILL.whatsapp}?text=${encodeURIComponent(
              "Hi Kannan Rice Mill, I want to send rice to family abroad. Please help with packing & courier."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#E8C547] hover:text-[#E8C547]"
          >
            WhatsApp for overseas send
          </a>
        </div>
      </div>
    </section>
  );
}
