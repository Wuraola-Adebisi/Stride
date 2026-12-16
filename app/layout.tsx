import type { Metadata } from "next";
import "./globals.css";
import { GeistSans } from "geist/font/sans";
import { CookieNotice } from "@/components/cookie-notice";

const siteUrl = "https://usestridelab.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Stride: prepare for what moves you",
    template: "%s | Stride",
  },
  description:
    "Plan for a race, a fight, a stronger body or a better season. Stride turns your starting point into a weekly training structure, then helps you log the work.",
  applicationName: "Stride",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
  category: "health and fitness",
  alternates: { languages: { "en": "/" } },
  openGraph: {
    title: "Stride: prepare for what moves you",
    description:
      "Prepare for a fitness goal with structured starting points, practical guidance and a place to track your progress.",
    type: "website",
    siteName: "Stride",
    locale: "en_US",
    url: siteUrl,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Stride: prepare for what moves you" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stride: prepare for what moves you",
    description: "Fitness preparation tools for your next physical goal.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Stride Lab",
      alternateName: "Stride",
      email: "contact@usestridelab.com",
      url: siteUrl,
      logo: `${siteUrl}/icon.svg`,
      description: "Training guidance, nutrition information and progress tracking for your next fitness goal.",
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Stride",
      url: siteUrl,
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#software`,
      name: "Stride",
      url: siteUrl,
      applicationCategory: "HealthApplication",
      operatingSystem: "Web",
      description: "Plan your training, explore nutrition information and track progress towards your next fitness goal.",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        {children}
        <CookieNotice />
      </body>
    </html>
  );
}
