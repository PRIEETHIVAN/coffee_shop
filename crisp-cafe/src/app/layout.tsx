import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Crisp Cafe - Specialty Coffee, Nungambakkam, Chennai",
  description:
    "Third-wave specialty coffee cafe in Nungambakkam. We source single-origin beans from Ethiopia, Coorg, and Colombia - brewed with intention, served with care.",
  keywords: [
    "specialty coffee Chennai",
    "third wave coffee",
    "single origin",
    "Nungambakkam cafe",
    "pour over Chennai",
    "cold brew Chennai",
    "artisan coffee",
  ],
  openGraph: {
    title: "Crisp Cafe",
    description: "Coffee, Sourced Right. Brewed Right.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} antialiased`}>{children}</body>
    </html>
  );
}
