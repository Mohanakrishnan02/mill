"use client";

import Image from "next/image";
import Link from "next/link";
import { getFeaturedProducts } from "@/lib/products";
import { PRODUCT_DESC_TA, UI } from "@/lib/ui-copy";
import { useLanguage } from "@/context/LanguageContext";

export function FeaturedStory() {
  const featured = getFeaturedProducts();
  const { t, isTa } = useLanguage();

  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className="text-3xl text-[#14261C] sm:text-4xl"
            style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
          >
            {t(UI.featured.title)}
          </h2>
          <p
            className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base"
            style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {t(UI.featured.body)}
          </p>
        </div>

        <div className="mt-12 space-y-10">
          {featured.map((p, idx) => {
            const tagline = p.tags?.find((tag) => tag.includes(".")) || p.description;
            const reverse = idx % 2 === 1;
            const desc = isTa && PRODUCT_DESC_TA[p.slug] ? PRODUCT_DESC_TA[p.slug] : p.description;
            return (
              <article
                key={p.id}
                className={`trend-card grid items-center gap-8 overflow-hidden rounded-3xl border border-stone-200 bg-[#FAF6EB] p-5 sm:grid-cols-2 sm:p-8 ${
                  reverse ? "sm:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-2xl bg-white">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-contain p-6"
                    sizes="(max-width: 640px) 90vw, 380px"
                  />
                </div>
                <div>
                  <p
                    className="text-xs font-bold uppercase tracking-[0.16em] text-[#B8860B]"
                    style={isTa ? { fontFamily: "var(--font-tamil)", textTransform: "none" } : undefined}
                  >
                    {isTa ? p.tamil || p.name : p.name}
                  </p>
                  <h3
                    className="mt-2 text-2xl text-[#14261C] sm:text-3xl"
                    style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
                  >
                    {tagline}
                  </h3>
                  <p
                    className="mt-3 text-sm leading-relaxed text-stone-600"
                    style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
                  >
                    {desc}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {[p.badgeLabel, "1–25 kg"].map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full bg-[#2F6B3A]/10 px-3 py-1 text-[11px] font-semibold text-[#1E4D2B]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/products/${p.slug}`}
                    className="mt-6 inline-flex items-center rounded-full bg-[#2F6B3A] px-5 py-2.5 text-sm font-bold leading-tight text-white transition hover:bg-[#1E4D2B]"
                    style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
                  >
                    {isTa ? `${p.tamil || p.name} வாங்க` : `Shop ${p.name}`}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
