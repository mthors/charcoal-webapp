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
  const ambientGlowRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLAnchorElement>(null);
  const scrollLineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const bgIntro = bgIntroRef.current;
    const ambientGlow = ambientGlowRef.current;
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
          { scale: 1.06, opacity: 0.78 },
          { scale: 1, opacity: 1, duration: 1.5, ease: "power2.out" },
          0
        );
      }

      introTl.fromTo(
        content.querySelectorAll("[data-hero-reveal]"),
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.12 },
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

      // 3. Subtle continuous ambient warmth (paused when hero is off-screen)
      const ambientTweens: gsap.core.Tween[] = [];

      if (ambientGlow) {
        ambientTweens.push(
          gsap.fromTo(
            ambientGlow,
            { opacity: 0.1, scale: 0.97 },
            {
              opacity: 0.2,
              scale: 1.04,
              duration: 6,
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
      {/* Full-bleed dark studio shisha charcoal cube photography */}
      <div ref={bgIntroRef} className="absolute inset-0 z-0 pointer-events-none">
        <ParallaxImage
          src="/images/hero/hero-shisha-charcoal.webp"
          alt="Matte-black coconut-shell shisha charcoal cube briquettes beside a minimalist black ceramic shisha bowl with glowing cubes"
          priority
          speed={14}
          scaleFrom={1.06}
          scaleTo={1.14}
          className="w-full h-full"
          imgClassName="opacity-100 object-[64%_bottom] sm:object-bottom"
        />
        {/* Subtle top/bottom edge feathers preserving full studio clarity on the bowl and cubes */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0C09]/65 via-transparent via-35% to-[#0A0C09]/90" />
        {/* Localized upper-center radial contrast behind typography only */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_54%_42%_at_50%_40%,rgba(10,12,9,0.68)_0%,rgba(10,12,9,0.28)_58%,transparent_100%)]" />
        {/* Restrained warm brass-amber ambient studio glow (paused off-screen) */}
        <div
          ref={ambientGlowRef}
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[-10%] mx-auto w-[64vw] max-w-[760px] h-[32vh] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(214,173,77,0.28)_0%,rgba(228,90,50,0.12)_48%,transparent_76%)] blur-3xl opacity-12 pointer-events-none"
        />
      </div>

      {/* Centered Editorial Typography positioned cleanly above the lower studio subject */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 pt-24 pb-36 sm:pb-44 text-center flex flex-col items-center will-change-transform"
      >
        <p
          data-hero-reveal
          className="text-xs sm:text-[13px] uppercase tracking-[0.26em] font-semibold text-[#D6AD4D] mb-5"
        >
          Indonesian Coconut Charcoal
        </p>

        <h1
          data-hero-reveal
          className="text-[clamp(2.4rem,6.4vw,5.4rem)] font-medium tracking-[-0.025em] text-[#F2EEE5] leading-[1.06] mb-6"
        >
          Pure Coconut Charcoal.
          <span className="block">Refined by Nature.</span>
        </h1>

        <p
          data-hero-reveal
          className="text-base sm:text-lg text-[#E5DFD2] leading-[1.65] max-w-xl mb-10 font-normal"
        >
          Premium coconut shell charcoal, crafted with precision and consistency.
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
            href="#products"
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3.5 rounded-full text-sm font-medium tracking-wide text-[#F2EEE5] border border-[rgba(235,224,198,0.34)] bg-[#0A0C09]/55 hover:bg-[#161E15]/85 hover:border-[#D6AD4D]/70 transition-all duration-200"
          >
            View Flagship Product
          </a>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        ref={scrollCueRef}
        href="#about"
        aria-label="Scroll to manufacturer introduction"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#B8B0A0] hover:text-[#F2EEE5] transition-colors min-h-[44px] justify-center px-4"
      >
        <span className="text-[11px] uppercase tracking-[0.22em]">Scroll</span>
        <span
          ref={scrollLineRef}
          aria-hidden="true"
          className="block w-px h-7 bg-gradient-to-b from-[#D6AD4D] to-transparent"
        />
      </a>
    </section>
  );
};
