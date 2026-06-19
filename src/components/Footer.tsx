"use client";

import React from "react";
import Image from "next/image";
import { Mail, Phone, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full mt-24">
      {/* Pre-Footer / Contact Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 flex flex-col items-center border-t border-[#2D1A13]/5">
        <span className="font-caveat text-xl text-[#8B5A43] mb-2 block text-center">
          We always aim to reply within 24 hours
        </span>
        <h3 className="text-xs font-bold tracking-[0.25em] text-[#2D1A13] uppercase mb-10 text-center">
          Speak with one of our experts
        </h3>
        
        {/* Contact Columns */}
        <div className="grid grid-cols-3 gap-8 md:gap-16 max-w-2xl w-full">
          {/* Whatsapp */}
          <div className="flex flex-col items-center group">
            <a
              href="https://wa.me/8801718433104"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="w-14 h-14 rounded-full border border-[#2D1A13]/10 flex items-center justify-center text-[#2D1A13] hover:bg-[#2D1A13] hover:text-[#FDF9F5] transition-all duration-300 hover:scale-110 active:scale-95 shadow-soft"
            >
              <MessageCircle className="w-6 h-6" />
            </a>
            <span className="text-xs font-semibold tracking-wider text-[#2D1A13]/70 uppercase mt-3 text-center transition-colors group-hover:text-[#2D1A13]">
              Whatsapp
            </span>
          </div>

          {/* Enquiry */}
          <div className="flex flex-col items-center group">
            <a
              href="mailto:hello@sohagcoffee.com"
              aria-label="Send Email"
              className="w-14 h-14 rounded-full border border-[#2D1A13]/10 flex items-center justify-center text-[#2D1A13] hover:bg-[#2D1A13] hover:text-[#FDF9F5] transition-all duration-300 hover:scale-110 active:scale-95 shadow-soft"
            >
              <Mail className="w-6 h-6" />
            </a>
            <span className="text-xs font-semibold tracking-wider text-[#2D1A13]/70 uppercase mt-3 text-center transition-colors group-hover:text-[#2D1A13]">
              Send us an enquiry
            </span>
          </div>

          {/* Number */}
          <div className="flex flex-col items-center group">
            <a
              href="tel:+8801718433104"
              aria-label="Call Us"
              className="w-14 h-14 rounded-full border border-[#2D1A13]/10 flex items-center justify-center text-[#2D1A13] hover:bg-[#2D1A13] hover:text-[#FDF9F5] transition-all duration-300 hover:scale-110 active:scale-95 shadow-soft"
            >
              <Phone className="w-6 h-6" />
            </a>
            <span className="text-xs font-semibold tracking-wider text-[#2D1A13]/70 uppercase mt-3 text-center transition-colors group-hover:text-[#2D1A13]">
              Number
            </span>
          </div>
        </div>

        {/* Address and details block */}
        <div className="mt-16 flex flex-col md:flex-row justify-center items-center md:items-start gap-8 md:gap-16 text-center md:text-left text-[#2D1A13]/80 bg-[#FAF6F0] p-8 rounded-3xl border border-[#2D1A13]/5 shadow-soft w-full max-w-4xl">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-xs font-bold tracking-widest text-[#8B5A43] uppercase mb-2">Location</span>
            <span className="font-outfit text-sm font-semibold max-w-[280px] leading-relaxed text-center md:text-left">
              D.I.T Plot chattor, Gandaria, Dhaka, Bangladesh, 1204
            </span>
          </div>
          <div className="hidden md:block w-px h-16 bg-[#2D1A13]/10 self-center" />
          <div className="flex flex-col items-center md:items-start">
            <span className="text-xs font-bold tracking-widest text-[#8B5A43] uppercase mb-2">Contact Info</span>
            <a href="tel:+8801718433104" className="font-outfit text-sm font-bold text-[#2D1A13] hover:text-[#8B5A43] transition-colors">
              01718-433104
            </a>
          </div>
          <div className="hidden md:block w-px h-16 bg-[#2D1A13]/10 self-center" />
          <div className="flex flex-col items-center md:items-start">
            <span className="text-xs font-bold tracking-widest text-[#8B5A43] uppercase mb-2">Price Range</span>
            <div className="flex items-center gap-1.5">
              <span className="font-chewy text-base bg-[#2D1A13] px-2.5 py-0.5 rounded-lg text-white shadow-soft">£</span>
              <span className="text-xs text-[#2D1A13]/60 font-semibold">(Inexpensive)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Massive Logo Footer Block */}
      <div className="bg-[#2D1A13] text-[#FDF9F5] rounded-t-[3rem] px-6 md:px-12 pt-20 pb-8 flex flex-col items-center">
        <div className="w-full max-w-7xl flex flex-col items-center">
          {/* Brand Logo in Footer */}
          <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-white/10 shadow-soft mb-6 bg-white">
            <Image 
              src="/brand_logo_v2.png" 
              alt="Sohag Coffee House Footer Logo" 
              fill
              className="object-cover"
            />
          </div>

          {/* Huge Brand Typography */}
          <div className="w-full text-center overflow-hidden mb-12 select-none">
            <h2 className="font-chewy text-[15vw] leading-none tracking-wide text-[#FDF9F5] transform hover:scale-[1.01] transition-transform duration-700 cursor-default">
              Sohag Coffee House
            </h2>
          </div>

          {/* Bottom Bar */}
          <div className="w-full border-t border-[#FDF9F5]/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs md:text-sm text-[#FDF9F5]/60 font-medium">
            <p>
              © {new Date().getFullYear()} Sohag Coffee House. All rights reserved.
            </p>
            <p className="flex items-center gap-1.5">
              <span>Crafted with love in Gandaria, Bangladesh</span>
              <span className="text-red-400 animate-pulse">❤️</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
