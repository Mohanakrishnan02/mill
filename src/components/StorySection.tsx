import Image from "next/image";
import { IMAGES } from "@/lib/images";
import { JOURNEY, journeyMilestones } from "@/lib/journey-content";
import { MILL } from "@/lib/mill-config";

export function StorySection() {
  const foundation = journeyMilestones[0];
  const today = journeyMilestones[journeyMilestones.length - 1];

  return (
    <section id="story" className="scroll-mt-24 bg-[#0a1a08] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl" style={{ fontFamily: "var(--font-yeseva)" }}>
            Built on trust. Proven by consistency.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
            What began in {JOURNEY.foundedYear} as a local mill in Vellalur has grown into a family rice
            brand — without ever compromising the founder&apos;s standard: every bag must cook the way
            the last one did.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {[foundation, today].map((m) => (
            <div
              key={m.year}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E8C547]">
                {m.year}
              </p>
              <h3 className="mt-2 text-xl" style={{ fontFamily: "var(--font-yeseva)" }}>
                {m.titleEn}
              </h3>
              <p className="mt-1 text-sm text-[#E8C547]/80" style={{ fontFamily: "var(--font-tamil)" }}>
                {m.titleTa}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/65">{m.descEn}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid items-center gap-0 overflow-hidden rounded-3xl border border-white/10 bg-[#14261C] md:grid-cols-2">
          <div className="relative aspect-[4/3] w-full md:min-h-full">
            <Image
              src={IMAGES.journey.fieldToFamily}
              alt="Golden paddy fields to fresh milled rice — Kannan Rice Mill, Vellalur"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority={false}
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#14261C]/40 md:to-[#14261C]/55"
              aria-hidden
            />
          </div>
          <div className="p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#E8C547]">
              From the field to your family
            </p>
            <p className="mt-3 text-lg leading-relaxed text-white/85">
              Trusted farmers across Vellalur and Madurai district. Traditional stone milling. Hand
              sorting. Fresh packs from 1 kg to 25 kg — delivered from {MILL.address}.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Standard quality", "Honest weight", "On-time service", "Trust & integrity"].map(
                (v) => (
                  <span
                    key={v}
                    className="rounded-full border border-[#E8C547]/30 px-3 py-1 text-[11px] font-semibold text-[#E8C547]"
                  >
                    {v}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
