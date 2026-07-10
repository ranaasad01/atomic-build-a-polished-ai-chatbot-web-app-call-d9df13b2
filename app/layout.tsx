import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LocaleProvider from "@/components/LocaleProvider";
import LanguageToggle from "@/components/LanguageToggle";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  formatDetection: { telephone: false, date: false, email: false, address: false },
  title: "Aria — Your Intelligent AI Companion",
  description:
    "Meet Aria, a polished AI chatbot that understands you. Fast, smart, and always available — right in your browser.",
  keywords: ["AI chatbot", "Aria", "intelligent assistant", "browser AI"],
  openGraph: {
    title: "Aria — Your Intelligent AI Companion",
    description:
      "Meet Aria, a polished AI chatbot that understands you. Fast, smart, and always available — right in your browser.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-slate-950 text-slate-100 antialiased font-sans">
        <LocaleProvider>
          <LanguageToggle />
          <Navbar />
          <main className="flex flex-col min-h-screen">{children}</main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}