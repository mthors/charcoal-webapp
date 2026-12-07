"use client";

import React from "react";
import { siteConfig } from "@/config/site";

const footerLinks = [
  { name: "Origin", href: "#about" },
  { name: "Product", href: "#products" },
  { name: "OEM", href: "#oem" },
  { name: "Quality", href: "#quality" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

export const SiteFooter: React.FC = () => {
  const currentYear = 2026;

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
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

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-[#0A0C09] border-t border-[rgba(235,224,198,0.14)] py-12 text-left text-sm text-[#B8B0A0]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-8 border-b border-[rgba(235,224,198,0.12)]">
          <div className="max-w-sm space-y-3">
            <span className="block text-base font-semibold text-[#F2EEE5]">
              {siteConfig.name}
            </span>
            <p className="text-sm text-[#B8B0A0] leading-[1.65]">
              Indonesian coconut-shell shisha charcoal cube manufacturer for wholesale supply and OEM private-label brands.
            </p>
            <p className="text-xs uppercase tracking-[0.16em] text-[#D6AD4D]">
              {siteConfig.location}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
            <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="min-h-[44px] inline-flex items-center text-sm text-[#B8B0A0] hover:text-[#F2EEE5] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={scrollToTop}
              className="min-h-[44px] self-start sm:self-auto inline-flex items-center text-xs uppercase tracking-[0.18em] text-[#D6AD4D] hover:text-[#E4C472] transition-colors font-semibold"
            >
              Back to top
            </button>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#B8B0A0]">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            M1B Prototype. Unconfirmed company facts, specifications, and conceptual visuals remain marked as placeholders.
          </p>
        </div>
      </div>
    </footer>
  );
};
