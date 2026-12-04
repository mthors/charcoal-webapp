"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ParallaxImage } from "@/components/motion/ParallaxImage";

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-label="Manufacturer Introduction"
      className="py-24 sm:py-32 lg:py-40 bg-[#080A07] border-t border-[rgba(224,215,184,0.1)]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Split-Screen: Large Image Left / Concise Text Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <ScrollReveal variant="curtain" className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[6px] bg-[#151B13] aspect-[4/3] lg:aspect-[5/4] border border-[rgba(224,215,184,0.12)]">
              <ParallaxImage
                src="/images/manufacturing/raw-coconut-shells.webp"
                alt="Natural Indonesian coconut shells prepared for carbonization"
                speed={10}
                scaleFrom={1.12}
                scaleTo={1.04}
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080A07]/60 via-transparent to-transparent pointer-events-none" />
            </div>
          </ScrollReveal>

          <ScrollReveal
            className="lg:col-span-5 text-left"
            delay={0.08}
            staggerSelector="[data-reveal]"
          >
            <p
              data-reveal
              className="text-xs uppercase tracking-[0.22em] font-semibold text-[#C5A34A] mb-5"
            >
              Indonesian Origin
            </p>

            <h2
              data-reveal
              className="text-[clamp(2rem,3.6vw,3.25rem)] font-medium tracking-[-0.02em] text-[#F2F0E8] leading-[1.12] mb-6"
            >
              Natural coconut shell, refined into pure carbon.
            </h2>

            <p
              data-reveal
              className="text-base text-[#A8AA9D] leading-[1.7] mb-5"
            >
              {siteConfig.name} manufactures export-grade coconut charcoal briquettes directly in Indonesia for international wholesalers and private-label brands.
            </p>

            <p
              data-reveal
              className="text-base text-[#A8AA9D] leading-[1.7] mb-10"
            >
              Every production run starts with graded coconut shell raw material, processed for clean ignition, steady heat, and consistent shape.
            </p>

            <dl
              data-reveal
              className="grid grid-cols-2 gap-6 pt-8 border-t border-[rgba(224,215,184,0.14)]"
            >
              <div>
                <dt className="text-[11px] uppercase tracking-[0.18em] text-[#A8AA9D] mb-1.5">
                  Origin
                </dt>
                <dd className="text-sm font-medium text-[#F2F0E8]">
                  {siteConfig.location}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.18em] text-[#A8AA9D] mb-1.5">
                  Core Material
                </dt>
                <dd className="text-sm font-medium text-[#F2F0E8]">
                  Coconut shell carbon
                </dd>
              </div>
            </dl>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
