import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// 1. Yahan Footer import karein
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Blood Link",
  description: "Save a life today",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className} suppressHydrationWarning>
        
        {/* Navbar Sabse Upar */}
        <Navbar />

        {/* Beech mein Page ka content */}
        {children}

        {/* Footer Sabse Neeche (Ye line add karein) */}
        <Footer /> 

      </body>
    </html>
  );
}