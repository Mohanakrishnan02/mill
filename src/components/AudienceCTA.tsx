"use client";

import Link from "next/link";
import { MILL, DELIVERY } from "@/lib/mill-config";
import { useLanguage } from "@/context/LanguageContext";

export function AudienceCTA() {
  const { isTa } = useLanguage();

  return (
    <section className="bg-[#FAF6EB] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          className="text-center text-3xl text-[#14261C] sm:text-4xl"
          style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
        >
          {isTa
            ? "உங்கள் சமையலறைக்கு — அல்லது தூரத்து குடும்பத்திற்கு"
            : "For your kitchen — or for family far away"}
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="trend-card rounded-3xl border border-stone-200 bg-white p-7 shadow-sm">
            <h3
              className="text-xl text-[#14261C]"
              style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
            >
              {isTa
                ? "இன்றைய பானை. நேற்றையதைப் போலவே."
                : "Tonight's pot. Same as last night's."}
            </h3>
            <p
              className="mt-3 text-sm leading-relaxed text-stone-600"
              style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
            >
              {isTa
                ? "சந்தை யூகத்தை விடுங்கள் — வெள்ளலூர் அருகே வீட்டுக்கு ஆர்டர் செய்யுங்கள், அல்லது பிற நகரங்கள் மற்றும் வெளிநாட்டு உறவினர்களுக்கு பரிசு பையை அனுப்புங்கள்."
                : "Skip the market guesswork — order mill-fresh rice for home near Vellalur, or pack a gift bag for relatives in other cities and abroad."}
            </p>
            <ul
              className="mt-5 space-y-2 text-sm text-stone-700"
              style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
            >
              {isTa ? (
                <>
                  <li>• 1–25 kg பைகள், ஆலையிலிருந்து புதிதாக பேக்.</li>
                  <li>• வெள்ளலூரிலிருந்து {DELIVERY.freeKm} கி.மீ. வரை இலவச உள்ளூர் டெலிவரி.</li>
                  <li>• இந்தியா & வெளிநாட்டு அனுப்புதலுக்கு கோரியர் உதவி.</li>
                  <li>• மென்மை, பஞ்சு, நிலைத்தன்மை — பைக்குப் பை.</li>
                </>
              ) : (
                <>
                  <li>• 1–25 kg packs, packed fresh from our mill.</li>
                  <li>• Free local delivery within {DELIVERY.freeKm} km of Vellalur.</li>
                  <li>• Courier / logistics help for India & overseas sends.</li>
                  <li>• Soft, fluffy, consistent — bag after bag.</li>
                </>
              )}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="rounded-full bg-[#D4A017] px-5 py-2.5 text-sm font-bold text-[#14261C]"
                style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
              >
                {isTa ? "இப்போது வாங்க" : "Shop now"}
              </Link>
              <a
                href={`https://wa.me/${MILL.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-stone-300 px-5 py-2.5 text-sm font-semibold text-[#14261C]"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="trend-card rounded-3xl border border-[#2F6B3A]/25 bg-[#1E4D2B] p-7 text-white shadow-sm">
            <h3
              className="text-xl text-[#E8C547]"
              style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
            >
              {isTa ? "மொத்தம், ஹோட்டல் & தொலைதூரம்" : "Bulk, hotels & long-distance"}
            </h3>
            <p
              className="mt-3 text-sm leading-relaxed text-white/75"
              style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
            >
              {isTa
                ? "ஹோட்டல்கள், கேட்டரிங், மொத்த விற்பனை, வெளிநாட்டு பெரிய பைகள் — விலை, பேக்கிங், வெள்ளலூர் அனுப்புதலுக்கு ஆலை மேசையை அழைக்கவும்."
                : "Hotels, catering, wholesale, and families sending larger packs abroad — talk to the mill desk for pricing, packing, and dispatch from Vellalur."}
            </p>
            <ul
              className="mt-5 space-y-2 text-sm text-white/85"
              style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
            >
              {isTa ? (
                <>
                  <li>• ஒவ்வொரு சமையலறைக்கும் எட்டு வகைகள்.</li>
                  <li>• இந்தியா வெளியூர் + வெளிநாட்டு கோரியர் வழிகாட்டுதல்.</li>
                  <li>• நேர்மையான பருவ விலை — நேரடி பேச்சு.</li>
                  <li>• தொலைதூரத்திற்கு {DELIVERY.minKgBeyondMaxKm}+ kg வழிகாட்டுதல்.</li>
                </>
              ) : (
                <>
                  <li>• Eight varieties for every kitchen segment.</li>
                  <li>• Outstation India + overseas courier guidance.</li>
                  <li>• Honest seasonal pricing — talk directly to us.</li>
                  <li>• {DELIVERY.minKgBeyondMaxKm}+ kg guidance for long-distance.</li>
                </>
              )}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`tel:${MILL.phone}`}
                className="rounded-full bg-[#D4A017] px-5 py-2.5 text-sm font-bold text-[#14261C]"
                style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
              >
                {isTa ? "அழை" : "Call"} {MILL.phoneDisplay}
              </a>
              <a
                href={`tel:${MILL.millAlertPhone}`}
                className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white"
                style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
              >
                {isTa ? "ஆலை மேசை" : "Mill desk"} {MILL.millAlertDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
