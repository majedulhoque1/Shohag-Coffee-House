"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { toggleCart, totalCount } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FDF9F5]/80 backdrop-blur-md border-b border-[#2D1A13]/5 transition-all">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-12 py-2">
        {/* Logo (transparent image only) */}
        <Link href="/" className="flex items-center group relative -my-5 z-10">
          <div className="relative w-28 h-28 transition-transform duration-300 group-hover:scale-105">
            <Image 
              src="/brand_logo_v2.png" 
              alt="Sohag Coffee House Logo" 
              fill
              className="object-contain"
              priority
            />
          </div>
        </Link>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {/* Order Now / Menu link */}
          <Link 
            href="/menu"
            className="bg-[#2D1A13] hover:bg-[#8B5A43] text-[#FDF9F5] px-6 py-2.5 rounded-full font-medium text-sm md:text-base transition-all duration-300 hover:scale-105 active:scale-95 shadow-soft hover:shadow-card-hover"
          >
            Order Now
          </Link>
          
          {/* Cart Toggle Button with Badge */}
          <button
            onClick={toggleCart}
            className="relative bg-white border border-[#2D1A13]/10 text-[#2D1A13] w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 shadow-soft hover:bg-[#FAF6F0]"
            aria-label="Open Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#8B5A43] text-[#FDF9F5] rounded-full text-[10px] font-bold flex items-center justify-center shadow-soft animate-scale-in">
                {totalCount}
              </span>
            )}
          </button>
          
          <button 
            className="bg-[#8B5A43] hover:bg-[#2D1A13] text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 shadow-soft"
            aria-label="Toggle Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
