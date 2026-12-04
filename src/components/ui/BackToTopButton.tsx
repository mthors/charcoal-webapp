"use client";

import React, { useEffect, useState } from "react";

/**
 * Floating Back to Top button.
 * - Hidden at the top of the page; fades/scales in after ~1 viewport height of scroll.
 * - Positioned safely above mobile bottom safe-area insets (z-30, below header/modals).
 * - Respects prefers-reduced-motion for both visibility transition and scroll behavior.
 */
export const BackToTopButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const threshold = window.innerHeight * 0.85;
      setIsVisible(window.scrollY > threshold);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  const handleScrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="Back to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      className={`fixed right-5 sm:right-8 bottom-[max(1.25rem,env(safe-area-inset-bottom))] sm:bottom-8 z-30 w-12 h-12 rounded-full bg-[#111711]/90 backdrop-blur-md border border-[rgba(235,224,198,0.2)] text-[#D6AD4D] shadow-[0_8px_24px_rgba(0,0,0,0.45)] flex items-center justify-center transition-all duration-300 ease-out motion-reduce:transition-none hover:bg-[#161E15] hover:border-[#D6AD4D]/60 hover:text-[#E4C472] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AD4D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0C09] ${
        isVisible
          ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
          : "opacity-0 scale-90 translate-y-2 pointer-events-none"
      }`}
    >
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5" />
        <path d="M5 12l7-7 7 7" />
      </svg>
    </button>
  );
};
