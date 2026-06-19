"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function MoodSection() {
  const [isHovered, setIsHovered] = useState(false);

  const items = [
    {
      id: 1,
      image: "/latte_art.png",
      label: "Hot Espresso",
      fanX: -140,
      fanRotate: -15,
      zIndex: 10,
    },
    {
      id: 2,
      image: "/pastries.png",
      label: "Sweet Pastry",
      fanX: -45,
      fanRotate: -5,
      zIndex: 20,
    },
    {
      id: 3,
      image: "/iced_coffee.png",
      label: "Iced Brew",
      fanX: 45,
      fanRotate: 5,
      zIndex: 30,
    },
    {
      id: 4,
      image: "/cafe_interior_3d.png",
      label: "Cozy Space",
      fanX: 140,
      fanRotate: 15,
      zIndex: 40,
    },
  ];

  return (
    <section className="relative py-24 px-6 md:px-12 bg-[#FAF6F0] border-y border-[#2D1A13]/5 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        
        {/* Left Side: Call to Action & Copy */}
        <div className="text-center lg:text-left flex flex-col items-center lg:items-start z-10">
          <span className="font-caveat text-3xl md:text-4xl text-[#8B5A43] leading-none block transform rotate-[-2deg]">
            Move your cursor!
          </span>
          <h2 className="font-chewy text-5xl md:text-6xl text-[#2D1A13] tracking-wide leading-tight mt-3 mb-8 max-w-lg">
            What are you in the mood for?
          </h2>
          
          <div className="flex flex-row items-center gap-4">
            <Link
              href="/menu"
              className="border-2 border-[#2D1A13] text-[#2D1A13] hover:bg-[#2D1A13] hover:text-white bg-transparent font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-soft text-center flex items-center justify-center"
            >
              See the Menu
            </Link>
            <button
              onClick={() => {
                window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
              }}
              className="text-[#2D1A13] hover:text-[#8B5A43] font-semibold px-6 py-3.5 hover:underline transition-colors duration-300"
            >
              Find Us
            </button>
          </div>
        </div>

        {/* Right Side: Interactive Stack of Fanning Cards */}
        <div 
          className="relative w-full h-[320px] flex items-center justify-center cursor-pointer select-none lg:-mr-8"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {items.map((item, index) => {
            // Fan out horizontally and rotate on hover, stack nicely when not hovered
            const xVal = isHovered ? item.fanX : (index - 1.5) * 4;
            const rotVal = isHovered ? item.fanRotate : (index - 1.5) * 3;
            const yVal = isHovered ? -12 : 0;
            const scaleVal = isHovered ? 1.05 : 1 - (3 - index) * 0.02;

            return (
              <motion.div
                key={item.id}
                animate={{
                  x: xVal,
                  rotate: rotVal,
                  y: yVal,
                  scale: scaleVal,
                }}
                transition={{
                  type: "spring",
                  stiffness: 120,
                  damping: 14,
                  mass: 0.8,
                }}
                style={{ zIndex: item.zIndex }}
                className="absolute w-36 sm:w-40 h-48 sm:h-52 bg-white p-2.5 pb-4 rounded-2xl shadow-soft border border-[#FAF6F0] flex flex-col hover:z-50 hover:shadow-card-hover group"
              >
                <div className="relative flex-1 bg-zinc-50 rounded-xl overflow-hidden mb-2">
                  <Image
                    src={item.image}
                    alt={item.label}
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="font-chewy text-xs sm:text-sm text-[#2D1A13] text-center tracking-wide">
                  {item.label}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
