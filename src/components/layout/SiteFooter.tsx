"use client";

import React from "react";
import { siteConfig } from "@/config/site";

const footerLinks = [
  { name: "Origin", href: "#about" },
  { name: "Shapes", href: "#products" },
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
    <footer className="bg-[#080A07] border-t border-[rgba(224,215,184,0.12)] py-14 text-left text-sm text-[#A8AA9D]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-10 border-b border-[rgba(224,215,184,0.1)]">
          <div className="max-w-sm space-y-3">
            <span className="block text-base font-semibold text-[#F2F0E8]">
              {siteConfig.name}
            </span>
            <p className="text-sm text-[#A8AA9D] leading-[1.65]">
              Indonesian coconut charcoal briquette manufacturer for wholesale supply and OEM private-label brands.
            </p>
            <p className="text-xs uppercase tracking-[0.16em] text-[#C5A34A]">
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
                  className="min-h-[44px] inline-flex items-center text-sm text-[#A8AA9D] hover:text-[#F2F0E8] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={scrollToTop}
              className="min-h-[44px] self-start sm:self-auto inline-flex items-center text-xs uppercase tracking-[0.18em] text-[#C5A34A] hover:text-[#D8BD75] transition-colors font-semibold"
            >
              Back to top
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#A8AA9D]">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            M1A Revision 2 Prototype. Unconfirmed company facts and specs remain marked as placeholders.
          </p>
        </div>
      </div>
    </footer>
  );
};
