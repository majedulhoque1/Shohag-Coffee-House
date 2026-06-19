"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingBag, CheckCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const { 
    cart, 
    isOpen, 
    closeCart, 
    updateQuantity, 
    removeFromCart, 
    totalPrice, 
    totalCount,
    clearCart 
  } = useCart();

  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const handleCheckout = () => {
    setCheckoutSuccess(true);
    setTimeout(() => {
      setCheckoutSuccess(false);
      clearCart();
      closeCart();
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-[#2D1A13]/40 backdrop-blur-xs z-50 cursor-pointer"
          />

          {/* Drawer Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-[#FAF6F0] z-50 shadow-2xl border-l border-[#2D1A13]/5 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#2D1A13]/5 flex items-center justify-between bg-[#FDF9F5]">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#8B5A43]" />
                <h3 className="font-chewy text-2xl text-[#2D1A13] tracking-wide">
                  Your Cart
                </h3>
                <span className="bg-[#8B5A43]/10 text-[#8B5A43] text-xs font-bold px-2 py-0.5 rounded-full">
                  {totalCount}
                </span>
              </div>
              <button 
                onClick={closeCart}
                className="w-8 h-8 rounded-full border border-[#2D1A13]/5 flex items-center justify-center text-[#2D1A13]/70 hover:bg-[#2D1A13] hover:text-[#FDF9F5] transition-all duration-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content list */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {checkoutSuccess ? (
                /* Checkout Success View */
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center h-full gap-4 p-6"
                >
                  <motion.div 
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="text-green-500"
                  >
                    <CheckCircle className="w-16 h-16" />
                  </motion.div>
                  <h4 className="font-chewy text-2xl text-[#2D1A13] tracking-wide">
                    Order Confirmed!
                  </h4>
                  <p className="text-sm text-[#2D1A13]/70 max-w-[240px] leading-relaxed">
                    Thank you for ordering from Sohag Coffee House. Your brew is being prepared! ☕
                  </p>
                </motion.div>
              ) : cart.length === 0 ? (
                /* Empty Cart View */
                <div className="flex flex-col items-center justify-center text-center h-full gap-4 text-[#2D1A13]/50">
                  <ShoppingBag className="w-12 h-12 stroke-[1.5]" />
                  <p className="font-medium text-sm">Your cart is empty.</p>
                  <button 
                    onClick={closeCart}
                    className="text-xs font-bold text-[#8B5A43] hover:underline"
                  >
                    Browse our menu
                  </button>
                </div>
              ) : (
                /* Cart Items List */
                cart.map((item) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    key={item.id}
                    className="bg-[#FDF9F5] p-3 rounded-2xl border border-[#2D1A13]/5 flex items-center gap-4 shadow-soft"
                  >
                    {/* Product Photo representation */}
                    <div className="relative w-12 h-12 rounded-xl bg-[#FAF6F0] border border-[#2D1A13]/5 overflow-hidden shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-chewy text-sm text-[#2D1A13] tracking-wide truncate">
                        {item.name}
                      </h4>
                      <p className="text-xs font-bold text-[#8B5A43] mt-0.5">
                        ৳{item.price} each
                      </p>
                    </div>

                    {/* Quantity selectors */}
                    <div className="flex items-center border border-[#2D1A13]/10 rounded-full px-1 py-0.5 bg-[#FAF6F0]">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-5 h-5 rounded-full hover:bg-white text-[#2D1A13]/70 flex items-center justify-center transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold text-[#2D1A13] px-2 min-w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-5 h-5 rounded-full hover:bg-white text-[#2D1A13]/70 flex items-center justify-center transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="w-8 h-8 rounded-full text-red-500 hover:bg-red-50 flex items-center justify-center transition-all"
                      aria-label="Delete item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && !checkoutSuccess && (
              <div className="p-6 bg-[#FDF9F5] border-t border-[#2D1A13]/5 flex flex-col gap-4">
                <div className="flex items-center justify-between font-medium text-[#2D1A13]">
                  <span>Subtotal</span>
                  <span className="font-outfit font-bold text-lg text-[#8B5A43]">
                    ৳{totalPrice}
                  </span>
                </div>
                <p className="text-[11px] text-[#2D1A13]/50 leading-normal">
                  Standard VAT included. Delivery or pickup is coordinated on checkout.
                </p>
                <button
                  onClick={handleCheckout}
                  className="w-full py-3.5 bg-[#2D1A13] hover:bg-[#8B5A43] text-white font-semibold rounded-full transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-soft hover:shadow-card-hover text-center"
                >
                  Confirm Order
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
