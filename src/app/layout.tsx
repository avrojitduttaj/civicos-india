import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { TranslationProvider } from "@/hooks/useTranslation";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CivicOS India | Go from Confused Citizen to Ready Voter",
  description: "India's intelligent civic platform for eligibility, polling booths, candidate clarity, reminders, and multilingual voter readiness.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <TranslationProvider>
          {children}
        </TranslationProvider>
      </body>
    </html>
  );
}
