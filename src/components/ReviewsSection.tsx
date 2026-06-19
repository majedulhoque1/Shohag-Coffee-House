"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, CheckCircle } from "lucide-react";

interface Review {
  id: number;
  name: string;
  avatarColor: string;
  initials: string;
  rating: number;
  date: string;
  text: string;
}

const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Sakib Ahmed",
    avatarColor: "bg-[#8B5A43]",
    initials: "SA",
    rating: 5,
    date: "1 week ago",
    text: "Sohag Coffee House is our absolute go-to spot in Gandaria! The Special Cold Chocolate Milkshake is legendary, and the vibe is perfect for hanging out with friends. 10/10!",
  },
  {
    id: 2,
    name: "Nusrat Jahan",
    avatarColor: "bg-[#A67B5B]",
    initials: "NJ",
    rating: 5,
    date: "2 weeks ago",
    text: "The environment is so cozy, clean, and neat. Their Cold Coffee is absolute perfection on a warm day. Strongly recommended to anyone visiting Gandaria!",
  },
  {
    id: 3,
    name: "Imran Khan",
    avatarColor: "bg-[#2D1A13]",
    initials: "IK",
    rating: 5,
    date: "3 weeks ago",
    text: "Excellent service and very friendly baristas. The quality of coffee and milkshakes is unmatched. So glad to have such a premium coffee house in our neighborhood.",
  },
  {
    id: 4,
    name: "Fahim Rahman",
    avatarColor: "bg-[#C4A484]",
    initials: "FR",
    rating: 5,
    date: "1 month ago",
    text: "Their chocolate milkshakes and pastries are always fresh and delicious. It's a wonderful place to create memories, share smiles, and enjoy life one cup at a time.",
  },
];

export default function ReviewsSection() {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#FAF6F0] border-y border-[#2D1A13]/5 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 gap-4">
          <span className="font-caveat text-3xl text-[#8B5A43] leading-none block transform rotate-[-2deg]">
            What our customers say
          </span>
          <h2 className="font-chewy text-5xl md:text-6xl text-[#2D1A13] tracking-wide">
            Loved on Facebook
          </h2>
          <div className="flex items-center gap-1.5 mt-2 bg-white px-4 py-2 rounded-full border border-[#2D1A13]/5 shadow-soft">
            <span className="font-outfit text-sm font-bold text-[#2D1A13]">4.9 out of 5 stars</span>
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-xs text-[#2D1A13]/50 font-medium">based on Facebook recommendations</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl p-6 border border-[#2D1A13]/5 shadow-soft flex flex-col justify-between hover:shadow-card-hover transition-all duration-300"
            >
              <div>
                {/* Star Rating & Facebook Badge */}
                <div className="flex justify-between items-center mb-4">
                  <div className="flex text-amber-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-[#0866FF]">
                    <CheckCircle className="w-3.5 h-3.5 fill-current text-[#0866FF] bg-white rounded-full" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Recommended</span>
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-[#2D1A13]/85 text-sm leading-relaxed mb-6 font-medium">
                  "{review.text}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#2D1A13]/5">
                <div className={`w-10 h-10 rounded-full ${review.avatarColor} text-white flex items-center justify-center font-chewy text-sm shadow-soft`}>
                  {review.initials}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-chewy text-sm text-[#2D1A13] tracking-wide truncate">
                    {review.name}
                  </span>
                  <span className="font-outfit text-[11px] text-[#2D1A13]/50 font-bold">
                    {review.date}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
