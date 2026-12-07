import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.name} | ${siteConfig.tagline}`,
  description: siteConfig.description,
  icons: {
    icon: "/favicon.ico",
  },
  keywords: [
    siteConfig.name,
    "coconut charcoal manufacturer Indonesia",
    "coconut shell shisha charcoal",
    "shisha charcoal cubes",
    siteConfig.location,
  ],
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={siteConfig.language} className={`${manrope.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased bg-[#0A0C09] text-[#F2EEE5]">
        {children}
      </body>
    </html>
  );
}
