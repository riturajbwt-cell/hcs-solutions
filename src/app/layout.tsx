import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { BackToTop } from "@/components/back-to-top";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const description =
  "HCS Solutions supplies, installs and supports biometric attendance, access control and entrance automation systems in Hyderabad.";

export const metadata: Metadata = {
  metadataBase: new URL("https://hcssolutions.in"),
  title: "HCS Solutions | Access Control & Entrance Automation in Hyderabad",
  description,
  icons: { icon: { url: "/fevicon.png", type: "image/png" } },
  openGraph: {
    type: "website",
    siteName: "HCS Solutions",
    url: "/",
    title: "HCS Solutions | Access Control & Entrance Automation",
    description,
    images: [
      {
        url: "/images/hero-pedestrian-access.webp",
        width: 1935,
        height: 813,
        alt: "Glass speed gates in a contemporary office atrium",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${geist.variable} antialiased has-[#mobile-navigation:modal]:overflow-hidden motion-safe:scroll-smooth`}>
      <body className="min-h-screen bg-white font-sans text-ink [--site-header-height:4.25rem] selection:bg-mint selection:text-night lg:[--site-header-height:4.75rem]">
        <span id="top" tabIndex={-1} className="absolute top-0 size-px focus:outline-none" />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-mint focus:px-5 focus:py-3 focus:text-night"
        >
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <BackToTop />
      </body>
    </html>
  );
}
