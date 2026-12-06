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
    desc: "Order mill-fresh rice here and gift it to relatives in Dubai, Singapore, and beyond.",
  },
  {
    icon: Plane,
    title: "India + worldwide dispatch",
    desc: "Local doorstep near Vellalur, outstation across India, and courier support for overseas parcels.",
  },
  {
    icon: PackageCheck,
    title: "Always in stock",
    desc: "Eight varieties packed fresh — ready whenever your family needs a reliable bag.",
  },
];

export function ShipWorldwide() {
  return (
    <section className="relative overflow-hidden bg-[#14261C] py-14 text-white sm:py-16">
      <div className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-[#D4A017]/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-[#2F6B3A]/40 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E8C547]/35 bg-[#E8C547]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E8C547]">
            <Globe2 className="h-3.5 w-3.5" />
            From Vellalur to the world
          </p>
          <h2
            className="mt-5 text-3xl sm:text-4xl"
            style={{ fontFamily: "var(--font-yeseva)" }}
          >
            Buy here. Send love home — or abroad.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
            Many customers order Kannan Rice Mill packs for parents, siblings, and relatives living
            overseas. Our rice travels from Sivagangai Main Road, Vellalur to kitchens in Dubai,
            Singapore, Chennai, and cities worldwide — mill-fresh, anytime.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {POINTS.map(({ icon: Icon, title, desc }) => (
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
              <p className="mt-2 text-sm leading-relaxed text-white/70">{desc}</p>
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
