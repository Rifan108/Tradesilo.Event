"use client";

import React, { useState, useCallback } from "react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { GallerySection } from "@/components/GallerySection";
import { FoodCountersSection } from "@/components/FoodCountersSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { ProcessSection } from "@/components/ProcessSection";
import { LocationsSection } from "@/components/LocationsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { StickyWhatsApp } from "@/components/StickyWhatsApp";

export default function HomePage() {
  const [preselectedServices, setPreselectedServices] = useState<string[]>([]);

  const handleSelectServiceForEnquiry = useCallback((serviceKey: string) => {
    setPreselectedServices([serviceKey]);
  }, []);

  const handleBookFoodCounters = useCallback(() => {
    setPreselectedServices(["Live Food Counters"]);
  }, []);

  const handleBookFullMenu = useCallback(() => {
    setPreselectedServices(["Live Food Counters", "Complete Live Events Menu"]);
  }, []);

  return (
    <SmoothScrollProvider>
      <Preloader />
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection
          onSelectServiceForEnquiry={handleSelectServiceForEnquiry}
        />
        <GallerySection />
        <FoodCountersSection
          onBookFoodCounters={handleBookFoodCounters}
          onBookFullMenu={handleBookFullMenu}
        />
        <WhyChooseSection />
        <ProcessSection />
        <LocationsSection />
        <ContactSection preselectedServices={preselectedServices} />
      </main>

      <Footer />
      <StickyWhatsApp />
    </SmoothScrollProvider>
  );
}
