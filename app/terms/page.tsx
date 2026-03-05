import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = {
  title: "الشروط والأحكام",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white pb-16">
      <div className="bg-navy pt-28 pb-12 md:pt-36">
        <div className="container-main">
          <h1 className="text-3xl md:text-4xl font-bold text-white">الشروط والأحكام</h1>
          <p className="text-gray-400 mt-2">آخر تحديث: يناير 2025</p>
        </div>
      </div>

      <div className="container-main py-12 max-w-3xl">
        <div className="space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-navy mb-3">قبول الشروط</h2>
            <p>
              باستخدامك لهذا الموقع أو التواصل مع {SITE_NAME}، فإنك توافق على الشروط والأحكام المذكورة أدناه. إن كنت لا توافق عليها، يرجى عدم استخدام الموقع أو خدماتنا.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">طبيعة الخدمة</h2>
            <p>
              يقدم المكتب خدمات قانونية مرخصة في إطار نظام المحاماة السعودي. الاستشارات والخدمات المقدمة تخضع لاتفاق مكتوب مسبق يحدد النطاق والأتعاب وطبيعة التمثيل القانوني.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">حجز المواعيد</h2>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>يُعد الحجز مؤكداً بعد تأكيد المكتب له عبر الهاتف أو واتساب.</li>
              <li>يرجى الحضور في الوقت المحدد. التأخر قد يؤثر على مدة الاستشارة.</li>
              <li>للإلغاء أو التأجيل، يرجى الإخطار المسبق بوقت كافٍ.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">الأتعاب والمدفوعات</h2>
            <p>
              تُحدد الأتعاب بعد التقييم الأولي للقضية وتُوثَّق في اتفاقية واضحة. لا يُستحق أي رسم بدون توقيع اتفاقية رسمية مسبقة.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">حدود المسؤولية</h2>
            <p>
              المكتب مسؤول عن تقديم الخدمات القانونية بمهنية وفق المعايير المعتمدة، غير أنه لا يضمن نتائج قضائية محددة إذ تخضع القضايا لتقدير الجهات القضائية المستقلة.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">الملكية الفكرية</h2>
            <p>
              جميع محتويات هذا الموقع من نصوص وتصاميم هي ملك لمكتب العربي للخدمات القانونية. لا يجوز نسخها أو إعادة نشرها دون إذن خطي مسبق.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">القانون المطبق</h2>
            <p>
              تخضع هذه الشروط لأنظمة المملكة العربية السعودية، وتختص المحاكم السعودية بالنظر في أي نزاع ينشأ عنها.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
