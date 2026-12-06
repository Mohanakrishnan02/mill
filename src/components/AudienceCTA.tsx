import Link from "next/link";
import { MILL, DELIVERY } from "@/lib/mill-config";

export function AudienceCTA() {
  return (
    <section className="bg-[#FAF6EB] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          className="text-center text-3xl text-[#14261C] sm:text-4xl"
          style={{ fontFamily: "var(--font-yeseva)" }}
        >
          For your kitchen — or for family far away
        </h2>
        <p
          lang="ta"
          className="mt-2 text-center text-lg text-[#2F6B3A]"
          style={{ fontFamily: "var(--font-tamil)" }}
        >
          உங்கள் சமையலறைக்கு — அல்லது தூரத்து குடும்பத்திற்கு
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="trend-card rounded-3xl border border-stone-200 bg-white p-7 shadow-sm">
            <h3 className="text-xl text-[#14261C]" style={{ fontFamily: "var(--font-yeseva)" }}>
              Tonight&apos;s pot. Same as last night&apos;s.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              Skip the market guesswork — order mill-fresh rice for home near Vellalur, or pack a
              gift bag for relatives in other cities and abroad.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-stone-700">
              <li>• 1–25 kg packs, packed fresh from our mill.</li>
              <li>• Free local delivery within {DELIVERY.freeKm} km of Vellalur.</li>
              <li>• Courier / logistics help for India & overseas sends.</li>
              <li>• Soft, fluffy, consistent — bag after bag.</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="rounded-full bg-[#D4A017] px-5 py-2.5 text-sm font-bold text-[#14261C]"
              >
                Shop now
              </Link>
              <a
                href={`https://wa.me/${MILL.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-stone-300 px-5 py-2.5 text-sm font-semibold text-[#14261C]"
              >
                WhatsApp us
              </a>
            </div>
          </div>

          <div className="trend-card rounded-3xl border border-[#2F6B3A]/25 bg-[#1E4D2B] p-7 text-white shadow-sm">
            <h3 className="text-xl text-[#E8C547]" style={{ fontFamily: "var(--font-yeseva)" }}>
              Bulk, hotels & long-distance
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              Hotels, catering, wholesale, and families sending larger packs abroad — talk to the
              mill desk for pricing, packing, and dispatch from Vellalur.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-white/85">
              <li>• Eight varieties for every kitchen segment.</li>
              <li>• Outstation India + overseas courier guidance.</li>
              <li>• Honest seasonal pricing — talk directly to us.</li>
              <li>• {DELIVERY.minKgBeyondMaxKm}+ kg guidance for long-distance.</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`tel:${MILL.phone}`}
                className="rounded-full bg-[#D4A017] px-5 py-2.5 text-sm font-bold text-[#14261C]"
              >
                Call {MILL.phoneDisplay}
              </a>
              <a
                href={`tel:${MILL.millAlertPhone}`}
                className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white"
              >
                Mill desk {MILL.millAlertDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
