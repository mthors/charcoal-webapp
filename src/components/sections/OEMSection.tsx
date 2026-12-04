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
      className="bg-[#080A07] border-t border-[rgba(224,215,184,0.1)]"
    >
      {/* Part 1: Full-Width Cinematic Break */}
      <div className="relative min-h-[60vh] lg:min-h-[68vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <ParallaxImage
            src="/images/packaging/oem-premium-packaging.webp"
            alt="Unbranded matte black rigid private-label charcoal packaging concept"
            speed={14}
            scaleFrom={1.14}
            scaleTo={1.04}
            className="w-full h-full"
            imgClassName="opacity-65 object-[50%_72%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080A07] via-[#080A07]/60 to-[#080A07]" />
        </div>

        <ScrollReveal
          className="relative z-10 max-w-3xl mx-auto px-6 sm:px-10 py-24 text-center"
          staggerSelector="[data-reveal]"
        >
          <p
            data-reveal
            className="text-xs uppercase tracking-[0.24em] font-semibold text-[#C5A34A] mb-5"
          >
            OEM &amp; Private Label
          </p>
          <h2
            data-reveal
            className="text-[clamp(2.25rem,4.8vw,4.25rem)] font-medium tracking-[-0.025em] text-[#F2F0E8] leading-[1.08] mb-6"
          >
            Your brand, manufactured and packed for export.
          </h2>
          <p
            data-reveal
            className="text-base sm:text-lg text-[#D8D7CE] leading-[1.65] max-w-xl mx-auto"
          >
            From custom briquette geometry to branded retail boxes and master cartons, tailored around your distribution market.
          </p>
        </ScrollReveal>
      </div>

      {/* Part 2: Editorial Split-Screen (Concise Text Left / Large Image Right) */}
      <div className="py-20 sm:py-28 lg:py-36">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <ScrollReveal
              className="lg:col-span-5 text-left order-2 lg:order-1"
              staggerSelector="[data-reveal]"
            >
              <p
                data-reveal
                className="text-xs uppercase tracking-[0.22em] font-semibold text-[#C5A34A] mb-5"
              >
                Packaging &amp; Customization
              </p>

              <h3
                data-reveal
                className="text-[clamp(1.75rem,3vw,2.75rem)] font-medium tracking-[-0.02em] text-[#F2F0E8] leading-[1.15] mb-6"
              >
                Built around your packaging artwork and shipment format.
              </h3>

              <p
                data-reveal
                className="text-base text-[#A8AA9D] leading-[1.7] mb-8"
              >
                We collaborate directly with brand owners and importers to align inner moisture protection, retail box presentation, and bulk master carton packing.
              </p>

              <ul
                data-reveal
                className="space-y-4 mb-10 border-t border-[rgba(224,215,184,0.14)] pt-7 text-sm text-[#F2F0E8]"
              >
                <li className="flex items-baseline gap-3">
                  <span className="text-xs font-semibold text-[#C5A34A]">01</span>
                  <span>Custom briquette shapes and density calibration</span>
                </li>
                <li className="flex items-baseline gap-3">
                  <span className="text-xs font-semibold text-[#C5A34A]">02</span>
                  <span>Private-label retail boxes and protective inner wrap</span>
                </li>
                <li className="flex items-baseline gap-3">
                  <span className="text-xs font-semibold text-[#C5A34A]">03</span>
                  <span>Bulk and master export cartons [CONFIRM PACK WEIGHTS]</span>
                </li>
              </ul>

              <div data-reveal>
                <button
                  type="button"
                  onClick={onOpenWhatsApp}
                  className="min-h-[48px] inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-semibold text-[#080A07] bg-[#C5A34A] hover:bg-[#D8BD75] transition-colors"
                >
                  Discuss OEM &amp; Packaging
                </button>
              </div>
            </ScrollReveal>

            <ScrollReveal
              variant="curtain"
              className="lg:col-span-7 order-1 lg:order-2"
              delay={0.08}
            >
              <div className="relative overflow-hidden rounded-[6px] bg-[#151B13] aspect-[4/3] lg:aspect-[5/4] border border-[rgba(224,215,184,0.12)]">
                <ParallaxImage
                  src="/images/packaging/export-carton.webp"
                  alt="Corrugated master export shipping cartons prepared for wholesale dispatch"
                  speed={9}
                  scaleFrom={1.11}
                  scaleTo={1.03}
                  className="w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080A07]/55 via-transparent to-transparent pointer-events-none" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
