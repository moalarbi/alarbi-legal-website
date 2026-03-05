import type { Metadata } from "next";
import { SITE_NAME, PHONE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "سياسة الخصوصية",
  description: "سياسة الخصوصية لمكتب العربي للخدمات القانونية.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white pb-16">
      <div className="bg-navy pt-28 pb-12 md:pt-36">
        <div className="container-main">
          <h1 className="text-3xl md:text-4xl font-bold text-white">سياسة الخصوصية</h1>
          <p className="text-gray-400 mt-2">آخر تحديث: يناير 2025</p>
        </div>
      </div>

      <div className="container-main py-12 max-w-3xl prose-ar">
        <div className="space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-navy mb-3">مقدمة</h2>
            <p>
              يلتزم {SITE_NAME} بحماية خصوصية عملائه وزوار موقعه الإلكتروني. توضح هذه السياسة كيفية جمع المعلومات واستخدامها وحمايتها.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">المعلومات التي نجمعها</h2>
            <p>نجمع المعلومات التي تقدمها طوعاً عند:</p>
            <ul className="list-disc list-inside space-y-1 mt-2 text-sm">
              <li>تعبئة نموذج الحجز أو التواصل</li>
              <li>التواصل عبر الهاتف أو واتساب</li>
              <li>زيارة مكتبنا للاستشارة</li>
            </ul>
            <p className="mt-3">تشمل هذه المعلومات: الاسم، رقم الجوال، البريد الإلكتروني (اختياري)، وملخص الاستفسار القانوني.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">كيف نستخدم المعلومات</h2>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>تأكيد مواعيد الاستشارة والتواصل بشأنها</li>
              <li>تقديم الخدمات القانونية المطلوبة</li>
              <li>تحسين جودة خدماتنا</li>
              <li>الامتثال للمتطلبات القانونية والتنظيمية</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">السرية المهنية</h2>
            <p>
              جميع المعلومات التي تشاركها مع المكتب بشأن قضيتك محمية بالسرية المهنية الكاملة وفقاً لأنظمة المحاماة في المملكة العربية السعودية. لا يُفصح عنها لأي طرف ثالث دون موافقتك الصريحة، إلا ما تقتضيه متطلبات التقاضي أو الجهات الرقابية المختصة.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">مشاركة المعلومات</h2>
            <p>
              لا نبيع ولا نؤجر ولا نشارك معلوماتك الشخصية مع أطراف ثالثة لأغراض تسويقية. قد تُشارك المعلومات فقط عند الضرورة القانونية أو بموافقتك.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">حقوقك</h2>
            <p>يحق لك في أي وقت:</p>
            <ul className="list-disc list-inside space-y-1 mt-2 text-sm">
              <li>طلب الاطلاع على البيانات التي نحتفظ بها عنك</li>
              <li>طلب تصحيح بيانات غير دقيقة</li>
              <li>طلب حذف بياناتك في حدود ما يسمح به القانون</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">التواصل</h2>
            <p>لأي استفسار بشأن سياسة الخصوصية، تواصل معنا على: {PHONE}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
