"use client";

import React, { useState } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { OEMSection } from "@/components/sections/OEMSection";
import { QualitySection } from "@/components/sections/QualitySection";
import { GallerySection } from "@/components/sections/GallerySection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { WhatsAppModal } from "@/components/ui/WhatsAppModal";
import { MotionProvider } from "@/components/motion/MotionProvider";

export default function HomePage() {
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);

  const handleOpenWhatsApp = () => {
    setIsWhatsAppModalOpen(true);
  };

  const handleCloseWhatsApp = () => {
    setIsWhatsAppModalOpen(false);
  };

  return (
    <MotionProvider>
      <div className="min-h-screen flex flex-col bg-[#080A07] text-[#F2F0E8] selection:bg-[#C5A34A] selection:text-[#080A07]">
      {/* Sticky Adaptable Header */}
      <SiteHeader onOpenWhatsApp={handleOpenWhatsApp} />

      {/* Main Single Page Document */}
      <main className="flex-1 w-full">
        {/* Hero Section (#home) */}
        <HeroSection onOpenWhatsApp={handleOpenWhatsApp} />

        {/* About Manufacturer Section (#about) */}
        <AboutSection />

        {/* Briquette Shapes & Products (#products) */}
        <ProductsSection onOpenWhatsApp={handleOpenWhatsApp} />

        {/* OEM & Custom Private Label Packaging (#oem) */}
        <OEMSection onOpenWhatsApp={handleOpenWhatsApp} />

        {/* Manufacturing & Laboratory Quality Standards (#quality) */}
        <QualitySection />

        {/* Visual Material Gallery (#gallery) */}
        <GallerySection />

        {/* Closing Contact Action Section (#contact) */}
        <ContactSection onOpenWhatsApp={handleOpenWhatsApp} />
      </main>

      {/* Site Footer */}
      <SiteFooter />

      {/* Accessible Consultation Modal */}
      <WhatsAppModal
        isOpen={isWhatsAppModalOpen}
        onClose={handleCloseWhatsApp}
      />
      </div>
    </MotionProvider>
  );
}
