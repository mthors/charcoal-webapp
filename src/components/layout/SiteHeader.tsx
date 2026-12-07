"use client";

import React, { useState, useEffect } from "react";
import { siteConfig } from "@/config/site";

interface SiteHeaderProps {
  onOpenWhatsApp: () => void;
}

const navItems = [
  { name: "Origin", href: "#about", id: "about" },
  { name: "Product", href: "#products", id: "products" },
  { name: "OEM", href: "#oem", id: "oem" },
  { name: "Quality", href: "#quality", id: "quality" },
  { name: "Gallery", href: "#gallery", id: "gallery" },
  { name: "Contact", href: "#contact", id: "contact" },
];

export const SiteHeader: React.FC<SiteHeaderProps> = ({ onOpenWhatsApp }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 48);

      const sectionIds = ["home", "about", "products", "oem", "quality", "gallery", "contact"];
      const scrollPos = window.scrollY + 220;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    if (mobileMenuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled || mobileMenuOpen
          ? "bg-[#0A0C09]/92 backdrop-blur-md border-b border-[rgba(235,224,198,0.14)] py-3.5"
          : "bg-gradient-to-b from-[#0A0C09]/75 to-transparent py-5"
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
        {/* Brand Identity */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="inline-flex items-center gap-3 min-h-[44px] text-[#F2EEE5] hover:text-[#FFFBF2] transition-colors"
        >
          <span className="text-base sm:text-lg font-semibold tracking-tight">
            {siteConfig.name}
          </span>
        </a>

        {/* Desktop Editorial Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <nav aria-label="Main Navigation" className="flex items-center gap-7">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`text-sm font-medium transition-colors py-2 relative ${
                    isActive
                      ? "text-[#F2EEE5]"
                      : "text-[#B8B0A0] hover:text-[#F2EEE5]"
                  }`}
                >
                  {item.name}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-px bg-[#D6AD4D] transition-opacity duration-200 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onOpenWhatsApp}
            className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase text-[#F2EEE5] border border-[rgba(214,173,77,0.45)] bg-[#0A0C09]/40 hover:border-[#D6AD4D] hover:bg-[#D6AD4D]/12 hover:text-[#E4C472] transition-colors"
          >
            WhatsApp
          </button>
        </div>

        {/* Mobile / Tablet Controls */}
        <div className="flex lg:hidden items-center gap-3">
          <button
            type="button"
            onClick={onOpenWhatsApp}
            className="hidden sm:inline-flex min-h-[44px] items-center justify-center px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase text-[#0A0C09] bg-[#D6AD4D] hover:bg-[#E4C472] transition-colors"
          >
            WhatsApp
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-2 px-3.5 rounded-full border border-[rgba(235,224,198,0.24)] bg-[#111711]/85 text-[#F2EEE5] hover:border-[#D6AD4D] transition-colors"
          >
            <span className="text-xs font-medium tracking-wide">
              {mobileMenuOpen ? "Close" : "Menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[rgba(235,224,198,0.14)] bg-[#0A0C09] px-6 py-6 space-y-1 animate-fade-in"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`flex items-center justify-between min-h-[48px] px-3 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? "text-[#D6AD4D] bg-[#161E15]"
                    : "text-[#F2EEE5] hover:bg-[#111711]"
                }`}
              >
                <span>{item.name}</span>
              </a>
            );
          })}

          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenWhatsApp();
              }}
              className="w-full min-h-[48px] flex items-center justify-center px-6 py-3 rounded-full bg-[#D6AD4D] text-[#0A0C09] font-semibold text-sm hover:bg-[#E4C472] transition-colors"
            >
              Discuss Requirements on WhatsApp
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
