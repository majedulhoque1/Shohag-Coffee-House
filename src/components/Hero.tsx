"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  
  // Motion values for smooth cursor tracking
  const x1 = useMotionValue(0);
  const y1 = useMotionValue(0);
  const x2 = useMotionValue(0);
  const y2 = useMotionValue(0);
  const x3 = useMotionValue(0);
  const y3 = useMotionValue(0);

  // Springs for buttery smooth interpolation
  const springConfig = { stiffness: 50, damping: 18, mass: 0.6 };
  const translateX1 = useSpring(x1, springConfig);
  const translateY1 = useSpring(y1, springConfig);
  
  const translateX2 = useSpring(x2, springConfig);
  const translateY2 = useSpring(y2, springConfig);
  
  const translateX3 = useSpring(x3, springConfig);
  const translateY3 = useSpring(y3, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      
      const { left, top, width, height } = heroRef.current.getBoundingClientRect();
      // Normalize cursor position: -0.5 to 0.5
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;

      // Set target offsets for different polaroids (varying sensitivity and direction)
      x1.set(x * -90); // Move opposite direction
      y1.set(y * -90);
      
      x2.set(x * -140);
      y2.set(y * -140);
      
      x3.set(x * -60);
      y3.set(y * -60);
    };

    const handleMouseLeave = () => {
      x1.set(0);
      y1.set(0);
      x2.set(0);
      y2.set(0);
      x3.set(0);
      y3.set(0);
    };

    const section = heroRef.current;
    if (section) {
      section.addEventListener("mousemove", handleMouseMove);
      section.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      if (section) {
        section.removeEventListener("mousemove", handleMouseMove);
        section.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [x1, y1, x2, y2, x3, y3]);

  return (
    <section 
      ref={heroRef} 
      className="relative min-h-[90vh] flex flex-col items-center justify-center pt-16 pb-24 px-6 md:px-12 overflow-hidden bg-[#FDF9F5]"
    >
      {/* Background Decorative Blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#8B5A43]/5 rounded-full filter blur-3xl -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#A67B5B]/5 rounded-full filter blur-3xl -z-10" />

      {/* Hero Content */}
      <div className="max-w-4xl w-full text-center flex flex-col items-center z-10">
        {/* Brand Logo Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-[#2D1A13]/10 shadow-soft mb-6 bg-white"
        >
          <Image 
            src="/brand_logo_v2.png" 
            alt="Sohag Coffee House Brand Logo" 
            fill
            className="object-cover"
          />
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="font-chewy text-6xl sm:text-7xl md:text-8xl text-[#2D1A13] tracking-wide mb-6"
        >
          Sohag Coffee House
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-lg md:text-xl text-[#2D1A13]/75 max-w-[500px] leading-relaxed mb-8"
        >
          Sohag Coffee House is not just about coffee, it’s about creating memories, sharing smiles, and enjoying life one cup at a time.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex flex-row gap-4 mb-16"
        >
          <Link 
            href="/menu"
            className="bg-[#2D1A13] hover:bg-[#8B5A43] text-[#FDF9F5] font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-soft hover:shadow-card-hover text-center flex items-center justify-center"
          >
            Order Now
          </Link>
          <Link 
            href="/menu"
            className="border-2 border-[#2D1A13] text-[#2D1A13] hover:bg-[#2D1A13] hover:text-[#FDF9F5] font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 text-center flex items-center justify-center"
          >
            View Menu
          </Link>
        </motion.div>

        {/* Center Visual & Parallax Polaroids */}
        <div className="relative w-full max-w-2xl aspect-[16/9] rounded-3xl overflow-visible shadow-soft border-4 border-[#FAF6F0]">
          {/* Storefront Image (3D stylized cafe render) */}
          <div className="w-full h-full rounded-[1.25rem] overflow-hidden relative">
            <Image 
              src="/cafe_interior_3d.png" 
              alt="Shohag Coffee Cafe interior render" 
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Polaroid 1 (Top Left) - Coffee Cup */}
          <motion.div 
            style={{ x: translateX1, y: translateY1 }}
            whileHover={{ scale: 1.08, rotate: 0, zIndex: 30 }}
            initial={{ rotate: -8 }}
            className="absolute -top-12 -left-4 md:-left-20 w-40 md:w-48 bg-white p-3 pb-6 rounded-xl shadow-soft border border-[#FAF6F0]/80 cursor-pointer transition-shadow duration-300"
          >
            <div className="relative aspect-square w-full bg-zinc-100 rounded-lg overflow-hidden mb-3">
              <Image 
                src="/latte_art.png" 
                alt="Latte Art" 
                fill 
                className="object-cover"
              />
            </div>
            <p className="font-chewy text-sm text-[#2D1A13] text-center">Freshly Brewed</p>
          </motion.div>

          {/* Polaroid 2 (Bottom Right) - Pastries */}
          <motion.div 
            style={{ x: translateX2, y: translateY2 }}
            whileHover={{ scale: 1.08, rotate: 0, zIndex: 30 }}
            initial={{ rotate: 6 }}
            className="absolute -bottom-10 -right-4 md:-right-20 w-40 md:w-48 bg-white p-3 pb-6 rounded-xl shadow-soft border border-[#FAF6F0]/80 cursor-pointer transition-shadow duration-300"
          >
            <div className="relative aspect-square w-full bg-zinc-100 rounded-lg overflow-hidden mb-3">
              <Image 
                src="/pastries.png" 
                alt="Artisanal Pastries" 
                fill 
                className="object-cover"
              />
            </div>
            <p className="font-chewy text-sm text-[#2D1A13] text-center">Daily Pastries</p>
          </motion.div>

          {/* Polaroid 3 (Bottom Left) - Iced Coffee */}
          <motion.div 
            style={{ x: translateX3, y: translateY3 }}
            whileHover={{ scale: 1.08, rotate: 0, zIndex: 30 }}
            initial={{ rotate: -4 }}
            className="absolute -bottom-16 left-6 md:-left-12 w-36 md:w-44 bg-white p-3 pb-6 rounded-xl shadow-soft border border-[#FAF6F0]/80 cursor-pointer transition-shadow duration-300 hidden sm:block"
          >
            <div className="relative aspect-square w-full bg-zinc-100 rounded-lg overflow-hidden mb-3">
              <Image 
                src="/iced_coffee.png" 
                alt="Iced Coffee" 
                fill 
                className="object-cover"
              />
            </div>
            <p className="font-chewy text-sm text-[#2D1A13] text-center">Stay Cool</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
