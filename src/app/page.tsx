import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MoodSection from "@/components/MoodSection";
import MenuSection from "@/components/MenuSection";
import ReviewsSection from "@/components/ReviewsSection";
import EventsSection from "@/components/EventsSection";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <MoodSection />
        <MenuSection limit={8} showSeeAll={true} />
        <ReviewsSection />
        <EventsSection />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
