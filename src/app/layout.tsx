import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import "./globals.css";

const title = "MARS Reka | Website, Aplikasi Web, dan Sistem Informasi";
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION ?? "EYNn_eOPX0mmNaCYj8XHJMIGH3kJtgDupC6_LV5HXzQ";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: "MARS Reka",
  title: {
    default: title,
    template: "%s | MARS Reka",
  },
  description: siteConfig.description,
  keywords: [
    "MARS Reka",
    "Mars Reka",
    "software house Indonesia",
    "pengembangan website",
    "aplikasi web",
    "sistem informasi",
    "UI/UX",
    "produk digital",
  ],
  authors: [{ name: "MARS Reka", url: siteConfig.url }],
  creator: "MARS Reka",
  publisher: "MARS Reka",
  category: "technology",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: "/icon.svg",
  },
  alternates: { canonical: "/" },
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
  openGraph: {
    title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: "MARS Reka",
    locale: "id_ID",
    type: "website",
    images: [{ url: "/images/hero.jpg", width: 1600, height: 900, alt: "MARS Reka - website, aplikasi web, dan sistem informasi" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
    images: ["/images/hero.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "Organization"],
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        alternateName: "MARS Reka Software House Indonesia",
        url: siteConfig.url,
        image: `${siteConfig.url}/images/hero.jpg`,
        description: siteConfig.description,
        telephone: "+6282142179454",
        areaServed: { "@type": "Country", name: "Indonesia" },
        serviceType: ["Software house", "Pengembangan website", "Aplikasi web", "UI/UX", "Sistem informasi"],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+6282142179454",
          contactType: "sales",
          availableLanguage: ["Indonesian"],
          url: `https://wa.me/${siteConfig.whatsapp}`,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        publisher: { "@id": `${siteConfig.url}/#organization` },
        inLanguage: "id-ID",
      },
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/#webpage`,
        url: siteConfig.url,
        name: title,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": `${siteConfig.url}/#organization` },
        primaryImageOfPage: `${siteConfig.url}/images/hero.jpg`,
        inLanguage: "id-ID",
      },
    ],
  };

  return (
    <html lang="id">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}

