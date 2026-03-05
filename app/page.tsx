import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { ServicesHighlightSection } from "@/components/sections/ServicesHighlightSection";
import { HowBookingWorksSection } from "@/components/sections/HowBookingWorksSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { RevealSection } from "@/components/ui/RevealSection";

export const metadata: Metadata = {
  title: "مكتب العربي للخدمات القانونية | استشارات قانونية في الرياض",
  description:
    "احجز موعد استشارة قانونية في مكتب العربي بالرياض – حي الشفاء. خبرة في التجاري والأحوال الشخصية والعمالي والجنائي وأكثر.",
};

export default function HomePage() {
  return (
    <RevealSection>
      <HeroSection />
      <WhyUsSection />
      <ServicesHighlightSection />
      <HowBookingWorksSection />
      <StatsSection />
      <TestimonialsSection />
      <FinalCTASection />
    </RevealSection>
  );
}
