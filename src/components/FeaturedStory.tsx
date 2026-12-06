"use client";

import Image from "next/image";
import Link from "next/link";
import { getFeaturedProducts } from "@/lib/products";
import { PRODUCT_DESC_TA, UI } from "@/lib/ui-copy";
import { useLanguage } from "@/context/LanguageContext";

export function FeaturedStory() {
  const featured = getFeaturedProducts();
  const { pair, isTa } = useLanguage();
  const title = pair(UI.featured.title);
  const body = pair(UI.featured.body);

  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className="text-3xl text-[#14261C] sm:text-4xl"
            style={
              title.primaryIsTa
                ? { fontFamily: "var(--font-tamil)" }
                : { fontFamily: "var(--font-yeseva)" }
            }
          >
            {title.primary}
          </h2>
          <p
            className="mt-2 text-lg text-[#2F6B3A]"
            style={!title.primaryIsTa ? { fontFamily: "var(--font-tamil)" } : { fontFamily: "var(--font-yeseva)" }}
          >
            {title.secondary}
          </p>
          <p
            className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base"
            style={body.primaryIsTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {body.primary}
          </p>
          <p
            className="mt-2 text-sm leading-relaxed text-stone-500"
            style={!body.primaryIsTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {body.secondary}
          </p>
        </div>

        <div className="mt-12 space-y-10">
          {featured.map((p, idx) => {
            const tagline = p.tags?.find((t) => t.includes(".")) || p.description;
            const reverse = idx % 2 === 1;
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
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B8860B]">
                    {p.name} · {p.tamil}
                  </p>
                  <h3
                    className="mt-2 text-2xl text-[#14261C] sm:text-3xl"
                    style={{ fontFamily: "var(--font-yeseva)" }}
                  >
                    {tagline}
                  </h3>
                  <p
                    className="mt-3 text-sm leading-relaxed text-stone-600"
                    style={isTa && PRODUCT_DESC_TA[p.slug] ? { fontFamily: "var(--font-tamil)" } : undefined}
                  >
                    {isTa && PRODUCT_DESC_TA[p.slug] ? PRODUCT_DESC_TA[p.slug] : p.description}
                  </p>
                  {PRODUCT_DESC_TA[p.slug] && (
                    <p
                      className="mt-1.5 text-sm leading-relaxed text-stone-500"
                      style={!isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
                    >
                      {isTa ? p.description : PRODUCT_DESC_TA[p.slug]}
                    </p>
                  )}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {[p.badgeLabel, "1–25 kg", "ஆலை நேரடி"].map((chip) => (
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
                    className="mt-6 inline-flex flex-col items-start rounded-full bg-[#2F6B3A] px-5 py-2.5 text-sm font-bold leading-tight text-white transition hover:bg-[#1E4D2B]"
                  >
                    <span>Shop {p.name}</span>
                    <span lang="ta" className="text-[10px] font-semibold opacity-85" style={{ fontFamily: "var(--font-tamil)" }}>
                      {p.tamil} வாங்க
                    </span>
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
