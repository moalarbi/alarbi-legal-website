"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { serviceTypeOptions } from "@/data/services";
import { getQueryParam } from "@/lib/parseQuery";
import { TEL_URL, OFFICE_HOURS } from "@/lib/seo";

const FORMSPREE_URL =
  process.env.NEXT_PUBLIC_FORMSPREE_URL || "https://formspree.io/f/REPLACE_ME";

const dayOptions = [
  { value: "sunday", label: "الأحد" },
  { value: "monday", label: "الاثنين" },
  { value: "tuesday", label: "الثلاثاء" },
  { value: "wednesday", label: "الأربعاء" },
  { value: "thursday", label: "الخميس" },
  { value: "any", label: "أي يوم" },
];

const timeRangeOptions = [
  { value: "9-11", label: "9:00 ص – 11:00 ص" },
  { value: "11-1", label: "11:00 ص – 1:00 م" },
  { value: "1-3", label: "1:00 م – 3:00 م" },
  { value: "3-5", label: "3:00 م – 5:00 م" },
];

const initialForm = {
  full_name: "",
  phone: "",
  email: "",
  service_type: "",
  short_case_summary: "",
  preferred_day: "",
  preferred_time_range: "",
  urgency: "normal",
  consent: false,
};

type FormState = typeof initialForm;

export default function BookingPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const preselectedService = getQueryParam("service");
    if (preselectedService) {
      setForm((f) => ({ ...f, service_type: preselectedService }));
    }
  }, []);

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!form.full_name.trim()) newErrors.full_name = "الاسم مطلوب";
    if (!form.phone.trim()) newErrors.phone = "رقم الجوال مطلوب";
    if (!form.service_type) newErrors.service_type = "يرجى اختيار نوع الخدمة";
    if (!form.short_case_summary.trim()) newErrors.short_case_summary = "يرجى كتابة نبذة مختصرة";
    if (!form.preferred_day) newErrors.preferred_day = "يرجى اختيار اليوم المفضل";
    if (!form.preferred_time_range) newErrors.preferred_time_range = "يرجى اختيار الفترة الزمنية";
    if (!form.consent) newErrors.consent = "يجب الموافقة على سياسة الخصوصية";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setForm((f) => ({
      ...f,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
    if (errors[name as keyof FormState]) {
      setErrors((err) => ({ ...err, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...form,
          _subject: `طلب حجز موعد – ${form.full_name}`,
        }),
      });
      if (res.ok) {
        setSuccess(true);
      } else {
        alert("حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى أو التواصل عبر واتساب.");
      }
    } catch {
      alert("تعذر الاتصال. يرجى التواصل عبر واتساب أو الهاتف مباشرة.");
    } finally {
      setSubmitting(false);
    }
  };

  const selectedService = serviceTypeOptions.find((o) => o.value === form.service_type);
  const selectedDay = dayOptions.find((o) => o.value === form.preferred_day);
  const selectedTime = timeRangeOptions.find((o) => o.value === form.preferred_time_range);
  const waMessage = encodeURIComponent(
    `السلام عليكم، أود حجز موعد استشارة في مكتب العربي للخدمات القانونية.\nالاسم: ${form.full_name || "[الاسم]"}\nالخدمة: ${selectedService?.label || "[الخدمة]"}\nالوقت المفضل: ${selectedDay?.label || "[اليوم]"} / ${selectedTime?.label || "[الفترة]"}`
  );

  if (success) {
    return (
      <div className="min-h-screen bg-bg-light flex items-center justify-center p-4 pt-28">
        <div className="max-w-md w-full bg-white rounded-card shadow-card-hover p-8 text-center">
          <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-navy mb-3">تم استلام طلبك!</h2>
          <p className="text-gray-600 mb-8">
            تم استلام طلبك، سيتم تأكيد الموعد خلال وقت العمل.
            <br />
            <span className="text-sm text-gray-400 mt-1 block">الأحد – الخميس، {OFFICE_HOURS}</span>
          </p>
          <div className="space-y-3">
            <a
              href={`https://wa.me/966537311886?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full justify-center"
            >
              تأكيد عبر واتساب
            </a>
            <a href={TEL_URL} className="btn-outline w-full justify-center">
              اتصل للتأكيد الفوري
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-light pb-24 md:pb-10">
      {/* Page header */}
      <div className="bg-navy pt-28 pb-12 md:pt-36">
        <div className="container-main">
          <div className="flex flex-wrap gap-4 mb-4 text-sm">
            <span className="inline-flex items-center gap-1.5 text-gray-400">
              <svg className="w-4 h-4 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              الرياض – حي الشفاء
            </span>
            <span className="inline-flex items-center gap-1.5 text-gray-400">
              <svg className="w-4 h-4 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {OFFICE_HOURS}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            احجز موعد استشارة في مكتبنا
          </h1>
          <p className="text-gray-400 text-lg">الرياض – حي الشفاء</p>
        </div>
      </div>

      <div className="container-main py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-5">
            {/* Info card */}
            <div className="card border border-gold/20">
              <h3 className="font-bold text-navy mb-4">معلومات التواصل</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-card bg-gold/10 flex items-center justify-center text-gold shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">الموقع</p>
                    <p className="text-sm text-navy font-medium">الرياض – حي الشفاء</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-card bg-gold/10 flex items-center justify-center text-gold shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">ساعات العمل</p>
                    <p className="text-sm text-navy font-medium">{OFFICE_HOURS}</p>
                    <p className="text-xs text-gray-400">الأحد – الخميس</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-card bg-gold/10 flex items-center justify-center text-gold shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">الهاتف</p>
                    <a href={TEL_URL} className="text-sm text-gold font-medium hover:underline">
                      +966537311886
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Quick contact */}
            <div className="card bg-navy border-0">
              <p className="text-gray-400 text-sm mb-3">تفضل التواصل المباشر؟</p>
              <div className="space-y-2">
                <a
                  href={`https://wa.me/966537311886?text=${waMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-card bg-[#25D366]/15 text-[#25D366] text-sm font-medium hover:bg-[#25D366]/25 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.553 4.116 1.522 5.847L.057 23.882a.5.5 0 00.613.613l6.035-1.465A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.931a9.862 9.862 0 01-5.148-1.387l-.369-.217-3.814.926.943-3.729-.24-.385A9.906 9.906 0 012.069 12C2.069 6.48 6.48 2.069 12 2.069c5.52 0 9.931 4.411 9.931 9.931 0 5.52-4.411 9.931-9.931 9.931z" />
                  </svg>
                  تواصل عبر واتساب
                </a>
                <a
                  href={TEL_URL}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-card bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  اتصل مباشرة
                </a>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="rounded-card overflow-hidden shadow-card h-52">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3626.1!2d46.7219!3d24.6408!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDM4JzI3LjEiTiA0NsKwNDMnMTguOCJF!5e0!3m2!1sar!2ssa!4v1620000000000!5m2!1sar!2ssa"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="موقع المكتب – حي الشفاء، الرياض"
              />
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-card shadow-card p-6 md:p-8">
              <h2 className="text-xl font-bold text-navy mb-6">تفاصيل طلب الحجز</h2>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Name + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="form-label" htmlFor="full_name">
                      الاسم الكامل <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="full_name"
                      name="full_name"
                      type="text"
                      value={form.full_name}
                      onChange={handleChange}
                      placeholder="اسمك الكامل"
                      className={`form-input ${errors.full_name ? "border-red-400 focus:ring-red-200" : ""}`}
                    />
                    {errors.full_name && <p className="text-red-500 text-xs mt-1">{errors.full_name}</p>}
                  </div>
                  <div>
                    <label className="form-label" htmlFor="phone">
                      رقم الجوال <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="05xxxxxxxx"
                      dir="ltr"
                      className={`form-input text-right ${errors.phone ? "border-red-400 focus:ring-red-200" : ""}`}
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="form-label" htmlFor="email">
                    البريد الإلكتروني <span className="text-gray-400 font-normal">(اختياري)</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    dir="ltr"
                    className="form-input text-right"
                  />
                </div>

                {/* Service */}
                <div>
                  <label className="form-label" htmlFor="service_type">
                    نوع الخدمة القانونية <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="service_type"
                    name="service_type"
                    value={form.service_type}
                    onChange={handleChange}
                    className={`form-input ${errors.service_type ? "border-red-400 focus:ring-red-200" : ""}`}
                  >
                    <option value="">-- اختر الخدمة --</option>
                    {serviceTypeOptions.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                  {errors.service_type && <p className="text-red-500 text-xs mt-1">{errors.service_type}</p>}
                </div>

                {/* Case summary */}
                <div>
                  <label className="form-label" htmlFor="short_case_summary">
                    نبذة مختصرة عن قضيتك <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="short_case_summary"
                    name="short_case_summary"
                    value={form.short_case_summary}
                    onChange={handleChange}
                    rows={4}
                    placeholder="اكتب وصفاً موجزاً لوضعك القانوني (2-3 جمل كافية)..."
                    className={`form-input resize-none ${errors.short_case_summary ? "border-red-400 focus:ring-red-200" : ""}`}
                  />
                  {errors.short_case_summary && <p className="text-red-500 text-xs mt-1">{errors.short_case_summary}</p>}
                </div>

                {/* Day + Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="form-label" htmlFor="preferred_day">
                      اليوم المفضل <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="preferred_day"
                      name="preferred_day"
                      value={form.preferred_day}
                      onChange={handleChange}
                      className={`form-input ${errors.preferred_day ? "border-red-400 focus:ring-red-200" : ""}`}
                    >
                      <option value="">-- اختر اليوم --</option>
                      {dayOptions.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                    {errors.preferred_day && <p className="text-red-500 text-xs mt-1">{errors.preferred_day}</p>}
                  </div>
                  <div>
                    <label className="form-label" htmlFor="preferred_time_range">
                      الفترة الزمنية <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="preferred_time_range"
                      name="preferred_time_range"
                      value={form.preferred_time_range}
                      onChange={handleChange}
                      className={`form-input ${errors.preferred_time_range ? "border-red-400 focus:ring-red-200" : ""}`}
                    >
                      <option value="">-- اختر الفترة --</option>
                      {timeRangeOptions.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                    {errors.preferred_time_range && <p className="text-red-500 text-xs mt-1">{errors.preferred_time_range}</p>}
                  </div>
                </div>

                {/* Urgency */}
                <div>
                  <label className="form-label">درجة الاستعجال</label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { value: "normal", label: "عادي", desc: "خلال أيام العمل" },
                      { value: "urgent", label: "عاجل", desc: "أحتاج رداً سريعاً" },
                    ].map((opt) => (
                      <label
                        key={opt.value}
                        className={`flex flex-col gap-0.5 p-4 rounded-card border-2 cursor-pointer transition-all ${
                          form.urgency === opt.value
                            ? "border-gold bg-gold/5"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name="urgency"
                          value={opt.value}
                          checked={form.urgency === opt.value}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <span className="font-bold text-navy text-sm">{opt.label}</span>
                        <span className="text-gray-400 text-xs">{opt.desc}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Consent */}
                <div>
                  <label className={`flex items-start gap-3 cursor-pointer group`}>
                    <input
                      type="checkbox"
                      name="consent"
                      checked={form.consent as boolean}
                      onChange={handleChange}
                      className="mt-1 w-4 h-4 rounded accent-gold shrink-0"
                    />
                    <span className="text-sm text-gray-700">
                      أوافق على{" "}
                      <Link href="/privacy" className="text-gold hover:underline">
                        سياسة الخصوصية
                      </Link>{" "}
                      وأتفهم أن المعلومات المقدمة ستُستخدم لأغراض الحجز فقط.
                    </span>
                  </label>
                  {errors.consent && <p className="text-red-500 text-xs mt-1 mr-7">{errors.consent}</p>}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full text-lg py-4 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <span className="flex items-center gap-2 justify-center">
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      جاري الإرسال...
                    </span>
                  ) : (
                    "إرسال طلب الحجز"
                  )}
                </button>

                <p className="text-xs text-gray-400 text-center">
                  سيتم تأكيد موعدك خلال ساعات العمل. الأحد – الخميس، {OFFICE_HOURS}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
