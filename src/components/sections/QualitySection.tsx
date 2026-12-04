"use client";

import React from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ParallaxImage } from "@/components/motion/ParallaxImage";

export const QualitySection: React.FC = () => {
  return (
    <section
      id="quality"
      aria-label="Quality and Production"
      className="py-24 sm:py-32 lg:py-40 bg-[#10150F] border-t border-[rgba(224,215,184,0.1)]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Alternating Split-Screen: Large Production Imagery Left / Concise Text Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-5">
            <ScrollReveal variant="curtain">
              <div className="relative overflow-hidden rounded-[6px] bg-[#151B13] aspect-[16/10] border border-[rgba(224,215,184,0.12)]">
                <ParallaxImage
                  src="/images/manufacturing/factory-production.webp"
                  alt="Rows of pressed black coconut charcoal briquettes on steel drying trays"
                  speed={8}
                  scaleFrom={1.1}
                  scaleTo={1.03}
                  className="w-full h-full"
                />
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <ScrollReveal
                variant="curtain"
                delay={0.1}
                className="sm:col-span-7"
              >
                <div className="relative overflow-hidden rounded-[6px] bg-[#151B13] aspect-[16/9] border border-[rgba(224,215,184,0.12)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/quality/quality-inspection.webp"
                    alt="Inspector checking coconut charcoal briquette cube dimensions with a caliper"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.opacity = "0";
                    }}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                </div>
              </ScrollReveal>

              <ScrollReveal
                delay={0.14}
                className="sm:col-span-5 text-left sm:pl-2"
              >
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C5A34A] font-semibold mb-2">
                  Verification Note
                </p>
                <p className="text-xs text-[#A8AA9D] leading-[1.65]">
                  [VERIFY CERTIFICATIONS &amp; LABORATORY TEST REPORTS PRIOR TO PUBLICATION]
                </p>
              </ScrollReveal>
            </div>
          </div>

          <ScrollReveal
            className="lg:col-span-5 text-left"
            delay={0.08}
            staggerSelector="[data-reveal]"
          >
            <p
              data-reveal
              className="text-xs uppercase tracking-[0.22em] font-semibold text-[#C5A34A] mb-5"
            >
              Quality &amp; Production
            </p>

            <h2
              data-reveal
              className="text-[clamp(2rem,3.6vw,3.25rem)] font-medium tracking-[-0.02em] text-[#F2F0E8] leading-[1.12] mb-6"
            >
              Disciplined production from shell to carton.
            </h2>

            <p
              data-reveal
              className="text-base text-[#A8AA9D] leading-[1.7] mb-8"
            >
              Consistent export charcoal depends on repeatable drying, compaction, and pre-shipment inspection across every batch.
            </p>

            <div
              data-reveal
              className="space-y-5 pt-7 border-t border-[rgba(224,215,184,0.14)]"
            >
              <div>
                <h3 className="text-sm font-semibold text-[#F2F0E8] mb-1">
                  Material screening
                </h3>
                <p className="text-sm text-[#A8AA9D] leading-[1.6]">
                  Raw coconut shell charcoal is graded before milling and pressing to keep ash and odor low.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#F2F0E8] mb-1">
                  Controlled drying and compaction
                </h3>
                <p className="text-sm text-[#A8AA9D] leading-[1.6]">
                  Uniform forming and oven drying help briquettes hold shape during transit and ignition.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#F2F0E8] mb-1">
                  Export documentation
                </h3>
                <p className="text-sm text-[#A8AA9D] leading-[1.6]">
                  Shipment testing and compliance reports are confirmed against verified laboratory results per order.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
