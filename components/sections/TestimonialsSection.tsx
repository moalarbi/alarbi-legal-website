const testimonials = [
  {
    text: "تعاملت مع المكتب في قضية عمالية معقدة. أعجبني أسلوبهم في الشرح وتوضيح الخيارات دون مبالغة. النتيجة كانت إيجابية وفي الوقت المتوقع.",
    name: "ع. الرشيد",
    service: "قانون العمل",
  },
  {
    text: "استشارتي كانت في موضوع عقاري حساس. المكتب كان أمناً في التعامل، واضحاً في التوجيه، ولم يُضيع وقتي بإجراءات غير ضرورية.",
    name: "م. العتيبي",
    service: "قانون عقاري",
  },
  {
    text: "أحتاج محامياً فاهم في قضايا الأحوال الشخصية. وجدت ما أبحث عنه هنا: احترافية حقيقية وتعامل بشري في وقت صعب.",
    name: "ن. الحربي",
    service: "أحوال شخصية",
  },
  {
    text: "سرعة الاستجابة وترتيب الأولويات ميّزا تجربتي مع المكتب. قضيتي التجارية احتاجت متابعة دقيقة وكانت موجودة.",
    name: "ف. القحطاني",
    service: "قانون تجاري",
  },
];

export function TestimonialsSection() {
  return (
    <section className="section-padding bg-bg-light">
      <div className="container-main">
        <div className="text-center mb-12 reveal">
          <h2 className="section-title">ماذا يقول عملاؤنا</h2>
          <p className="section-subtitle mx-auto">
            تجارب حقيقية من عملاء اختاروا المكتب في لحظات تتطلب الثقة والدقة.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`card border border-transparent hover:border-gold/30 reveal reveal-delay-${(i % 2) + 1}`}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote mark */}
              <div className="text-gold/30 text-5xl font-serif leading-none mb-2">"</div>
              <p className="text-gray-700 leading-relaxed mb-5">{t.text}</p>

              <div className="border-t border-gray-100 pt-4">
                <span className="font-bold text-navy text-sm">{t.name}</span>
                <span className="text-gray-400 text-xs mr-2">• {t.service}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
