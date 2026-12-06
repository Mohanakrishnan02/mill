import { HeroSection } from "@/components/HeroSection";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { StatsBand } from "@/components/StatsBand";
import { FeaturedStory } from "@/components/FeaturedStory";
import { StorySection } from "@/components/StorySection";
import { BrandsGrid } from "@/components/BrandsGrid";
import { QualityProcess } from "@/components/QualityProcess";
import { AudienceCTA } from "@/components/AudienceCTA";
import { ShipWorldwide } from "@/components/ShipWorldwide";
import { ContactSection } from "@/components/ContactSection";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeStrip />
      <StatsBand />
      <RevealOnScroll>
        <FeaturedStory />
      </RevealOnScroll>
      <RevealOnScroll delay={60}>
        <StorySection />
      </RevealOnScroll>
      <RevealOnScroll delay={80} direction="scale">
        <BrandsGrid />
      </RevealOnScroll>
      <RevealOnScroll delay={60}>
        <QualityProcess />
      </RevealOnScroll>
      <RevealOnScroll delay={80} direction="up">
        <ShipWorldwide />
      </RevealOnScroll>
      <RevealOnScroll delay={80} direction="up">
        <AudienceCTA />
      </RevealOnScroll>
      <RevealOnScroll delay={60}>
        <ContactSection />
      </RevealOnScroll>
    </>
  );
}
