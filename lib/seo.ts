export const SITE_NAME = "مكتب العربي للخدمات القانونية";
export const SITE_URL = "https://alarbi-legal.com";
export const PHONE = "+966537311886";
export const WHATSAPP_URL = "https://wa.me/966537311886";
export const TEL_URL = "tel:+966537311886";
export const OFFICE_HOURS = "09:00 ص – 05:00 م";
export const LOCATION = "المملكة العربية السعودية، الرياض، حي الشفاء";

export const defaultOG = {
  title: `${SITE_NAME} | استشارات قانونية في الرياض`,
  description:
    "احجز موعد استشارة قانونية في مكتبنا بالرياض – حي الشفاء. خبرة في التجاري والأحوال الشخصية والعمالي وأكثر.",
  url: SITE_URL,
  image: `${SITE_URL}/assets/og.png`,
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: SITE_NAME,
  alternateName: "Alarbi Legal Services",
  url: SITE_URL,
  telephone: PHONE,
  areaServed: {
    "@type": "City",
    name: "Riyadh",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Riyadh",
    addressRegion: "Riyadh",
    addressCountry: "SA",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  priceRange: "يُحدد عند الاستشارة",
};
