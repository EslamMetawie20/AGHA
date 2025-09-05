import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { ClientProviders } from "@/components/providers/ClientProviders";
import { ClientLayout } from "@/components/layout/ClientLayout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSansArabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
});

export const metadata: Metadata = {
  title: "AGHA - Transform Your Fitness Journey",
  description: "Expert coaching, personalized plans, and community support for your fitness and nutrition goals.",
  keywords: ["fitness", "nutrition", "coaching", "training", "health", "wellness"],
  authors: [{ name: "Mahmoud Agha" }, { name: "Eslam Metawie" }],
  openGraph: {
    title: "AGHA - Transform Your Fitness Journey",
    description: "Expert coaching, personalized plans, and community support for your fitness and nutrition goals.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["ar_SA", "de_DE"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${notoSansArabic.variable} antialiased min-h-screen flex flex-col`}
      >
        <ClientProviders>
          <ClientLayout>
            {children}
          </ClientLayout>
        </ClientProviders>
      </body>
    </html>
  );
}
