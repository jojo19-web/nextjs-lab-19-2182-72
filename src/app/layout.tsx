import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import Header from "./components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Next.js Lab Application",
  description: "A mini application demonstrating component patterns with the App Router",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const year = new Date().getFullYear();
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-b from-purple-900 via-black to-black text-white`}
      >
        <CartProvider>
          <Header />

          <main className="min-h-screen bg-gradient-to-b from-purple-900 via-purple-950 to-black">
            {children}
          </main>

          <footer className="bg-gradient-to-r from-purple-900 to-black border-t-4 border-yellow-400 text-center p-4 font-bold uppercase tracking-wide">
            ⭐ &copy; {year} JOJO'S NEXT.JS LAB - All rights reserved ⭐
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
