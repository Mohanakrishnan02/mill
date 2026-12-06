import { HeroSection } from "@/components/HeroSection";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { StorySection } from "@/components/StorySection";
import { BrandsGrid } from "@/components/BrandsGrid";
import { ContactSection } from "@/components/ContactSection";
import { RevealOnScroll } from "@/components/RevealOnScroll";

/**
 * Lean rice-mill homepage (marketing lead cut):
 * Hero → trust strip → Shop → short Story → Contact.
 * Removed duplicate story/process/audience/shipping walls of text.
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeStrip />
      <RevealOnScroll direction="scale">
        <BrandsGrid />
      </RevealOnScroll>
      <RevealOnScroll delay={40}>
        <StorySection />
      </RevealOnScroll>
      <RevealOnScroll delay={40} direction="up">
        <ContactSection />
      </RevealOnScroll>
    </>
  );
}
