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
      className="relative w-full bg-[#0E130D] overflow-hidden border-t border-[rgba(235,224,198,0.12)]"
    >
      {/* Mobile: integrated compact image + copy composition | Desktop: full-bleed 58/42 split-screen */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 lg:min-h-[82vh]">
        <ScrollReveal
          variant="curtain"
          className="lg:col-span-7 relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[82vh] bg-[#0A0C09]"
        >
          <ParallaxImage
            src="/images/manufacturing/raw-coconut-shells.webp"
            alt="Natural Indonesian coconut shells prepared for carbonization"
            speed={12}
            scaleFrom={1.12}
            scaleTo={1.03}
            className="w-full h-full absolute inset-0"
            imgClassName="opacity-100 object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0E130D]/45 hidden lg:block pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E130D] via-transparent via-35% to-transparent lg:hidden pointer-events-none" />
        </ScrollReveal>

        <div className="lg:col-span-5 flex items-center bg-gradient-to-br from-[#0E130D] via-[#111711] to-[#0A0C09] px-5 sm:px-8 lg:px-14 xl:px-20 pt-5 pb-12 sm:pt-8 sm:pb-16 lg:py-24">
          <ScrollReveal
            className="w-full max-w-lg text-left"
            delay={0.08}
            staggerSelector="[data-reveal]"
          >
            <p
              data-reveal
              className="text-xs uppercase tracking-[0.24em] font-semibold text-[#D6AD4D] mb-2.5 lg:mb-4"
            >
              Indonesian Origin
            </p>

            <h2
              data-reveal
              className="text-[clamp(1.75rem,3.4vw,3.25rem)] font-medium tracking-[-0.02em] text-[#F2EEE5] leading-[1.12] mb-4 lg:mb-6"
            >
              Natural coconut shell, refined into pure carbon.
            </h2>

            <p
              data-reveal
              className="text-sm sm:text-base text-[#B8B0A0] leading-[1.68] mb-3.5 lg:mb-4"
            >
              {siteConfig.name} is an Indonesian manufacturer focused on coconut-shell shisha charcoal cube briquettes for international B2B distributors and private-label brands.
            </p>

            <p
              data-reveal
              className="text-sm sm:text-base text-[#B8B0A0] leading-[1.68] mb-6 lg:mb-9"
            >
              Production begins with natural coconut shells, selected and processed to deliver consistent cube geometry and dependable charcoal quality for global export markets.
            </p>

            <dl
              data-reveal
              className="grid grid-cols-2 gap-5 pt-5 lg:pt-7 border-t border-[rgba(235,224,198,0.16)]"
            >
              <div>
                <dt className="text-[11px] uppercase tracking-[0.18em] text-[#D6AD4D] font-medium mb-1">
                  Origin
                </dt>
                <dd className="text-sm font-medium text-[#F2EEE5]">
                  {siteConfig.location}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.18em] text-[#D6AD4D] font-medium mb-1">
                  Core Material
                </dt>
                <dd className="text-sm font-medium text-[#F2EEE5]">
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
