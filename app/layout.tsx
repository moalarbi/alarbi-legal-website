import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { localBusinessSchema, defaultOG, SITE_NAME } from "@/lib/seo";

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} | استشارات قانونية في الرياض`,
    template: `%s | ${SITE_NAME}`,
  },
  description: defaultOG.description,
  openGraph: {
    title: defaultOG.title,
    description: defaultOG.description,
    url: defaultOG.url,
    siteName: SITE_NAME,
    images: [{ url: defaultOG.image, width: 1200, height: 630 }],
    locale: "ar_SA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultOG.title,
    description: defaultOG.description,
    images: [defaultOG.image],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: defaultOG.url },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={ibmPlexSansArabic.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <meta name="theme-color" content="#0B1220" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </head>
      <body className="font-arabic bg-white text-[#111827] antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <MobileBottomBar />
      </body>
    </html>
  );
}
