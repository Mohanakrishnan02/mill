import Image from "next/image";
import Link from "next/link";
import { Truck, Clock, ShieldCheck } from "lucide-react";
import { MILL, DELIVERY } from "@/lib/mill-config";
import { MillLogo } from "./MillLogo";

export function Footer() {
  return (
    <footer className="mt-auto bg-[#14261C] text-stone-400">
      {/* Full-bleed brand banner — fills width edge to edge */}
      <div className="footer-banner-wrap relative w-full overflow-hidden border-b border-white/5">
        <div className="relative h-[200px] w-full sm:h-[260px] md:h-[300px]">
          <Image
            src="/images/footer-banner.png"
            alt="Tradition you can taste, quality you can trust"
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority={false}
          />
          {/* Soft edge blend so sides never look empty */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#14261C] via-[#14261C]/55 to-transparent"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[#14261C] via-[#14261C]/55 to-transparent"
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14261C]/70 via-transparent to-[#14261C]/25" />
          <div className="footer-banner-shimmer pointer-events-none absolute inset-0" aria-hidden />

          <div className="absolute inset-0 flex items-end justify-between gap-4 px-4 pb-5 sm:px-8 sm:pb-6">
            <div className="max-w-md">
              <p
                className="text-lg font-bold text-[#E8C547] sm:text-2xl"
                style={{ fontFamily: "var(--font-yeseva)" }}
              >
                Tradition you can taste.
              </p>
              <p className="mt-1 text-sm text-white/85 sm:text-base">
                Quality you can trust — from Vellalur mill to your kitchen.
              </p>
            </div>
            <div className="hidden flex-wrap justify-end gap-2 sm:flex">
              {["Stone milled", "Hand sorted", "Direct delivery"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#E8C547]/35 bg-[#14261C]/55 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#E8C547] backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="footer-banner-glow pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E8C547]/50 to-transparent" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 sm:px-6">
        <div>
          <MillLogo
            variant="stacked"
            className="rounded-xl bg-[#FAF6EB] p-2 shadow-sm"
          />
          <p className="mt-2 text-sm leading-relaxed">
            Traditional rice varieties from Vellalur, Madurai. Stone-milled, hand-sorted — direct from
            our mill to your kitchen.
          </p>
        </div>

        <div>
          <p className="font-semibold text-white">Quick Links</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-[#E8C547]">
                Home
              </Link>
            </li>
            <li>
              <Link href="/#story" className="hover:text-[#E8C547]">
                Our Story
              </Link>
            </li>
            <li>
              <Link href="/#brands" className="hover:text-[#E8C547]">
                Brands
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-[#E8C547]">
                Shop
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-[#E8C547]">
                Cart
              </Link>
            </li>
            <li>
              <Link href="/checkout" className="hover:text-[#E8C547]">
                Checkout
              </Link>
            </li>
            <li>
              <Link
                href="/track-order"
                className="inline-flex items-center gap-1.5 font-semibold text-[#2F6B3A] hover:text-[#E8C547]"
              >
                <Truck className="h-3.5 w-3.5" />
                Track Order
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-semibold text-white">Order & Delivery</p>
          <div className="mt-3 rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs leading-relaxed text-stone-300">
              Free local delivery ≤{DELIVERY.freeKm} km · India outstation + overseas send support ·
              Gift packs for family abroad · Online payment
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {[
                `Free ≤${DELIVERY.freeKm} km`,
                "Ship worldwide",
                "Gift abroad",
                "Always in stock",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#E8C547]/25 bg-[#E8C547]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#E8C547]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <ul className="mt-3 space-y-2 border-t border-white/10 pt-3 text-xs">
              <li className="flex items-center gap-2 text-stone-400">
                <Clock className="h-3.5 w-3.5 shrink-0 text-[#E8C547]" />
                {MILL.hours}
              </li>
              <li className="flex items-center gap-2 text-stone-400">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#2F6B3A]" />
                Min {DELIVERY.minKgBeyondMaxKm} kg beyond {DELIVERY.maxKm} km
              </li>
            </ul>
          </div>
        </div>

        <div>
          <p className="font-semibold text-white">Get in Touch</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={`tel:${MILL.phone}`} className="font-semibold text-[#E8C547]">
                {MILL.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${MILL.email}`} className="hover:text-[#E8C547]">
                {MILL.email}
              </a>
            </li>
            <li>
              {MILL.address}
              <br />
              {MILL.city} – {MILL.pincode}, {MILL.state}
            </li>
            <li>
              <a
                href={MILL.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E8C547] hover:underline"
              >
                📍 Open in Google Maps
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 py-4 text-center text-xs text-white/25">
        © {new Date().getFullYear()} {MILL.fullName}, Vellalur, Madurai – {MILL.pincode}
      </div>
    </footer>
  );
}
