import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BrightSmile Dental Studio | Cosmetic Dentistry & Implants in Hyderabad",
  description:
    "BrightSmile Dental Studio in Manikonda, Hyderabad offers world-class cosmetic dentistry, dental implants, veneers, clear aligners & more. Book your free consultation today.",
  keywords: [
    "dental clinic Hyderabad",
    "dental implants Manikonda",
    "cosmetic dentistry Hyderabad",
    "teeth whitening Hyderabad",
    "porcelain veneers Hyderabad",
    "clear aligners Hyderabad",
    "BrightSmile Dental Studio",
  ],
  authors: [{ name: "BrightSmile Dental Studio" }],
  openGraph: {
    title: "BrightSmile Dental Studio | Cosmetic Dentistry & Implants in Hyderabad",
    description:
      "Transform your smile with Hyderabad's leading cosmetic dentistry experts. Dental implants, veneers, aligners & more.",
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
    <html lang="en" className={inter.variable}>
      <body className="antialiased font-sans bg-[#F7F9FC] text-[#1A1A2E]">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
