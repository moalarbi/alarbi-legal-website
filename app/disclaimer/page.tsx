import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = {
  title: "إخلاء المسؤولية",
};

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-white pb-16">
      <div className="bg-navy pt-28 pb-12 md:pt-36">
        <div className="container-main">
          <h1 className="text-3xl md:text-4xl font-bold text-white">إخلاء المسؤولية</h1>
          <p className="text-gray-400 mt-2">آخر تحديث: يناير 2025</p>
        </div>
      </div>

      <div className="container-main py-12 max-w-3xl">
        <div className="space-y-8 text-gray-700 leading-relaxed">
          <div className="bg-amber-50 border border-amber-200 rounded-card p-5">
            <p className="font-bold text-amber-800 mb-2">⚠️ تنبيه مهم</p>
            <p className="text-amber-700 text-sm">
              المحتوى الموجود على هذا الموقع لأغراض إعلامية عامة فقط، ولا يُعدّ استشارة قانونية رسمية ولا يُنشئ علاقة موكّل-محامٍ حتى يتم الاتفاق الرسمي.
            </p>
          </div>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">المحتوى الإعلامي</h2>
            <p>
              المعلومات المنشورة على موقع {SITE_NAME} ذات طابع تعريفي عام وتهدف إلى تعريف الزوار بطبيعة الخدمات القانونية المقدمة. هذه المعلومات لا تُعدّ رأياً قانونياً ملزماً في أي قضية بعينها.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">لا تُنشئ علاقة محامٍ-موكّل</h2>
            <p>
              تصفح هذا الموقع أو التواصل عبر نموذج الحجز أو واتساب لا يُنشئ علاقة قانونية رسمية بين الزائر والمكتب. تنشأ العلاقة المهنية الرسمية فقط بموجب اتفاقية توكيل موقعة وفق الأنظمة المعمول بها.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">دقة المعلومات</h2>
            <p>
              يسعى المكتب إلى تحديث المعلومات باستمرار، غير أن الأنظمة والتشريعات قابلة للتغيير. لذا لا يضمن المكتب دقة المعلومات المنشورة في جميع الأوقات وينصح دائماً بالتحقق من المصادر الرسمية.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">نتائج القضايا</h2>
            <p>
              أي إشارة إلى نتائج قضايا سابقة أو إحصاءات لا تعني ضماناً بتحقيق نتائج مماثلة. نتائج القضايا تتأثر بعوامل متعددة تتجاوز نطاق تحكم المكتب، منها تقدير الجهات القضائية وظروف كل قضية.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">الروابط الخارجية</h2>
            <p>
              قد يحتوي الموقع على روابط لمواقع خارجية. المكتب غير مسؤول عن محتوى هذه المواقع أو سياسات خصوصيتها.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">الاستشارة الرسمية</h2>
            <p>
              للحصول على رأي قانوني رسمي يخص وضعك أو قضيتك، يرجى حجز موعد استشارة في المكتب حيث تُعالَج كل قضية بشكل فردي ومستقل.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
