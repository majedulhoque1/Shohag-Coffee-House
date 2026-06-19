import type { Metadata } from "next";
import { Chewy, Caveat, Outfit } from "next/font/google";
import "./globals.css";

const chewy = Chewy({
  weight: "400",
  variable: "--font-chewy",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sohag Coffee House - Artisanal Cafe & Bakery",
  description: "Experience buttery-smooth pastries, expert coffee, and custom menus at Sohag Coffee House in Gandaria, Dhaka, Bangladesh.",
};

import { CartProvider } from "@/context/CartContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${chewy.variable} ${caveat.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#FDF9F5] text-[#2D1A13] font-outfit select-none overflow-x-hidden flex flex-col">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
