"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function EventsSection() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="mb-16 text-center lg:text-left">
        <span className="font-caveat text-3xl text-[#8B5A43] leading-none block transform rotate-[-2deg] mb-1">
          Beyond the Cup
        </span>
        <h2 className="font-chewy text-5xl md:text-6xl text-[#2D1A13] tracking-wide leading-tight">
          Host It at Sohag's
        </h2>
        <p className="text-[#2D1A13]/70 mt-3 max-w-md mx-auto lg:mx-0">
          From intimate gatherings to corporate catering, we bring the warmth and taste of Sohag's to your special moments.
        </p>
      </div>

      {/* Asymmetrical Masonry Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Private Events (Spans 2 columns on large screens) */}
        <motion.div 
          whileHover={{ y: -6 }}
          transition={{ duration: 0.3 }}
          className="lg:col-span-2 bg-[#FAF6F0] rounded-3xl p-8 border border-[#2D1A13]/5 shadow-soft flex flex-col justify-between overflow-hidden group"
        >
          <div className="mb-8">
            <h3 className="font-chewy text-3xl md:text-4xl text-[#2D1A13] mb-4">
              Private Events
            </h3>
            <p className="text-[#2D1A13]/75 max-w-xl leading-relaxed">
              Reserve our cozy Gandaria storefront for your next private gathering, birthday party, or intimate celebration. Our team handles everything from custom brewing stations to decor setup.
            </p>
          </div>
          
          <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden border border-[#2D1A13]/5">
            <Image 
              src="/private_events.png" 
              alt="Private Event at Sohag's"
              fill
              className="object-cover group-hover:scale-102 transition-transform duration-700"
            />
          </div>
        </motion.div>

        {/* Right Column: Stacked Cards (Spans 1 column on large screens) */}
        <div className="flex flex-col gap-8">
          
          {/* Top Card: Catering */}
          <motion.div 
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="bg-[#FAF6F0] rounded-3xl p-8 border border-[#2D1A13]/5 shadow-soft flex flex-col justify-between flex-1 group"
          >
            <div className="mb-6">
              <h3 className="font-chewy text-2.5xl text-[#2D1A13] mb-4">
                Catering
              </h3>
              <p className="text-[#2D1A13]/75 text-sm leading-relaxed">
                Treat your office, photoshoot, or workshop to fresh batch brews and fresh-from-the-oven sweet & savory pastries. Delivered warm.
              </p>
            </div>

            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#2D1A13]/5">
              <Image 
                src="/catering.png" 
                alt="Catering Setup"
                fill
                className="object-cover group-hover:scale-102 transition-transform duration-700"
              />
            </div>
          </motion.div>

          {/* Bottom Card: Custom Menus */}
          <motion.div 
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="bg-[#8B5A43] text-[#FDF9F5] rounded-3xl p-8 shadow-soft flex flex-col justify-between flex-1 group"
          >
            <div>
              <h3 className="font-chewy text-2.5xl mb-4">
                Custom Menus
              </h3>
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                Work directly with our baristas and bakers to curate a custom beverage and pastry menu that perfectly matches your event theme.
              </p>
            </div>
            
            <button 
              onClick={() => window.location.href = "tel:+8801718433104"}
              className="flex items-center gap-2 bg-[#2D1A13] hover:bg-white hover:text-[#2D1A13] text-white px-6 py-3.5 rounded-full font-semibold text-sm transition-all duration-300 w-fit group-hover:translate-x-1"
            >
              Get in touch <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
