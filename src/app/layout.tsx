import type { Metadata, Viewport } from "next";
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
  title: {
    default: "HukamExpress — Pakistan’s On-Demand Delivery Service",
    template: "%s | HukamExpress",
  },
  description:
    "Order anything and get it delivered fast across Pakistan. No app needed — food, groceries, medicine, emergency supplies, parcels, and more.",

  keywords: [
    "HukamExpress",
    "Delivery Pakistan",
    "Food delivery",
    "Grocery delivery",
    "Medicine delivery",
    "On-demand delivery",

    "Food & Beverages",
    "Medicine & Healthcare",
    "Groceries & Daily Needs",
    "Lifestyle & Convenience",
    "Gifts & Special Items",
    "Electronics & Gadgets",
    "Clothing & Personal Items",
    "Salon & Beauty",
    "Bakery & Sweets",
    "Household & Cleaning",
    "Hardware & Tools",
    "Baby Products",
    "Stationery & Office Supplies",
  ],

  metadataBase: new URL("https://hukamexpress.com"),
  alternates: {
    canonical: "https://hukamexpress.com",
  },

  // ---------- FIXED OG IMAGE (should NOT be favicon) ----------
  openGraph: {
    title: "HukamExpress — Order Anything. Get It Fast.",
    description:
      "Pakistan’s most convenient on-demand delivery service. Fast delivery for food, groceries, electronics, medicine, and more.",
    url: "https://hukamexpress.com",
    siteName: "HukamExpress",
    images: [
      {
        url: "/og-image.jpg", // <-- MUST BE 1200×630
        width: 1200,
        height: 630,
        alt: "HukamExpress Delivery Service",
      },
    ],
    locale: "en_PK",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "HukamExpress — Your On-Demand Delivery Solution",
    description:
      "Order anything across Pakistan with fast delivery. No app required.",
    images: ["/og-image.jpg"],
    creator: "@hukamexpress",
  },

  // ---------- FIXED FAVICON HANDLING ----------
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  robots: {
    index: true,
    follow: true,
  },
};

// ------------------ FIX FOR NEXT.JS 16 ------------------
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#ffffff",
};
// --------------------------------------------------------

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Preload Font */}
        <link
          rel="preload"
          href="/fonts/Geist.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />

        {/* Explicit Favicon Tags (Fixes browser issue) */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
      </head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
