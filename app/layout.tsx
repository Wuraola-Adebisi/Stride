import type { Metadata } from "next";
import "./globals.css";
import { CookieNotice } from "@/components/cookie-notice";

const siteUrl = "https://usestridelab.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Stride — Prepare for what moves you",
    template: "%s | Stride",
  },
  description:
    "A more considered way to prepare for your next physical goal. Personalised training, nutrition and progress guidance built around you.",
  applicationName: "Stride",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
  category: "health and fitness",
  alternates: { languages: { "en": "/" } },
  openGraph: {
    title: "Stride — Prepare for what moves you",
    description:
      "Turn your next fitness goal into a clear, personal plan. Train with direction, build consistency and see your progress.",
    type: "website",
    siteName: "Stride",
    locale: "en_US",
    url: siteUrl,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Stride — Prepare for what moves you" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stride — Prepare for what moves you",
    description: "A clear, personal plan for the physical goal you're working towards.",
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
      name: "Stride",
      url: siteUrl,
      logo: `${siteUrl}/icon.svg`,
      description: "A fitness preparation platform for personal goals, training structure, nutrition context and progress guidance.",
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
      description: "A fitness preparation platform combining goal assessment, training guidance, nutrition information and progress tracking.",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        {children}
        <CookieNotice />
      </body>
    </html>
  );
}
