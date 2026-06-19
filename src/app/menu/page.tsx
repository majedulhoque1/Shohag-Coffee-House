import React from "react";
import Navbar from "@/components/Navbar";
import MenuSection from "@/components/MenuSection";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

export default function MenuPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <MenuSection showBackButton={true} />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
