"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { siteConfig } from "@/config/site";

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  onOpenWhatsApp: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onOpenWhatsApp,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const ambientEmberRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const ambientEmber = ambientEmberRef.current;
    if (!section || !ambientEmber) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const emberTween = gsap.fromTo(
        ambientEmber,
        { opacity: 0.16, scale: 0.96 },
        {
          opacity: 0.3,
          scale: 1.06,
          duration: 5.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          paused: true,
        }
      );

      ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        onEnter: () => emberTween.play(),
        onEnterBack: () => emberTween.play(),
        onLeave: () => emberTween.pause(),
        onLeaveBack: () => emberTween.pause(),
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Direct WhatsApp Consultation"
      className="relative min-h-[440px] sm:min-h-[540px] lg:min-h-[84vh] w-full flex items-center justify-center overflow-hidden bg-[#0A0C09] border-t border-[rgba(235,224,198,0.12)]"
    >
      {/* Full-Height Vivid Glowing Ember Backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <ParallaxImage
          src="/images/hero/contact-shisha-cubes.webp"
          alt=""
          speed={12}
          scaleFrom={1.1}
          scaleTo={1.03}
          className="w-full h-full"
          imgClassName="opacity-95 object-bottom"
        />
        {/* Edge feathers + localized center radial backdrop behind typography only */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0C09]/80 via-transparent via-25% to-[#0A0C09]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_44%_at_50%_50%,rgba(10,12,9,0.78)_0%,rgba(10,12,9,0.42)_54%,transparent_100%)]" />
        {/* Restrained ambient ember warmth (paused when off-screen, disabled on reduced motion) */}
        <div
          ref={ambientEmberRef}
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[-14%] mx-auto w-[70vw] max-w-[820px] h-[38vh] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(228,90,50,0.4)_0%,rgba(214,173,77,0.12)_50%,transparent_75%)] blur-3xl opacity-15 pointer-events-none"
        />
      </div>

      <ScrollReveal
        className="relative z-10 max-w-3xl mx-auto px-5 sm:px-10 py-16 sm:py-24 lg:py-32 text-center flex flex-col items-center"
        staggerSelector="[data-reveal]"
      >
        <p
          data-reveal
          className="text-xs uppercase tracking-[0.24em] font-semibold text-[#D6AD4D] mb-3 lg:mb-4"
        >
          LET&apos;S WORK TOGETHER
        </p>

        <h2
          data-reveal
          className="text-[clamp(1.85rem,4.8vw,4.35rem)] font-medium tracking-[-0.025em] text-[#F2EEE5] leading-[1.08] mb-4 lg:mb-5"
        >
          Ready to Build Your Charcoal Brand?
        </h2>

        <p
          data-reveal
          className="text-sm sm:text-lg text-[#E5DFD2] leading-[1.6] max-w-xl mb-8 lg:mb-10"
        >
          Whether you&apos;re looking for a reliable manufacturing partner or exploring custom charcoal solutions, let&apos;s discuss how we can bring your vision to life.
        </p>

        <div data-reveal className="w-full sm:w-auto">
          <button
            type="button"
            onClick={onOpenWhatsApp}
            className="w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center px-9 py-4 rounded-full text-sm font-semibold tracking-wide text-[#0A0C09] bg-[#D6AD4D] hover:bg-[#E4C472] active:scale-[0.99] transition-all duration-200 shadow-[0_10px_34px_rgba(214,173,77,0.32)]"
          >
            Start a Conversation
          </button>
        </div>

        <p
          data-reveal
          className="mt-7 text-xs uppercase tracking-[0.2em] text-[#B8B0A0]"
        >
          {siteConfig.location}
        </p>
      </ScrollReveal>
    </section>
  );
};
