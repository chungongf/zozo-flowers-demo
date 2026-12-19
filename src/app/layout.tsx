import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { DemoBanner } from "@/components/DemoBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { BUSINESS } from "@/lib/site";
import { SITE_URL, withBasePath } from "@/lib/paths";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: BUSINESS.seoTitle,
  description: BUSINESS.metaDescription,
  icons: {
    icon: withBasePath("/favicon.svg"),
  },
  openGraph: {
    title: BUSINESS.seoTitle,
    description: BUSINESS.metaDescription,
    url: SITE_URL,
    siteName: "Zozo Flowers demonstration concept",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ivory pb-24 text-charcoal md:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ivory focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <DemoBanner />
        <Header />
        <div id="main" className="flex-1">
          {children}
        </div>
        <Footer />
        <MobileBottomBar />
      </body>
    </html>
  );
}
