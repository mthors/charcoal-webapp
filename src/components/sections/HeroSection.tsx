"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ParallaxImage } from "@/components/motion/ParallaxImage";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onOpenWhatsApp: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenWhatsApp }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgIntroRef = useRef<HTMLDivElement>(null);
  const ambientEmberRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLAnchorElement>(null);
  const scrollLineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const bgIntro = bgIntroRef.current;
    const ambientEmber = ambientEmberRef.current;
    const scrollCue = scrollCueRef.current;
    const scrollLine = scrollLineRef.current;
    if (!section || !content) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Choreographed Hero Entrance
      const introTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (bgIntro) {
        introTl.fromTo(
          bgIntro,
          { scale: 1.07, opacity: 0.72 },
          { scale: 1, opacity: 1, duration: 1.6, ease: "power2.out" },
          0
        );
      }

      introTl.fromTo(
        content.querySelectorAll("[data-hero-reveal]"),
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.95, stagger: 0.13 },
        0.15
      );

      if (scrollCue) {
        introTl.fromTo(
          scrollCue,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75 },
          0.75
        );
      }

      // 2. Scroll-linked exit transition into #about (reverses seamlessly on scroll up)
      gsap.fromTo(
        content,
        { y: 0, scale: 1, opacity: 1 },
        {
          y: -48,
          scale: 0.97,
          opacity: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        }
      );

      if (scrollCue) {
        gsap.to(scrollCue, {
          opacity: 0,
          y: -14,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "25% top",
            scrub: true,
          },
        });
      }

      // 3. Subtle continuous ambient ember warmth (paused when hero is off-screen)
      const ambientTweens: gsap.core.Tween[] = [];

      if (ambientEmber) {
        ambientTweens.push(
          gsap.fromTo(
            ambientEmber,
            { opacity: 0.14, scale: 0.97 },
            {
              opacity: 0.26,
              scale: 1.04,
              duration: 5.5,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            }
          )
        );
      }

      if (scrollLine) {
        ambientTweens.push(
          gsap.fromTo(
            scrollLine,
            { scaleY: 0.55, opacity: 0.55, transformOrigin: "top center" },
            {
              scaleY: 1,
              opacity: 1,
              duration: 2.2,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            }
          )
        );
      }

      if (ambientTweens.length > 0) {
        ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          onEnter: () => ambientTweens.forEach((t) => t.play()),
          onEnterBack: () => ambientTweens.forEach((t) => t.play()),
          onLeave: () => ambientTweens.forEach((t) => t.pause()),
          onLeaveBack: () => ambientTweens.forEach((t) => t.pause()),
        });
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Hero"
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden bg-[#0A0C09]"
    >
      {/* Full-bleed cinematic charcoal background */}
      <div ref={bgIntroRef} className="absolute inset-0 z-0 pointer-events-none">
        <ParallaxImage
          src="/images/hero/hero-charcoal-briquettes.webp"
          alt="Dense bed of black charcoal briquettes glowing intensely red-hot and orange from within"
          priority
          speed={16}
          scaleFrom={1.08}
          scaleTo={1.16}
          className="w-full h-full"
          imgClassName="opacity-100 object-center"
        />
        {/* Subtle top/bottom edge feathers for header legibility and seamless transition into #about */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0C09]/50 via-transparent via-30% to-[#0A0C09]" />
        {/* Localized center radial backdrop behind typography only, keeping surrounding red-hot briquettes at full intensity */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_42%_at_50%_50%,rgba(10,12,9,0.72)_0%,rgba(10,12,9,0.38)_54%,transparent_100%)]" />
        {/* Subtle ambient ember warmth layer (paused off-screen, disabled on reduced motion) */}
        <div
          ref={ambientEmberRef}
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[-12%] mx-auto w-[72vw] max-w-[820px] h-[38vh] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(228,90,50,0.34)_0%,rgba(214,173,77,0.12)_45%,transparent_75%)] blur-3xl opacity-15 pointer-events-none"
        />
      </div>

      {/* Centered Editorial Typography */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 pt-28 pb-24 text-center flex flex-col items-center will-change-transform"
      >
        <p
          data-hero-reveal
          className="text-xs sm:text-[13px] uppercase tracking-[0.26em] font-semibold text-[#D6AD4D] mb-6"
        >
          Indonesian Charcoal Manufacturer
        </p>

        <h1
          data-hero-reveal
          className="text-[clamp(2.6rem,6.8vw,5.75rem)] font-medium tracking-[-0.025em] text-[#F2EEE5] leading-[1.06] mb-7"
        >
          Pure coconut charcoal, crafted for global brands.
        </h1>

        <p
          data-hero-reveal
          className="text-base sm:text-lg text-[#E5DFD2] leading-[1.65] max-w-xl mb-11 font-normal"
        >
          Direct Indonesian manufacturing for shisha, barbecue, and custom OEM private-label briquettes.
        </p>

        <div
          data-hero-reveal
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <button
            type="button"
            onClick={onOpenWhatsApp}
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide text-[#0A0C09] bg-[#D6AD4D] hover:bg-[#E4C472] active:scale-[0.99] transition-all duration-200 shadow-[0_6px_26px_rgba(214,173,77,0.22)]"
          >
            Discuss Requirements on WhatsApp
          </button>

          <a
            href="#about"
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3.5 rounded-full text-sm font-medium tracking-wide text-[#F2EEE5] border border-[rgba(235,224,198,0.34)] bg-[#0A0C09]/50 hover:bg-[#161E15]/85 hover:border-[#D6AD4D]/70 transition-all duration-200"
          >
            View Our Craft
          </a>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        ref={scrollCueRef}
        href="#about"
        aria-label="Scroll to manufacturer introduction"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#B8B0A0] hover:text-[#F2EEE5] transition-colors min-h-[44px] justify-center px-4"
      >
        <span className="text-[11px] uppercase tracking-[0.22em]">Scroll</span>
        <span
          ref={scrollLineRef}
          aria-hidden="true"
          className="block w-px h-8 bg-gradient-to-b from-[#D6AD4D] to-transparent"
        />
      </a>
    </section>
  );
};
