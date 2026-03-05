"use client";
import { useState } from "react";
import Link from "next/link";
import { services } from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

interface BottomSheetState {
  open: boolean;
  service: typeof services[0] | null;
}

export function ServicesGrid({ preview = false }: { preview?: boolean }) {
  const [sheet, setSheet] = useState<BottomSheetState>({ open: false, service: null });
  const displayServices = preview ? services.slice(0, 8) : services;

  const openSheet = (service: typeof services[0]) => {
    setSheet({ open: true, service });
  };
  const closeSheet = () => setSheet({ open: false, service: null });

  return (
    <>
      <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {displayServices.map((service, i) => (
          <div
            key={service.slug}
            className={`service-card relative group cursor-pointer reveal reveal-delay-${(i % 4) + 1}`}
            tabIndex={0}
            role="button"
            aria-label={service.title_ar}
            aria-describedby={`tooltip-${service.slug}`}
            onClick={() => openSheet(service)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") openSheet(service);
              if (e.key === "Escape") closeSheet();
            }}
          >
            {/* Tooltip - desktop only */}
            <div
              id={`tooltip-${service.slug}`}
              className="tooltip-bubble hidden lg:block"
              role="tooltip"
            >
              <p className="font-bold text-gold mb-1.5">{service.title_ar}</p>
              <p className="text-gray-300 text-xs leading-relaxed">{service.short_description_ar}</p>
            </div>

            {/* Card */}
            <div className="bg-white rounded-card shadow-card border-2 border-transparent hover:border-gold hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 p-6 flex flex-col items-center text-center gap-3">
              <div className="w-16 h-16 rounded-full bg-navy/5 group-hover:bg-gold/10 flex items-center justify-center text-navy group-hover:text-gold transition-all duration-300">
                <ServiceIcon iconKey={service.iconKey} className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-navy text-base">{service.title_ar}</h3>
              <span className="text-xs text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-200 lg:block hidden">
                اعرف أكثر ←
              </span>
              <span className="text-xs text-gold lg:hidden">
                اضغط للتفاصيل
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile / click bottom sheet */}
      {sheet.open && sheet.service && (
        <div className="bottom-sheet-overlay" onClick={closeSheet}>
          <div className="bottom-sheet" onClick={(e) => e.stopPropagation()}>
            {/* Handle */}
            <div className="w-12 h-1.5 rounded-full bg-gray-200 mx-auto mb-6" />

            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-full bg-navy/5 flex items-center justify-center text-navy shrink-0">
                <ServiceIcon iconKey={sheet.service.iconKey} className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-navy">{sheet.service.title_ar}</h3>
            </div>

            <p className="text-gray-600 leading-relaxed mb-4 text-sm">
              {sheet.service.short_description_ar}
            </p>

            <div className="mb-6">
              <p className="text-xs font-semibold text-navy mb-2 uppercase tracking-wide">حالات شائعة:</p>
              <ul className="space-y-1.5">
                {sheet.service.scenarios_ar.slice(0, 3).map((s, i) => (
                  <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                    <span className="text-gold mt-0.5">•</span> {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-3">
              <Link
                href={`/booking?service=${sheet.service.slug}`}
                className="btn-primary flex-1 text-center"
                onClick={closeSheet}
              >
                احجز موعد
              </Link>
              <Link
                href={`/services/${sheet.service.slug}`}
                className="btn-outline flex-1 text-center"
                onClick={closeSheet}
              >
                اعرف أكثر
              </Link>
            </div>

            <button
              onClick={closeSheet}
              className="mt-4 w-full py-2 text-gray-400 text-sm hover:text-gray-600 transition-colors"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}
    </>
  );
}
