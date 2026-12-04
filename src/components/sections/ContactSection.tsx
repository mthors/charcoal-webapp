"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ParallaxImage } from "@/components/motion/ParallaxImage";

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
        { opacity: 0.12, scale: 0.96 },
        {
          opacity: 0.24,
          scale: 1.05,
          duration: 6,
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
      className="relative min-h-[70vh] w-full flex items-center justify-center overflow-hidden bg-[#080A07] border-t border-[rgba(224,215,184,0.1)]"
    >
      {/* Full-Width Cinematic Ember Backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <ParallaxImage
          src="/images/hero/hero-embers.webp"
          alt=""
          speed={12}
          scaleFrom={1.12}
          scaleTo={1.04}
          className="w-full h-full"
          imgClassName="opacity-55 object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080A07] via-[#080A07]/65 to-[#080A07]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,10,7,0.35)_0%,rgba(8,10,7,0.85)_100%)]" />
        {/* Subtle ambient ember warmth (paused when off-screen, disabled on reduced motion) */}
        <div
          ref={ambientEmberRef}
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[-15%] mx-auto w-[68vw] max-w-[780px] h-[36vh] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(230,90,34,0.36)_0%,rgba(197,163,74,0.1)_50%,transparent_75%)] blur-3xl opacity-15 pointer-events-none"
        />
      </div>

      <ScrollReveal
        className="relative z-10 max-w-3xl mx-auto px-6 sm:px-10 py-28 sm:py-36 text-center flex flex-col items-center"
        staggerSelector="[data-reveal]"
      >
        <p
          data-reveal
          className="text-xs uppercase tracking-[0.24em] font-semibold text-[#C5A34A] mb-5"
        >
          Direct Inquiry
        </p>

        <h2
          data-reveal
          className="text-[clamp(2.25rem,4.8vw,4.25rem)] font-medium tracking-[-0.025em] text-[#F2F0E8] leading-[1.08] mb-6"
        >
          Ready to discuss your charcoal sourcing or OEM brief?
        </h2>

        <p
          data-reveal
          className="text-base sm:text-lg text-[#D8D7CE] leading-[1.65] max-w-xl mb-11"
        >
          Speak directly with our Indonesian export team on WhatsApp about briquette shapes, private-label packaging, and sample requests.
        </p>

        <div data-reveal>
          <button
            type="button"
            onClick={onOpenWhatsApp}
            className="min-h-[52px] inline-flex items-center justify-center px-9 py-4 rounded-full text-sm font-semibold tracking-wide text-[#080A07] bg-[#C5A34A] hover:bg-[#D8BD75] active:scale-[0.99] transition-all duration-200"
          >
            Contact Us on WhatsApp
          </button>
        </div>
      </ScrollReveal>
    </section>
  );
};
