"use client";

import React from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ParallaxImage } from "@/components/motion/ParallaxImage";

interface OEMSectionProps {
  onOpenWhatsApp: () => void;
}

export const OEMSection: React.FC<OEMSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section
      id="oem"
      aria-label="OEM and Private Label Packaging"
      className="w-full bg-[#0A0C09] border-t border-[rgba(235,224,198,0.12)]"
    >
      {/* Part 1: Cinematic Packaging Band (Compact integrated frame on mobile | 84vh on desktop) */}
      <div className="relative min-h-[420px] sm:min-h-[500px] lg:min-h-[84vh] w-full flex items-start justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <ParallaxImage
            src="/images/packaging/oem-premium-packaging.webp"
            alt="Unbranded matte black rigid private-label shisha charcoal cube packaging concept"
            speed={14}
            scaleFrom={1.12}
            scaleTo={1.03}
            className="w-full h-full"
            imgClassName="opacity-100 object-[50%_78%]"
          />
          {/* Top-focused contrast scrim so the matte black boxes and charcoal cubes below remain completely vivid */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0C09]/85 via-[#0A0C09]/35 via-45% to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-24 lg:h-28 bg-gradient-to-t from-[#0A0C09] to-transparent" />
        </div>

        <ScrollReveal
          className="relative z-10 max-w-3xl mx-auto px-5 sm:px-10 pt-12 pb-24 sm:pt-16 sm:pb-28 lg:pt-28 lg:pb-12 text-center"
          staggerSelector="[data-reveal]"
        >
          <p
            data-reveal
            className="text-xs uppercase tracking-[0.24em] font-semibold text-[#D6AD4D] mb-3 lg:mb-4"
          >
            OEM &amp; Private Label
          </p>
          <h2
            data-reveal
            className="text-[clamp(1.85rem,4.8vw,4.25rem)] font-medium tracking-[-0.025em] text-[#F2EEE5] leading-[1.08] mb-3.5 lg:mb-5"
          >
            Your brand, manufactured and packed for export.
          </h2>
          <p
            data-reveal
            className="text-sm sm:text-lg text-[#E5DFD2] leading-[1.6] max-w-xl mx-auto"
          >
            From private-label retail boxes for shisha charcoal cubes to bulk master export cartons, tailored around your distribution market.
          </p>
        </ScrollReveal>
      </div>

      {/* Part 2: Integrated Export Packaging Split (Compact image + copy on mobile | Full-bleed 42/58 split on desktop) */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 lg:min-h-[76vh] border-t border-[rgba(235,224,198,0.12)]">
        <div className="lg:col-span-5 order-2 lg:order-1 flex items-center bg-gradient-to-br from-[#0A0C09] via-[#0F140E] to-[#111711] px-5 sm:px-8 lg:px-14 xl:px-20 pt-5 pb-12 sm:pt-8 sm:pb-16 lg:py-24">
          <ScrollReveal
            className="w-full max-w-lg text-left"
            staggerSelector="[data-reveal]"
          >
            <p
              data-reveal
              className="text-xs uppercase tracking-[0.24em] font-semibold text-[#D6AD4D] mb-2.5 lg:mb-4"
            >
              Packaging &amp; Customization
            </p>

            <h3
              data-reveal
              className="text-[clamp(1.65rem,3.2vw,2.9rem)] font-medium tracking-[-0.02em] text-[#F2EEE5] leading-[1.12] mb-4 lg:mb-5"
            >
              Built around your packaging artwork and shipment format.
            </h3>

            <p
              data-reveal
              className="text-sm sm:text-base text-[#B8B0A0] leading-[1.68] mb-5 lg:mb-7"
            >
              We collaborate directly with brand owners and importers to align inner moisture protection, retail box presentation, and bulk master carton packing.
            </p>

            <ul
              data-reveal
              className="space-y-3 mb-7 lg:mb-9 border-t border-[rgba(235,224,198,0.14)] pt-5 lg:pt-6 text-sm text-[#F2EEE5]"
            >
              <li className="flex items-baseline gap-3">
                <span className="text-xs font-semibold text-[#D6AD4D]">01</span>
                <span>Private-label retail boxes and protective inner wrap for cube briquettes</span>
              </li>
              <li className="flex items-baseline gap-3">
                <span className="text-xs font-semibold text-[#D6AD4D]">02</span>
                <span>Bulk and master export cartons tailored to order requirements</span>
              </li>
              <li className="flex items-baseline gap-3">
                <span className="text-xs font-semibold text-[#D6AD4D]">03</span>
                <span>Custom manufacturing specifications discussed on direct inquiry</span>
              </li>
            </ul>

            <div data-reveal>
              <button
                type="button"
                onClick={onOpenWhatsApp}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-semibold text-[#0A0C09] bg-[#D6AD4D] hover:bg-[#E4C472] transition-colors"
              >
                Discuss OEM &amp; Packaging
              </button>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal
          variant="curtain"
          className="lg:col-span-7 order-1 lg:order-2 relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[76vh] bg-[#0A0C09]"
          delay={0.08}
        >
          <ParallaxImage
            src="/images/packaging/export-carton.webp"
            alt="Corrugated master export shipping cartons prepared for wholesale dispatch"
            speed={11}
            scaleFrom={1.12}
            scaleTo={1.03}
            className="w-full h-full absolute inset-0"
            imgClassName="opacity-100 object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#0A0C09]/35 hidden lg:block pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C09] via-transparent via-35% to-transparent lg:hidden pointer-events-none" />
        </ScrollReveal>
      </div>
    </section>
  );
};
