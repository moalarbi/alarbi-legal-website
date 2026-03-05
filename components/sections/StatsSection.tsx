"use client";
import { useCounter } from "@/lib/useCounter";

const stats = [
  { value: 10, suffix: "+", label: "سنوات خبرة", desc: "في مجال المحاماة والاستشارات" },
  { value: 500, suffix: "+", label: "استشارة", desc: "قُدمت بكل سرية ومهنية" },
  { value: 200, suffix: "+", label: "عقد", desc: "صُيغ وراجع بدقة قانونية" },
  { value: 95, suffix: "%", label: "رضا العملاء", desc: "وفق استطلاعات داخلية" },
];

function StatItem({ value, suffix, label, desc }: typeof stats[0]) {
  const ref = useCounter(value);
  return (
    <div className="text-center">
      <div className="text-5xl md:text-6xl font-bold text-gold mb-2">
        <span ref={ref}>0</span>
        <span>{suffix}</span>
      </div>
      <div className="text-xl font-bold text-white mb-1">{label}</div>
      <div className="text-sm text-gray-400">{desc}</div>
    </div>
  );
}

export function StatsSection() {
  return (
    <section className="section-padding bg-navy">
      <div className="container-main">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {stats.map((stat, i) => (
            <StatItem key={i} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
