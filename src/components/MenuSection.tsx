"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface MenuItem {
  id: string;
  name: string;
  category: "hot" | "cold";
  price: number;
  emoji: string;
  image: string;
  tag?: string;
}

const MENU_ITEMS: MenuItem[] = [
  // Cold
  { id: 'c1', name: 'Special Cold Chocolate Milkshake', price: 170, category: 'cold', tag: 'Special', emoji: '🍫', image: '/chocolate_shake.png' },
  { id: 'c2', name: 'Cold Chocolate Milkshake', price: 150, category: 'cold', emoji: '🥤', image: '/chocolate_shake.png' },
  { id: 'c3', name: 'Cold Strawberry Milkshake', price: 160, category: 'cold', emoji: '🍓', image: '/strawberry_shake.png' },
  { id: 'c4', name: 'Cold Mango Milkshake', price: 140, category: 'cold', emoji: '🥭', image: '/mango_shake.png' },
  { id: 'c5', name: 'Cold White Chocolate Milkshake', price: 220, category: 'cold', emoji: '🤍', image: '/vanilla_shake.png' },
  { id: 'c6', name: 'Cold Milkshake', price: 90, category: 'cold', emoji: '🥛', image: '/vanilla_shake.png' },
  { id: 'c7', name: 'Cold Coffee', price: 110, category: 'cold', emoji: '☕', image: '/iced_coffee_product.png' },
  { id: 'c8', name: 'Cold Chocolate Coffee', price: 160, category: 'cold', emoji: '🍫', image: '/chocolate_shake.png' },
  { id: 'c9', name: 'Cold Caramel Coffee', price: 280, category: 'cold', tag: 'Popular', emoji: '🍯', image: '/iced_coffee_product.png' },
  { id: 'c10', name: 'Oreo Blended', price: 160, category: 'cold', emoji: '🖤', image: '/iced_coffee_product.png' },
  { id: 'c11', name: 'Kit Kat Milkshake', price: 440, category: 'cold', tag: 'Premium', emoji: '🍫', image: '/chocolate_shake.png' },
  { id: 'c12', name: 'Nutella Milkshake', price: 370, category: 'cold', tag: 'Premium', emoji: '🌰', image: '/chocolate_shake.png' },
  { id: 'c13', name: 'Nut Milkshake Cashew', price: 220, category: 'cold', emoji: '🥜', image: '/vanilla_shake.png' },
  { id: 'c14', name: 'Cold Dark Chocolate Shake', price: 360, category: 'cold', emoji: '🍫', image: '/chocolate_shake.png' },
  // Hot
  { id: 'h1', name: 'Hot Indo Cafe', price: 100, category: 'hot', emoji: '☕', image: '/hot_coffee_product.png' },
  { id: 'h2', name: 'Hot Ali Cafe', price: 110, category: 'hot', emoji: '☕', image: '/hot_coffee_product.png' },
  { id: 'h3', name: 'Hot Tongkat Ali', price: 200, category: 'hot', tag: 'Popular', emoji: '🍵', image: '/hot_tea_product.png' },
  { id: 'h4', name: 'Hot David Sugar Free', price: 100, category: 'hot', emoji: '☕', image: '/hot_coffee_product.png' },
  { id: 'h5', name: 'Hot Chocolate', price: 150, category: 'hot', emoji: '🍫', image: '/hot_chocolate_product.png' },
  { id: 'h6', name: 'Hot Chocolate Coffee', price: 210, category: 'hot', emoji: '☕', image: '/hot_coffee_product.png' },
];

interface MenuSectionProps {
  limit?: number;
  showSeeAll?: boolean;
  showBackButton?: boolean;
}

export default function MenuSection({ limit, showSeeAll, showBackButton }: MenuSectionProps = {}) {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const { addToCart } = useCart();

  const categories = ["All", "Hot Drinks", "Cold Drinks"];

  const filteredItems = activeFilter === "All"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => {
        if (activeFilter === "Hot Drinks") return item.category === "hot";
        if (activeFilter === "Cold Drinks") return item.category === "cold";
        return true;
      });

  const displayedItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  return (
    <section id="menu" className="py-20 px-6 md:px-12 max-w-7xl mx-auto scroll-mt-20">
      {showBackButton && (
        <div className="mb-10 flex justify-start">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#2D1A13]/70 hover:text-[#2D1A13] font-bold text-sm md:text-base transition-colors duration-200 group bg-[#FAF6F0] hover:bg-white px-5 py-2.5 rounded-full border border-[#2D1A13]/5 shadow-soft hover:shadow-card-hover"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
            Back to Home
          </Link>
        </div>
      )}
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16 gap-6">
        <h2 className="font-chewy text-5xl md:text-6xl text-[#2D1A13]">
          Our Menu
        </h2>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2.5">
          {categories.map((cat) => {
            const isActive = activeFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-[#2D1A13] text-[#FDF9F5] shadow-soft"
                    : "bg-[#FAF6F0] text-[#2D1A13]/70 hover:bg-[#FAF6F0]/80 hover:text-[#2D1A13] border border-[#2D1A13]/5"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards Grid */}
      <motion.div 
        layout
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8"
      >
        <AnimatePresence mode="popLayout">
          {displayedItems.map((item) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              whileHover={{ y: -6 }}
              key={item.id}
              className="flex flex-col items-center cursor-pointer select-none group"
            >
              {/* Image Card Container */}
              <div 
                onClick={() => addToCart({
                  id: item.id,
                  name: item.name,
                  price: item.price,
                  emoji: item.emoji,
                  image: item.image
                })}
                className="relative w-full aspect-[4/5] bg-[#FAF6F0] rounded-3xl overflow-hidden shadow-soft border border-[#2D1A13]/5 mb-4 flex items-center justify-center hover:bg-white transition-colors duration-300"
              >
                {/* Real Product Photo */}
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Minimalist White Item Name Pill at the bottom center of the card */}
                <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 w-[90%] sm:w-[85%] bg-white border border-[#2D1A13]/5 px-2 sm:px-3 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl shadow-soft text-left group-hover:shadow-card-hover transition-all duration-300 flex flex-row items-center justify-between gap-1 sm:gap-1.5 z-10">
                  <div className="flex flex-col min-w-0">
                    <span className="font-chewy text-[10px] sm:text-xs md:text-sm text-[#2D1A13] tracking-wide block leading-tight truncate">
                      {item.name}
                    </span>
                    <span className="font-outfit text-[9px] sm:text-xs font-bold text-[#8B5A43] mt-0.5">
                      ৳{item.price}
                    </span>
                  </div>
                  
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart({
                        id: item.id,
                        name: item.name,
                        price: item.price,
                        emoji: item.emoji,
                        image: item.image
                      });
                    }}
                    className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#2D1A13] hover:bg-[#8B5A43] text-white flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 shrink-0"
                    aria-label="Add to cart"
                  >
                    <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* See All Menu Button */}
      {showSeeAll && (
        <div className="flex justify-center mt-12">
          <Link
            href="/menu"
            className="bg-[#2D1A13] hover:bg-[#8B5A43] text-[#FDF9F5] font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-soft hover:shadow-card-hover text-center"
          >
            See All Menu
          </Link>
        </div>
      )}
    </section>
  );
}
