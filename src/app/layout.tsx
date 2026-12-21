import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CategoryBar } from "@/components/layout/CategoryBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { TopStrip } from "@/components/layout/TopStrip";
import { AppProviders } from "@/components/providers/AppProviders";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Nukkad — Everything you need, from your nukkad.",
    template: "%s | Nukkad",
  },
  description:
    "Shop genuine mobiles, fashion, home & kitchen, beauty, grocery and everyday essentials at honest prices with fast delivery across 19,000+ Indian pincodes.",
  applicationName: "Nukkad",
  keywords: [
    "Nukkad",
    "online shopping India",
    "mobiles",
    "fashion",
    "home and kitchen",
    "beauty",
    "grocery",
  ],
  openGraph: {
    title: "Nukkad — Everything you need, from your nukkad.",
    description:
      "Genuine products, honest prices and easy returns across India. Free delivery above ₹499.",
    type: "website",
    locale: "en_IN",
    siteName: "Nukkad",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1B4D",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${inter.variable}`}>
      <body>
        <AppProviders>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <TopStrip />
          <Header />
          <CategoryBar />
          <main id="main-content" className="min-h-[60vh]">
            {children}
          </main>
          <Footer />
          <MobileBottomNav />
        </AppProviders>
      </body>
    </html>
  );
}
