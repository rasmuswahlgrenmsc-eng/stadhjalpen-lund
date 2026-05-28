import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Chatbot from "@/components/Chatbot";

const bodyFont = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const displayFont = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Städhjälpen i Lund – Din Lokala & Miljövänliga Städfirma",
  description: "Professionell och Svanenmärkt städning i Lund, Dalby och Staffanstorp. Vi erbjuder hemstädning, flyttstädning, kontorsstädning och fönsterputs.",
  icons: {
    icon: "/logo.jpg",
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv" className={`${bodyFont.variable} ${displayFont.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col font-sans bg-cream-base text-charcoal-dark antialiased">
        {children}
        <Chatbot />
      </body>
    </html>
  );
}
