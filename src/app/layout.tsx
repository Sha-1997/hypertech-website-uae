import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hypertech-website-uae.vercel.app"),

  verification: {
    google: "DQVsgH8PqoMDt0giO4HWT4Aya1eo3J364Fr99d7o2Dw",
  },

  
  title: "iPhone 17 Pro Offers in UAE | HyperTech",

  description:
    "Discover the latest iPhone 17 Pro offers in UAE at HyperTech. Explore premium smartphones and contact us for available deals.",

  keywords: [
    "iPhone 17 Pro UAE",
    "iPhone offers Dubai",
    "iPhone offers Sharjah",
    "HyperTech",
    "Smartphones UAE",
  ],
  
  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "iPhone 17 Pro Offers | HyperTech",
    description: "Discover premium smartphone offers at HyperTech.",
    type: "website",
    siteName: "HyperTech",
    locale: "en_AE",
    images: ["/iphone.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
