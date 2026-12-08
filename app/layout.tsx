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
  title: "Ibrahim Mohamed | AI Engineer & Software Developer",
  description:
    "Portfolio of Ibrahim Mohamed, an AI Engineer and software developer building computer-vision systems, Python tools, Flutter mobile apps and full-stack web platforms.",
  keywords: ["Ibrahim Mohamed", "AI Engineer", "Computer Vision", "Flutter Developer", "Python Developer", "Software Developer", "Portfolio", "Egypt"],
  openGraph: {
    title: "Ibrahim Mohamed | AI Engineer & Software Developer",
    description: "AI & computer-vision systems, Flutter mobile apps, Python tools and full-stack web platforms.",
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
     <body className="bg-[#0F172A] text-slate-200 relative overflow-x-clip">

  <Background />
  <Navbar />
  {children}

</body>


    </html>
  );
}
