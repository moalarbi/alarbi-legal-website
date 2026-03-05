"use client";
import { useState } from "react";
import Link from "next/link";
import { TEL_URL, WHATSAPP_URL, OFFICE_HOURS, LOCATION } from "@/lib/seo";

const FORMSPREE_URL =
  process.env.NEXT_PUBLIC_FORMSPREE_URL || "https://formspree.io/f/REPLACE_ME";

const contactCards = [
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.553 4.116 1.522 5.847L.057 23.882a.5.5 0 00.613.613l6.035-1.465A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.931a9.862 9.862 0 01-5.148-1.387l-.369-.217-3.814.926.943-3.729-.24-.385A9.906 9.906 0 012.069 12C2.069 6.48 6.48 2.069 12 2.069c5.52 0 9.931 4.411 9.931 9.931 0 5.52-4.411 9.931-9.931 9.931z" />
      </svg>
    ),
    title: "واتساب",
    value: "راسلنا مباشرة",
    href: `${WHATSAPP_URL}?text=${encodeURIComponent("السلام عليكم، أود الاستفسار عن خدماتكم القانونية.")}`,
    color: "text-[#25D366]",
    bg: "bg-[#25D366]/10",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    title: "الهاتف",
    value: "+966537311886",
    href: TEL_URL,
    color: "text-gold",
    bg: "bg-gold/10",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "ساعات العمل",
    value: OFFICE_HOURS,
    href: null,
    color: "text-navy",
    bg: "bg-navy/10",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "الموقع",
    value: "الرياض – حي الشفاء",
    href: null,
    color: "text-navy",
    bg: "bg-navy/10",
  },
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, _subject: `رسالة تواصل من ${form.name}` }),
      });
      if (res.ok) setSent(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {/* Header */}
      <section className="bg-navy pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container-main text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">تواصل معنا</h1>
          <p className="text-gray-400 text-lg">نحن هنا للإجابة على استفساراتك.</p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="section-padding bg-bg-light">
        <div className="container-main">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {contactCards.map((card, i) => (
              <div key={i} className="card text-center hover:border-gold/30 border border-transparent">
                <div className={`w-14 h-14 rounded-full ${card.bg} ${card.color} flex items-center justify-center mx-auto mb-3`}>
                  {card.icon}
                </div>
                <p className="text-sm text-gray-500 mb-1">{card.title}</p>
                {card.href ? (
                  <a href={card.href} className={`font-bold ${card.color} hover:underline text-sm`}>
                    {card.value}
                  </a>
                ) : (
                  <p className="font-bold text-navy text-sm">{card.value}</p>
                )}
              </div>
            ))}
          </div>

          {/* Form + CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-card shadow-card p-6 md:p-8">
              <h2 className="text-xl font-bold text-navy mb-5">أرسل رسالة</h2>
              {sent ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-navy font-bold">تم إرسال رسالتك بنجاح!</p>
                  <p className="text-gray-500 text-sm mt-1">سنتواصل معك قريباً.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="form-label">الاسم</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="اسمك"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <label className="form-label">رقم الجوال</label>
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="05xxxxxxxx"
                      dir="ltr"
                      value={form.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <label className="form-label">رسالتك</label>
                    <textarea
                      className="form-input resize-none"
                      rows={4}
                      placeholder="كيف يمكننا مساعدتك؟"
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      required
                    />
                  </div>
                  <button type="submit" disabled={sending} className="btn-primary w-full py-3">
                    {sending ? "جاري الإرسال..." : "إرسال"}
                  </button>
                </form>
              )}
            </div>

            <div className="flex flex-col gap-5">
              <div className="bg-navy rounded-card p-6 md:p-8 text-white">
                <h3 className="text-xl font-bold mb-3">تريد حجز موعد؟</h3>
                <p className="text-gray-400 mb-5">
                  للاستشارة المباشرة في مكتبنا، يُفضل الحجز عبر نموذج الحجز المخصص.
                </p>
                <Link href="/booking" className="btn-primary w-full justify-center">
                  انتقل إلى صفحة الحجز
                </Link>
              </div>

              <div className="rounded-card overflow-hidden shadow-card h-52">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3626.1!2d46.7219!3d24.6408!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDM4JzI3LjEiTiA0NsKwNDMnMTguOCJF!5e0!3m2!1sar!2ssa!4v1620000000000!5m2!1sar!2ssa"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="موقع المكتب"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
