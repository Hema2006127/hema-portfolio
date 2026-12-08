import Navbar from "@/components/Navbar";
import Background from "@/components/Background";

import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Ibrahim Mohamed | Software Developer: Flutter, Python & Web",
  description:
    "Portfolio of Ibrahim Mohamed, a software developer building Flutter mobile apps, Python desktop & AI tools and full-stack web platforms. DEPI-certified Cross-Platform Mobile App Developer.",
  keywords: ["Ibrahim Mohamed", "Flutter Developer", "Python Developer", "Software Developer", "Portfolio", "Egypt"],
  openGraph: {
    title: "Ibrahim Mohamed | Software Developer",
    description: "Flutter mobile apps, Python desktop & AI tools, and full-stack web platforms.",
    images: ["/projects/route-compare.jpg"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
     <body className="bg-[#0F172A] text-slate-200 relative">

  <Background />
  <Navbar />
  {children}

</body>


    </html>
  );
}
