const features = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
    title: "خبرة عملية ووضوح في الخيارات",
    desc: "لا نقدم وعوداً مبهمة. نضع أمامك الخيارات المتاحة بصدق، ونشرح أثر كل خيار مسبقاً حتى تتخذ قرارك بثقة.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    title: "سرية وخصوصية في كل تواصل",
    desc: "ما تشاركه معنا يبقى بيننا. نلتزم بالسرية المهنية الكاملة من اللحظة الأولى دون استثناء.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
    title: "متابعة منظمة حتى ما تضيع التفاصيل",
    desc: "نتابع ملفك بشكل منظم ونحتفظ بكل وثيقة وتاريخ وإجراء حتى لا يضيع شيء في تعقيدات القضية.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "خطوات واضحة قبل أي إجراء",
    desc: "قبل أي خطوة قانونية، نشرح لك ماذا سيحدث، وما التوقع الزمني، وما تحتاج توفيره — بلا مفاجآت.",
  },
];

export function WhyUsSection() {
  return (
    <section className="section-padding bg-bg-light">
      <div className="container-main">
        <div className="text-center mb-12 reveal">
          <h2 className="section-title">لماذا تختار مكتبنا؟</h2>
          <p className="section-subtitle mx-auto">
            نؤمن أن الاستشارة القانونية الجيدة تبدأ بالصدق والوضوح، لا بالوعود الكبيرة.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className={`card border border-transparent hover:border-gold reveal reveal-delay-${i + 1}`}
            >
              <div className="w-14 h-14 rounded-card bg-navy/5 flex items-center justify-center text-navy mb-4 group-hover:bg-gold/10 transition-colors">
                {f.icon}
              </div>
              <h3 className="text-base font-bold text-navy mb-2">{f.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
