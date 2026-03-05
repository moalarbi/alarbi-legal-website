import Link from "next/link";
import { PHONE, TEL_URL, WHATSAPP_URL, OFFICE_HOURS, LOCATION } from "@/lib/seo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      {/* Main footer */}
      <div className="container-main py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <p className="text-white font-bold text-xl">مكتب العربي</p>
              <p className="text-gold text-base font-medium">للخدمات القانونية</p>
              <p className="text-gray-400 text-sm mt-1">Alarbi Legal Services</p>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              مكتب قانوني متخصص في الرياض، يقدم استشارات واضحة وخطط قانونية قابلة للتنفيذ بسرية تامة.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-gold font-semibold text-base mb-4">تواصل معنا</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={TEL_URL} className="text-gray-400 hover:text-gold transition-colors flex items-center gap-2">
                  <PhoneIcon /> {PHONE}
                </a>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                  className="text-gray-400 hover:text-gold transition-colors flex items-center gap-2">
                  <WAIcon /> واتساب
                </a>
              </li>
              <li className="text-gray-400 flex items-center gap-2">
                <ClockIcon /> {OFFICE_HOURS}
              </li>
              <li className="text-gray-400 flex items-start gap-2">
                <LocationIcon /> {LOCATION}
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-gold font-semibold text-base mb-4">روابط قانونية</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/privacy", label: "سياسة الخصوصية" },
                { href: "/terms", label: "الشروط والأحكام" },
                { href: "/disclaimer", label: "إخلاء المسؤولية" },
                { href: "/services", label: "الخدمات" },
                { href: "/booking", label: "احجز موعد" },
                { href: "/faq", label: "الأسئلة الشائعة" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}
                    className="text-gray-400 hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-main py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>© {year} مكتب العربي للخدمات القانونية. جميع الحقوق محفوظة.</p>
          <p>الرياض، المملكة العربية السعودية</p>
        </div>
      </div>
    </footer>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}
function WAIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.553 4.116 1.522 5.847L.057 23.882a.5.5 0 00.613.613l6.035-1.465A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.931c-1.877 0-3.636-.505-5.148-1.387l-.369-.217-3.814.926.943-3.729-.24-.385A9.906 9.906 0 012.069 12C2.069 6.48 6.48 2.069 12 2.069c5.52 0 9.931 4.411 9.931 9.931 0 5.52-4.411 9.931-9.931 9.931z" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
function LocationIcon() {
  return (
    <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}
