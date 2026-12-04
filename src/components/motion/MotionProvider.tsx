"use client";

import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Central GSAP ScrollTrigger lifecycle hygiene:
 * - Prevents mobile browser address-bar show/hide from jarring trigger recalculations.
 * - Refreshes ScrollTrigger once fonts finish loading so trigger positions match final layout.
 */
export const MotionProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  useEffect(() => {
    ScrollTrigger.config({
      ignoreMobileResize: true,
    });

    let active = true;
    const refreshTriggers = () => {
      if (active) {
        ScrollTrigger.refresh();
      }
    };

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(refreshTriggers);
    }

    window.addEventListener("load", refreshTriggers, { once: true });

    return () => {
      active = false;
      window.removeEventListener("load", refreshTriggers);
    };
  }, []);

  return <>{children}</>;
};
