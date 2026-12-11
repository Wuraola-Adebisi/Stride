import type { Metadata } from "next";
import "./globals.css";
import { CookieNotice } from "@/components/cookie-notice";

export const metadata: Metadata = {
  title: {
    default: "Stride — Prepare for what moves you",
    template: "%s | Stride",
  },
  description:
    "A more considered way to prepare for your next physical goal. Personalised training, nutrition and progress guidance built around you.",
  openGraph: {
    title: "Stride — Prepare for what moves you",
    description:
      "Turn your next fitness goal into a clear, personal plan. Train with direction, build consistency and see your progress.",
    type: "website",
    siteName: "Stride",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stride — Prepare for what moves you",
    description: "A clear, personal plan for the physical goal you're working towards.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}<CookieNotice /></body>
    </html>
  );
}
