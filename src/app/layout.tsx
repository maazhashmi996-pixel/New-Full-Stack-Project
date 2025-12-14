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

// ------------------ SITE META ------------------
export const metadata: Metadata = {
  title: {
    default: "HukamExpress: Your On-Demand Delivery Solution",
    template: "%s | HukamExpress",
  },

  description:
    "Order Anything. Get It Fast. No App Required.HukamExpress is Pakistan's most convenient on-demand delivery service, bringing everything you need straight to your doorstep. No complicated app downloads, no confusing interfaces—just simple, fast ordering through our website and WhatsApp. Whether it's an urgent medical need, a last-minute meal, or everyday groceries, we handle it. One command. One click. One message. Your delivery, our responsibility.",

  keywords: [
    "HukamExpress",
    "Delivery Pakistan",
    "Food delivery",
    "Grocery delivery",
    "Medicine delivery",
    "On-demand delivery",
    "Fast delivery Pakistan",
    "WhatsApp delivery",
  ],

  metadataBase: new URL("https://hukamexpress.com"),

  alternates: {
    canonical: "https://hukamexpress.com",
  },

  // ---------- OG Tags ----------
  openGraph: {
    title: "HukamExpress: Your On-Demand Delivery Solution",
    description:
      "Order Anything. Get It Fast. No App Required.HukamExpress is Pakistan's most convenient on-demand delivery service, bringing everything you need straight to your doorstep. No complicated app downloads, no confusing interfaces—just simple, fast ordering through our website and WhatsApp. Whether it's an urgent medical need, a last-minute meal, or everyday groceries, we handle it. One command. One click. One message. Your delivery, our responsibility.",
    url: "https://hukamexpress.com",
    siteName: "HukamExpress",
    images: [
      {
        url: "/og-image.jpg",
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
    title: "HukamExpress: Your On-Demand Delivery Solution",
    description:
      "Order Anything. Get It Fast. No App Required. Pakistan’s fastest on-demand delivery service.",
    images: ["/og-image.jpg"],
    creator: "@hukamexpress",
  },

  // ---------- ICON FIX (Only favicon.ico Required) ----------
  icons: {
    icon: [
      {
        url: "/favicon.ico",
        sizes: "32x32",
        type: "image/x-icon",
      },
      {
        url: "/favicon.ico",
        sizes: "16x16",
        type: "image/x-icon",
      },
    ],
    shortcut: "/favicon.ico",
    apple: [
      {
        url: "/favicon.ico",
        sizes: "180x180",
        type: "image/x-icon",
      },
    ],
  },


  robots: {
    index: true,
    follow: true,
  },
};

// ------------------ VIEWPORT FIX ------------------
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#ffffff",
};

// ------------------ ROOT LAYOUT ------------------
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
