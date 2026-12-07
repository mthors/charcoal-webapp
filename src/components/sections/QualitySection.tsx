"use client";

import React from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ParallaxImage } from "@/components/motion/ParallaxImage";

export const QualitySection: React.FC = () => {
  return (
    <section
      id="quality"
      aria-label="Manufacturing and Quality"
      className="w-full bg-[#111711] overflow-hidden border-t border-[rgba(235,224,198,0.12)]"
    >
      {/* Row 1: Production Story — Compact integrated image + copy on mobile | 58/42 full-bleed split on desktop */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 lg:min-h-[72vh]">
        <ScrollReveal
          variant="curtain"
          className="lg:col-span-7 relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[72vh] bg-[#0A0C09]"
        >
          <ParallaxImage
            src="/images/manufacturing/factory-production.webp"
            alt="Conceptual industrial view of pressed coconut-shell shisha charcoal cubes on steel drying trays"
            speed={10}
            scaleFrom={1.11}
            scaleTo={1.03}
            className="w-full h-full absolute inset-0"
            imgClassName="opacity-100 object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#111711]/40 hidden lg:block pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111711] via-transparent via-35% to-transparent lg:hidden pointer-events-none" />
        </ScrollReveal>

        <div className="lg:col-span-5 flex items-center bg-gradient-to-br from-[#111711] via-[#151D14] to-[#0E130D] px-5 sm:px-8 lg:px-14 xl:px-20 pt-5 pb-12 sm:pt-8 sm:pb-16 lg:py-24 relative">
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_70%_60%_at_0%_50%,rgba(214,173,77,0.08)_0%,rgba(228,90,50,0.04)_45%,transparent_80%)]"
          />
          <ScrollReveal
            className="relative z-10 w-full max-w-lg text-left"
            delay={0.08}
            staggerSelector="[data-reveal]"
          >
            <p
              data-reveal
              className="text-xs uppercase tracking-[0.24em] font-semibold text-[#D6AD4D] mb-2.5 lg:mb-4"
            >
              Manufacturing &amp; Quality
            </p>

            <h2
              data-reveal
              className="text-[clamp(1.75rem,3.4vw,3.2rem)] font-medium tracking-[-0.02em] text-[#F2EEE5] leading-[1.1] mb-4 lg:mb-5"
            >
              Disciplined production from shell to carton.
            </h2>

            <p
              data-reveal
              className="text-sm sm:text-base text-[#B8B0A0] leading-[1.68] mb-6 lg:mb-8"
            >
              Consistent shisha charcoal supply depends on disciplined raw-material handling, uniform cube forming, and batch inspection prior to export dispatch.
            </p>

            <div
              data-reveal
              className="space-y-4 lg:space-y-5 pt-5 lg:pt-6 border-t border-[rgba(235,224,198,0.16)]"
            >
              <div>
                <h3 className="text-sm font-semibold text-[#F2EEE5] mb-1">
                  Coconut-shell material focus
                </h3>
                <p className="text-sm text-[#B8B0A0] leading-[1.6]">
                  Production centers on natural Indonesian coconut shells prepared for clean shisha charcoal manufacturing.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#F2EEE5] mb-1">
                  Uniform cube forming
                </h3>
                <p className="text-sm text-[#B8B0A0] leading-[1.6]">
                  Controlled forming and drying support consistent cube geometry across commercial export orders.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Row 2: Inspection Story — Compact integrated image + copy on mobile | Alternating 42/58 split on desktop */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 lg:min-h-[66vh] border-t border-[rgba(235,224,198,0.12)]">
        <div className="lg:col-span-5 order-2 lg:order-1 flex items-center bg-gradient-to-br from-[#0E130D] via-[#111711] to-[#0A0C09] px-5 sm:px-8 lg:px-14 xl:px-20 pt-5 pb-12 sm:pt-8 sm:pb-16 lg:py-24 relative">
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_70%_60%_at_100%_50%,rgba(214,173,77,0.08)_0%,transparent_75%)]"
          />
          <ScrollReveal
            className="relative z-10 w-full max-w-lg text-left"
            staggerSelector="[data-reveal]"
          >
            <p
              data-reveal
              className="text-xs uppercase tracking-[0.24em] font-semibold text-[#D6AD4D] mb-2.5 lg:mb-4"
            >
              Batch Inspection
            </p>

            <h3
              data-reveal
              className="text-[clamp(1.65rem,3vw,2.75rem)] font-medium tracking-[-0.02em] text-[#F2EEE5] leading-[1.14] mb-4 lg:mb-5"
            >
              Checked for dimensional accuracy before dispatch.
            </h3>

            <p
              data-reveal
              className="text-sm sm:text-base text-[#B8B0A0] leading-[1.68] mb-6 lg:mb-8"
            >
              Shipment testing and export documentation are confirmed against verified laboratory results prior to commercial order dispatch.
            </p>

            <div
              data-reveal
              className="p-4 sm:p-5 rounded-[6px] bg-[#161E15]/90 border border-[rgba(235,224,198,0.14)]"
            >
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#D6AD4D] font-semibold mb-1">
                Documentation &amp; Visual Note
              </p>
              <p className="text-xs text-[#B8B0A0] leading-[1.6]">
                Laboratory test reports and export documentation are supplied per confirmed commercial order. Production visuals shown are conceptual references.
              </p>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal
          variant="scale-in"
          className="lg:col-span-7 order-1 lg:order-2 relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[66vh] bg-[#0A0C09]"
          delay={0.08}
        >
          <ParallaxImage
            src="/images/quality/quality-inspection.webp"
            alt="Conceptual inspection view checking coconut-shell shisha charcoal cube dimensions with a caliper"
            speed={9}
            scaleFrom={1.1}
            scaleTo={1.03}
            className="w-full h-full absolute inset-0"
            imgClassName="opacity-100 object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#0E130D]/40 hidden lg:block pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E130D] via-transparent via-35% to-transparent lg:hidden pointer-events-none" />
        </ScrollReveal>
      </div>
    </section>
  );
};
