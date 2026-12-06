"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { getProductsBySegment } from "@/lib/products";
import { formatINR } from "@/lib/format";
import { UI } from "@/lib/ui-copy";
import { useLanguage } from "@/context/LanguageContext";

const SEGMENTS = ["All", "Premium", "Popular", "Daily", "Boiled"] as const;

export function BrandsGrid() {
  const [segment, setSegment] = useState<(typeof SEGMENTS)[number]>("All");
  const list = useMemo(() => getProductsBySegment(segment), [segment]);
  const { t, isTa } = useLanguage();

  return (
    <section id="brands" className="scroll-mt-24 bg-[#FAF6EB] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className="text-3xl text-[#14261C] sm:text-4xl"
            style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
          >
            {t(UI.brands.title)}
          </h2>
          <p
            className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base"
            style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {t(UI.brands.body)}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Rice segments"
          className="mx-auto mt-8 flex max-w-xl flex-wrap items-center justify-center gap-2"
        >
          {SEGMENTS.map((s) => {
            const active = segment === s;
            return (
              <button
                key={s}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSegment(s)}
                className={`rounded-full px-4 py-2 text-sm font-semibold leading-tight transition ${
                  active
                    ? "bg-[#2F6B3A] text-white shadow-md"
                    : "bg-white text-[#3D3428] ring-1 ring-stone-200 hover:ring-[#2F6B3A]/40"
                }`}
                style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
              >
                {t(UI.brands.segments[s])}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, index) => {
            const from = p.variants[0]?.price ?? 0;
            const tagline = p.tags?.find((tag) => tag.includes(".")) || p.badgeLabel;
            return (
              <Link
                key={p.id}
                href={`/products/${p.slug}`}
                className="trend-card brand-card-in group overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm"
                style={{ animationDelay: `${Math.min(index, 7) * 60}ms` }}
              >
                <div className="relative aspect-[4/3] bg-[#F5EDD8]">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-contain p-5 transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#2F6B3A] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#E8C547]">
                    {p.badgeLabel}
                  </span>
                </div>
                <div className="p-5">
                  <h3
                    className="text-lg font-bold text-[#14261C]"
                    style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
                  >
                    {isTa ? p.tamil || p.name : p.name}
                  </h3>
                  <p className="mt-2 text-sm italic text-stone-600">&ldquo;{tagline}&rdquo;</p>
                  <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-stone-500">
                    {p.description}
                  </p>
                  <p className="mt-4 text-sm font-bold text-[#1E4D2B]">
                    {isTa ? "முதல்" : "From"} {formatINR(from)}
                    <span className="ml-1 font-medium text-stone-400">· 1–25 kg</span>
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="inline-flex rounded-full border border-[#2F6B3A] px-6 py-3 text-sm font-bold text-[#2F6B3A] transition hover:bg-[#2F6B3A] hover:text-white"
            style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {isTa ? "முழு பட்டியல் பார்க்க" : "View full catalog"}
          </Link>
        </div>
      </div>
    </section>
  );
}
