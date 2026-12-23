import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Interview Champs | Crack Your Dream Job with Confidence",
  description:
    "Interview Champs helps students and professionals prepare for job interviews through mock interviews, technical prep, HR training, resume guidance, and placement support. Sankalp Humara - Har Bhartiya Ko Naukri.",
  keywords: [
    "interview preparation",
    "mock interview",
    "placement training",
    "campus placement",
    "Interview Champs",
  ],
  openGraph: {
    title: "Interview Champs",
    description: "Sankalp Humara - Har Bhartiya Ko Naukri",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} scroll-smooth`}>
      <body className="min-h-screen antialiased text-brand-navy">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
