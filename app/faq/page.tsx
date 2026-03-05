"use client";
import { useState } from "react";
import { FinalCTASection } from "@/components/sections/FinalCTASection";

const faqs = [
  {
    q: "كيف يعمل نظام الحجز؟",
    a: "تملأ نموذج الحجز الإلكتروني بتفاصيلك وطبيعة قضيتك، ثم يصلك تأكيد خلال ساعات العمل. بعدها تحضر إلى مكتبنا في حي الشفاء بالرياض في الوقت المحدد.",
  },
  {
    q: "ماذا أحضر معي للاستشارة؟",
    a: "أحضر هويتك الوطنية، وأي وثائق ذات صلة بقضيتك (عقود، مراسلات، أحكام سابقة)، وأرقام تواصل الأطراف الأخرى إن وُجدت. كلما كانت المعلومات أوفر، كانت الاستشارة أدق.",
  },
  {
    q: "هل المعلومات التي أشاركها سرية؟",
    a: "نعم تماماً. كل ما تشاركه مع المكتب محمي بالسرية المهنية الكاملة، وهي التزام قانوني وأخلاقي لا استثناء فيه.",
  },
  {
    q: "ماذا لو كانت قضيتي عاجلة؟",
    a: "حدد خيار 'عاجل' في نموذج الحجز، وسنحاول استيعابك في أقرب وقت ممكن. يمكنك أيضاً التواصل معنا مباشرة عبر الهاتف أو واتساب للحالات الطارئة.",
  },
  {
    q: "هل تعلنون عن أتعابكم مسبقاً؟",
    a: "يُحدد مبلغ الأتعاب بعد الاطلاع على تفاصيل القضية خلال الاستشارة الأولى. لا نلتزم بأرقام عامة لأن كل قضية لها ظروفها. نلتزم بأن تكون الأتعاب واضحة قبل أي إجراء رسمي.",
  },
  {
    q: "هل يمكنني إعادة جدولة أو إلغاء الموعد؟",
    a: "نعم، يمكنك التواصل معنا لإعادة الجدولة قبل موعدك بوقت كافٍ. نفهم أن الظروف تتغير وسنبذل جهدنا لإيجاد بديل مناسب.",
  },
  {
    q: "ما ساعات العمل؟",
    a: "نعمل من الأحد إلى الخميس، من الساعة 9:00 صباحاً حتى 5:00 مساءً. الجمعة والسبت إجازة رسمية.",
  },
  {
    q: "ما المجالات القانونية التي تتخصصون فيها؟",
    a: "نتخصص في 12 مجالاً قانونياً تشمل: التجاري، الأحوال الشخصية، العمالي، الجنائي، التنفيذ، قسمة التركات، الحقوقي، المروري، النصب والاحتيال، العقاري، القضاء الإداري، والأخطاء الطبية.",
  },
  {
    q: "كم تستغرق جلسة الاستشارة؟",
    a: "تستغرق جلسة الاستشارة الأولى عادةً بين 30 و60 دقيقة حسب تعقيد القضية. بعدها تحصل على ملخص واضح لوضعك والخيارات المتاحة.",
  },
  {
    q: "ما قنوات التواصل المتاحة؟",
    a: "يمكنك التواصل معنا عبر: نموذج الحجز الإلكتروني، واتساب على نفس الرقم، أو الاتصال المباشر. جميع القنوات تؤدي إلى نفس الفريق.",
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`border border-gray-200 rounded-card overflow-hidden reveal reveal-delay-${(index % 3) + 1}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-right hover:bg-gray-50 transition-colors"
        aria-expanded={open}
      >
        <span className="font-bold text-navy text-sm md:text-base">{q}</span>
        <span className={`w-6 h-6 shrink-0 text-gold transition-transform duration-300 ${open ? "rotate-45" : ""}`}>
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>
      <div className={`accordion-content ${open ? "open" : ""}`}>
        <p className="px-5 pb-5 text-gray-600 leading-relaxed text-sm md:text-base">{a}</p>
      </div>
    </div>
  );
}

export default function FAQPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-navy pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container-main text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            الأسئلة الشائعة
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            إجابات على أبرز الأسئلة التي يطرحها عملاؤنا قبل موعد الاستشارة.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding">
        <div className="container-main max-w-3xl mx-auto">
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} index={i} />
            ))}
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}
