"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type RevealVariant = "fade-up" | "curtain" | "scale-in";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
  y?: number;
  delay?: number;
  duration?: number;
  stagger?: number;
  staggerSelector?: string;
  replay?: boolean;
  start?: string;
  end?: string;
}

/**
 * Reversible editorial scroll-reveal wrapper powered by GSAP + ScrollTrigger.
 * - Uses gsap.matchMedia("(prefers-reduced-motion: no-preference)") so reduced-motion
 *   visitors see all content immediately with zero transforms or opacity hiding.
 * - Default replay=true uses toggleActions "play reverse play reverse" with wide
 *   viewport thresholds and fastScrollEnd so scrolling down, back up, or rapidly
 *   never leaves elements stuck or flickering.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = "",
  variant = "fade-up",
  y = 26,
  delay = 0,
  duration = 0.85,
  stagger = 0.09,
  staggerSelector,
  replay = true,
  start = "top 86%",
  end = "bottom 10%",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const scrollTriggerConfig: ScrollTrigger.Vars = {
        trigger: el,
        start,
        end,
        toggleActions: replay
          ? "play reverse play reverse"
          : "play none none none",
        fastScrollEnd: true,
        invalidateOnRefresh: true,
      };

      if (variant === "curtain") {
        const innerImg = el.querySelector("img:not([data-parallax-img])");
        const tl = gsap.timeline({ scrollTrigger: scrollTriggerConfig });

        tl.fromTo(
          el,
          {
            clipPath: "inset(7% 0% 0% 0%)",
            opacity: 0.15,
            y: 18,
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            y: 0,
            duration: Math.max(duration, 0.9),
            delay,
            ease: "power3.out",
          },
          0
        );

        if (innerImg) {
          tl.fromTo(
            innerImg,
            { scale: 1.07 },
            {
              scale: 1,
              duration: Math.max(duration + 0.2, 1.1),
              delay,
              ease: "power2.out",
            },
            0
          );
        }

        return;
      }

      const targets = staggerSelector
        ? el.querySelectorAll(staggerSelector)
        : el;

      if (variant === "scale-in") {
        gsap.fromTo(
          targets,
          {
            scale: 0.96,
            y: Math.min(y, 20),
            opacity: 0,
          },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration,
            delay,
            stagger: staggerSelector ? stagger : 0,
            ease: "power3.out",
            scrollTrigger: scrollTriggerConfig,
          }
        );
        return;
      }

      gsap.fromTo(
        targets,
        {
          y,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration,
          delay,
          stagger: staggerSelector ? stagger : 0,
          ease: "power3.out",
          scrollTrigger: scrollTriggerConfig,
        }
      );
    });

    return () => mm.revert();
  }, [variant, y, delay, duration, stagger, staggerSelector, replay, start, end]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
};
