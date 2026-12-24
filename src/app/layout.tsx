import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SITE_CONFIG } from "@/lib/config";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: `${SITE_CONFIG.name} | Structured Interview Preparation & Career Guidance`,
  description: `${SITE_CONFIG.description} ${SITE_CONFIG.slogan}.`,
  keywords: [
    "interview preparation",
    "mock interview",
    "placement training",
    "campus placement",
    "Interview Champs",
  ],
  openGraph: {
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.slogan,
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} scroll-smooth`}>
      <body className="min-h-screen antialiased text-brand-navy bg-white">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
