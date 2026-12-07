"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  speed?: number;
  scaleFrom?: number;
  scaleTo?: number;
}

/**
 * Scroll-linked parallax & subtle scale container using GSAP ScrollTrigger scrub.
 * - Continuously tracks scroll position in both directions (down and back up).
 * - Full parallax on desktop (min-width: 768px); gentler, low-cost movement on mobile
 *   to keep touch scrolling fluid without layout shift.
 * - Completely disabled under prefers-reduced-motion: reduce.
 */
export const ParallaxImage: React.FC<ParallaxImageProps> = ({
  src,
  alt,
  className = "",
  imgClassName = "",
  priority = false,
  speed = 12,
  scaleFrom = 1.12,
  scaleTo = 1.04,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const img = imgRef.current;
    if (!wrapper || !img) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          img,
          { yPercent: -speed / 2, scale: scaleFrom },
          {
            yPercent: speed / 2,
            scale: scaleTo,
            ease: "none",
            scrollTrigger: {
              trigger: wrapper,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    );

    mm.add(
      "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      () => {
        const mobileSpeed = Math.max(3, Math.round(speed * 0.35));
        gsap.fromTo(
          img,
          { yPercent: -mobileSpeed / 2, scale: 1.06 },
          {
            yPercent: mobileSpeed / 2,
            scale: 1.02,
            ease: "none",
            scrollTrigger: {
              trigger: wrapper,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    );

    return () => mm.revert();
  }, [speed, scaleFrom, scaleTo]);

  const hasExplicitObjectPosition =
    /\bobject-(?:center|top|bottom|left|right|\[)/.test(imgClassName);

  return (
    <div ref={wrapperRef} className={`overflow-hidden bg-[#10150F] ${className}`}>
      {!hasError ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          ref={imgRef}
          data-parallax-img="true"
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${
            hasExplicitObjectPosition ? "" : "object-center"
          } will-change-transform ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full bg-[radial-gradient(ellipse_at_center,#1C2419_0%,#080A07_100%)]"
        />
      )}
    </div>
  );
};
