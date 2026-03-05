import Link from "next/link";

const steps = [
  {
    num: "01",
    title: "اختر الخدمة",
    desc: "حدد نوع قضيتك من قائمة خدماتنا القانونية المتخصصة، وأخبرنا بتفاصيل موجزة عن وضعك.",
  },
  {
    num: "02",
    title: "حدّد الوقت المناسب",
    desc: "اختر اليوم والفترة الزمنية التي تناسبك خلال ساعات العمل، من الأحد إلى الخميس.",
  },
  {
    num: "03",
    title: "نؤكد الموعد ونستقبلك في المكتب",
    desc: "يصلك تأكيد بالموعد، ونستقبلك في مكتبنا بحي الشفاء في الرياض في الوقت المحدد.",
  },
];

export function HowBookingWorksSection() {
  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="text-center mb-12 reveal">
          <h2 className="section-title">كيف يعمل الحجز؟</h2>
          <p className="section-subtitle mx-auto">
            ثلاث خطوات بسيطة لتحجز موعدك وتبدأ مسارك القانوني بثقة.
          </p>
        </div>

        <div className="relative">
          {/* Connector line - desktop */}
          <div className="hidden lg:block absolute top-12 right-1/6 left-1/6 h-px bg-gradient-to-l from-gold/20 via-gold/50 to-gold/20" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={i} className={`text-center reveal reveal-delay-${i + 1}`}>
                <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-full bg-navy mb-6 mx-auto">
                  <span className="text-gold font-bold text-3xl">{step.num}</span>
                  <div className="absolute inset-0 rounded-full border-2 border-gold/30" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12 reveal">
          <Link href="/booking" className="btn-primary text-lg px-10 py-4">
            ابدأ الحجز الآن
          </Link>
        </div>
      </div>
    </section>
  );
}
