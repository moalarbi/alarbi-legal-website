import type { Metadata } from "next";
import Link from "next/link";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { RevealSection } from "@/components/ui/RevealSection";

export const metadata: Metadata = {
  title: "عن المكتب",
  description:
    "تعرف على مكتب العربي للخدمات القانونية في الرياض – نهجنا في العمل القانوني يقوم على الوضوح والسرية والمتابعة المنظمة.",
};

const values = [
  {
    title: "الوضوح أولاً",
    desc: "نحن نؤمن أن كل موكل يستحق أن يفهم وضعه القانوني بلغة واضحة. لا مصطلحات معقدة، لا غموض في الخيارات.",
  },
  {
    title: "السرية التامة",
    desc: "ما تشاركه معنا محمي بالسرية المهنية الكاملة. لا يخرج أي معلومة عن قضيتك دون موافقتك الصريحة.",
  },
  {
    title: "المتابعة المنظمة",
    desc: "كل ملف لديه مسار واضح وجدول زمني مرسوم. نبقيك مطلعاً على كل خطوة دون الحاجة إلى الملاحقة.",
  },
  {
    title: "الخطة القابلة للتنفيذ",
    desc: "من أول جلسة تخرج بخطة عملية محددة: ما الذي ستفعله، متى، وكيف. لا نكتفي بالتشخيص فقط.",
  },
];

export default function AboutPage() {
  return (
    <RevealSection>
      {/* Hero */}
      <section className="bg-navy pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container-main">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              عن مكتب العربي
            </h1>
            <p className="text-gray-400 text-xl">
              للخدمات القانونية
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-main">
          <div className="max-w-3xl reveal">
            <h2 className="text-2xl font-bold text-navy mb-6">نهجنا في العمل القانوني</h2>
            <div className="space-y-5 text-gray-700 leading-relaxed">
              <p>
                مكتب العربي للخدمات القانونية مكتب محاماة مقيم في الرياض، يخدم عملاءه في المملكة العربية السعودية بنهج قائم على الوضوح والمصداقية والمتابعة الفعلية.
              </p>
              <p>
                ننطلق من قناعة بسيطة: الاستشارة القانونية الجيدة ليست مجرد رأي قانوني — بل هي خطة عمل قابلة للتنفيذ، تُبنى بعد فهم عميق لوضع الموكل وأهدافه.
              </p>
              <p>
                نتعامل مع كل ملف بشكل مستقل، دون صياغات جاهزة أو حلول قالبية. ما يهمنا هو أن يفهم الموكل وضعه فعلاً، وأن يخرج من أول جلسة بوضوح كافٍ لاتخاذ قراره بثقة.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-bg-light">
        <div className="container-main">
          <h2 className="text-2xl font-bold text-navy mb-8 reveal">قيمنا الأساسية</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <div key={i} className={`card border-r-4 border-r-gold reveal reveal-delay-${(i % 2) + 1}`}>
                <h3 className="font-bold text-navy text-lg mb-2">{v.title}</h3>
                <p className="text-gray-600 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="section-padding">
        <div className="container-main">
          <div className="max-w-2xl reveal">
            <h2 className="text-2xl font-bold text-navy mb-4">موقعنا</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              مكتبنا في حي الشفاء بالرياض، ويمكنك الوصول إلينا خلال أيام العمل من الأحد إلى الخميس بين الساعة 9:00 ص و5:00 م.
            </p>
            <Link href="/booking" className="btn-primary">
              احجز موعدك الآن
            </Link>
          </div>
        </div>
      </section>

      <FinalCTASection />
    </RevealSection>
  );
}
