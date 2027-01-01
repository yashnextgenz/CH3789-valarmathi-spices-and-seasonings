import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWidgets } from "@/components/FloatingWidgets";
import { CustomCursor } from "@/components/ui/CustomCursor";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.valarmathispices.com"),
  icons: {
    icon: "/brand/favicon.svg",
  },
  title: {
    default:
      "Valarmathi Spices and Seasonings (VSS) | Bulk Turmeric & Spice Supply India",
    template: "%s | Valarmathi Spices and Seasonings (VSS)",
  },
  description:
    "Valarmathi Spices and Seasonings (VSS) sources polished turmeric directly from farmers and supplies IPM Turmeric Powder, Conventional Turmeric Powder (1.5%–3.5% curcumin), Curcumin Powder, Raw Turmeric, and Organic Turmeric to B2B buyers across India.",
  keywords: [
    "Turmeric Powder Supplier India",
    "IPM Turmeric Powder Supplier",
    "Conventional Turmeric Powder",
    "Bulk Turmeric Powder Supplier",
    "Curcumin Powder Supplier",
    "Polished Turmeric Supplier",
    "Organic Turmeric Supplier",
    "Organic Turmeric Powder Supplier",
    "Turmeric Powder for Manufacturers",
    "Turmeric Wholesale Supplier Tamil Nadu",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.valarmathispices.com",
    siteName: "Valarmathi Spices and Seasonings (VSS)",
    title:
      "Valarmathi Spices and Seasonings (VSS) | The Essence of Turmeric",
    description:
      "From farmer-sourced polished turmeric to buyer-specific powder processing, VSS supplies turmeric products to businesses across India.",
    images: [
      {
        url: "/images/hero-turmeric.jpg",
        width: 1200,
        height: 900,
        alt: "Valarmathi Spices and Seasonings turmeric roots and powder",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${dmSans.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen bg-[#F8F8F4] font-sans text-[#282923] antialiased selection:bg-[#E8935C]/25 selection:text-[#1B3A66]">
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingWidgets />
      </body>
    </html>
  );
}
