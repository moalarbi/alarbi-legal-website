import Link from "next/link";
import { TEL_URL } from "@/lib/seo";

export function MobileBottomBar() {
  const waMessage = encodeURIComponent(
    "السلام عليكم، أود حجز موعد استشارة في مكتب العربي للخدمات القانونية."
  );

  return (
    <div className="md:hidden fixed bottom-0 right-0 left-0 z-50 bg-white border-t border-gray-200 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
      <div className="grid grid-cols-3 gap-0">
        <Link
          href="/booking"
          className="flex flex-col items-center justify-center py-3 gap-1 bg-gold text-navy font-bold text-xs min-h-[52px] active:scale-95 transition-transform"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          احجز موعد
        </Link>

        <a
          href={`https://wa.me/966537311886?text=${waMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-3 gap-1 bg-[#25D366] text-white font-bold text-xs min-h-[52px] active:scale-95 transition-transform"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.553 4.116 1.522 5.847L.057 23.882a.5.5 0 00.613.613l6.035-1.465A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.931c-1.877 0-3.636-.505-5.148-1.387l-.369-.217-3.814.926.943-3.729-.24-.385A9.906 9.906 0 012.069 12C2.069 6.48 6.48 2.069 12 2.069c5.52 0 9.931 4.411 9.931 9.931 0 5.52-4.411 9.931-9.931 9.931z" />
          </svg>
          واتساب
        </a>

        <a
          href={TEL_URL}
          className="flex flex-col items-center justify-center py-3 gap-1 bg-navy text-white font-bold text-xs min-h-[52px] active:scale-95 transition-transform"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          اتصال
        </a>
      </div>
    </div>
  );
}
