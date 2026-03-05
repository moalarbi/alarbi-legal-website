import Link from "next/link";
import { ServicesGrid } from "./ServicesGrid";

export function ServicesHighlightSection() {
  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="text-center mb-12 reveal">
          <h2 className="section-title">خدماتنا القانونية</h2>
          <p className="section-subtitle mx-auto">
            نغطي أبرز مجالات التقاضي والاستشارات القانونية في المملكة العربية السعودية.
          </p>
        </div>

        <ServicesGrid preview={true} />

        <div className="text-center mt-10 reveal">
          <Link href="/services" className="btn-navy text-base px-8 py-3.5">
            عرض جميع الخدمات الـ 12
          </Link>
        </div>
      </div>
    </section>
  );
}
