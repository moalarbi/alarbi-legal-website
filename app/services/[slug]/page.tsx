import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { services, getServiceBySlug } from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { RevealSection } from "@/components/ui/RevealSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const service = getServiceBySlug(params.slug);
  if (!service) return {};
  return {
    title: `${service.title_ar} – الخدمات القانونية`,
    description: service.short_description_ar,
  };
}

const processSteps = [
  { title: "الاستشارة الأولية", desc: "نستمع لوضعك بالكامل ونقيّم أبعاد القضية مع توضيح الخيارات المتاحة." },
  { title: "وضع خطة القضية", desc: "نضع خطة عمل واضحة تشمل الإجراءات المطلوبة والجدول الزمني المتوقع." },
  { title: "جمع الوثائق", desc: "نحدد الوثائق والإثباتات اللازمة ونساعدك في استيفائها بشكل صحيح." },
  { title: "التنفيذ والمتابعة", desc: "نتولى المرافعة والإجراءات القانونية مع إبقائك مطلعاً على كل خطوة." },
];

const whatToBring = [
  "الهوية الوطنية سارية المفعول",
  "جميع الوثائق والعقود ذات الصلة",
  "المراسلات والاتصالات الموثقة",
  "أي أحكام أو قرارات سابقة",
  "بيانات الطرف الآخر إن وُجدت",
];

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  return (
    <RevealSection>
      {/* Hero */}
      <section className="bg-navy pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container-main">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-gold/15 flex items-center justify-center text-gold shrink-0">
              <ServiceIcon iconKey={service.iconKey} className="w-10 h-10" />
            </div>
            <div>
              <Link href="/services" className="text-gray-400 text-sm hover:text-gold transition-colors mb-2 inline-block">
                ← الخدمات
              </Link>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                {service.title_ar}
              </h1>
              <p className="text-gray-400 text-lg">{service.short_description_ar}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Scenarios */}
      <section className="section-padding bg-bg-light">
        <div className="container-main">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold text-navy mb-6 reveal">
              الحالات التي نساعد فيها
            </h2>
            <ul className="space-y-3 reveal">
              {service.scenarios_ar.map((s, i) => (
                <li key={i} className="flex items-start gap-3 bg-white rounded-card p-4 shadow-card border border-transparent">
                  <span className="w-6 h-6 rounded-full bg-gold/15 text-gold flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-gray-700">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding">
        <div className="container-main">
          <h2 className="text-2xl font-bold text-navy mb-8 reveal">كيف نعالج قضيتك</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {processSteps.map((step, i) => (
              <div key={i} className={`card border border-transparent reveal reveal-delay-${(i % 2) + 1}`}>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-navy text-gold flex items-center justify-center font-bold text-sm shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="font-bold text-navy mb-1">{step.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What to bring */}
      <section className="section-padding bg-bg-light">
        <div className="container-main">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-navy mb-6 reveal">ماذا تحضر معك؟</h2>
            <div className="bg-white rounded-card shadow-card p-6 reveal">
              <ul className="space-y-3">
                {whatToBring.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <svg className="w-5 h-5 text-gold shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-navy">
        <div className="container-main text-center">
          <h2 className="text-3xl font-bold text-white mb-4 reveal">
            هل تحتاج استشارة في {service.title_ar}؟
          </h2>
          <p className="text-gray-400 mb-8 reveal">احجز موعدك الآن في مكتبنا بالرياض.</p>
          <div className="reveal">
            <Link
              href={`/booking?service=${service.slug}`}
              className="btn-primary text-lg px-10 py-4"
            >
              احجز موعد – {service.title_ar}
            </Link>
          </div>
        </div>
      </section>

      <FinalCTASection />
    </RevealSection>
  );
}
