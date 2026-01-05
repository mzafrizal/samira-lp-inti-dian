import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppBubble from "@/components/layout/WhatsAppBubble";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://samira-travel-yogyakarta.com"),
  title: "Samira Travel Yogyakarta - Biro Perjalanan Umroh Terpercaya",
  description:
    "Wujudkan impian umroh Anda bersama Samira Travel Yogyakarta. Biro perjalanan umroh terpercaya dengan pengalaman 10+ tahun, berizin resmi Kemenag RI. Paket umroh dengan fasilitas lengkap.",
  keywords: [
    "umroh",
    "paket umroh",
    "biro umroh",
    "travel umroh",
    "umroh murah",
    "umroh 2024",
    "umroh 2025",
    "perjalanan umroh",
    "umroh berkah",
    "umroh terpercaya",
  ],
  authors: [{ name: "Samira Travel Yogyakarta" }],
  creator: "Samira Travel Yogyakarta",
  publisher: "Samira Travel Yogyakarta",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://samira-travel-yogyakarta.com",
    siteName: "Samira Travel Yogyakarta",
   title: "Samira Travel Yogyakarta - Biro Perjalanan Umroh Terpercaya",
    description:
      "Wujudkan impian umroh Anda bersama Samira Travel Yogyakarta. Paket umroh mulai 25 juta dengan fasilitas lengkap dan bimbingan ustadz berpengalaman.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Samira Travel Yogyakarta - Biro Perjalanan Umroh Terpercaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Samira Travel Yogyakarta - Biro Perjalanan Umroh Terpercaya",
    description:
      "Wujudkan impian umroh Anda bersama Samira Travel Yogyakarta. Paket umroh mulai 25 juta dengan fasilitas lengkap.",
    images: ["/og-image.jpg"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0EA5E9",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${plusJakarta.variable} ${inter.variable} font-sans antialiased`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppBubble />
      </body>
    </html>
  );
}
