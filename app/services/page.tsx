import type { Metadata } from "next";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { RevealSection } from "@/components/ui/RevealSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";

export const metadata: Metadata = {
  title: "الخدمات القانونية",
  description:
    "تعرف على جميع الخدمات القانونية التي يقدمها مكتب العربي في الرياض: تجاري، أحوال شخصية، عمالي، جنائي، عقاري، وأكثر.",
};

export default function ServicesPage() {
  return (
    <RevealSection>
      {/* Page header */}
      <section className="bg-navy pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container-main text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            خدماتنا القانونية
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            نغطي 12 مجالاً قانونياً رئيسياً في المملكة العربية السعودية. اختر المجال الذي يخصك لتعرف أكثر.
          </p>
          <div className="mt-6 text-sm text-gray-500">
            💡 على الحاسوب: مرّر الفأرة على الخدمة للتفاصيل. على الجوال: اضغط على الخدمة.
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="section-padding">
        <div className="container-main">
          <ServicesGrid preview={false} />
        </div>
      </section>

      <FinalCTASection />
    </RevealSection>
  );
}
