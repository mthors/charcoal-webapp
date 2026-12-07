"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

interface ProductView {
  id: "cube" | "application";
  label: string;
  captionTitle: string;
  captionSubtitle: string;
  imageSrc: string;
  imageAlt: string;
}

const flagshipViews: ProductView[] = [
  {
    id: "cube",
    label: "Cube Geometry",
    captionTitle: "Precision Cube Briquettes",
    captionSubtitle: "Dense coconut-shell carbon formed with clean geometric edges",
    imageSrc: "/images/products/product-cube-charcoal.webp",
    imageAlt:
      "Close-up studio photograph of matte-black coconut-shell shisha charcoal cube briquettes stacked on dark slate",
  },
  {
    id: "application",
    label: "Shisha Application",
    captionTitle: "Shisha Bowl Performance",
    captionSubtitle: "Coconut-shell charcoal cubes heated in a shisha heat management setup",
    imageSrc: "/images/products/product-shisha-bowl-application.webp",
    imageAlt:
      "Glowing coconut-shell shisha charcoal cube briquettes resting in a stainless heat management device on a matte-black ceramic shisha bowl",
  },
];

interface ProductsSectionProps {
  onOpenWhatsApp: () => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  onOpenWhatsApp,
}) => {
  const [activeViewId, setActiveViewId] = useState<"cube" | "application">("cube");
  const stageRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const activeView =
    flagshipViews.find((v) => v.id === activeViewId) ?? flagshipViews[0];

  // Smooth GSAP image crossfade when toggling between cube studio and shisha application view
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const stage = stageRef.current;
    if (!stage) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const isMobile = window.matchMedia("(max-width: 1023px)").matches;

    const ctx = gsap.context(() => {
      const img = stage.querySelector("[data-product-img]");
      const caption = stage.querySelectorAll("[data-product-caption]");

      if (img) {
        gsap.fromTo(
          img,
          { scale: isMobile ? 1.03 : 1.05, opacity: 0.45 },
          {
            scale: 1,
            opacity: 1,
            duration: isMobile ? 0.36 : 0.6,
            ease: "power2.out",
          }
        );
      }

      if (caption.length > 0) {
        gsap.fromTo(
          caption,
          { y: 8, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.35, stagger: 0.04, ease: "power2.out" }
        );
      }
    }, stage);

    return () => ctx.revert();
  }, [activeViewId]);

  return (
    <section
      id="products"
      aria-label="Flagship Shisha Charcoal Cube Briquettes"
      className="relative w-full bg-[#0A0C09] overflow-x-hidden border-t border-[rgba(235,224,198,0.12)]"
    >
      {/* Section Header */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-11 pb-4 lg:pt-20 lg:pb-8">
        <ScrollReveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-2.5 md:gap-4 text-left"
          staggerSelector="[data-reveal]"
        >
          <div data-reveal>
            <p className="text-xs uppercase tracking-[0.24em] font-semibold text-[#D6AD4D] mb-1.5 lg:mb-2">
              Flagship Product
            </p>
            <h2 className="text-[clamp(1.75rem,3.6vw,3.25rem)] font-medium tracking-[-0.02em] text-[#F2EEE5] leading-[1.08]">
              Coconut-shell shisha charcoal cubes.
            </h2>
          </div>
          <p
            data-reveal
            className="text-sm sm:text-base text-[#B8B0A0] leading-[1.55] max-w-md"
          >
            Our primary export format, engineered from Indonesian coconut shells for clean, consistent shisha heat.
          </p>
        </ScrollReveal>

        {/* Mobile / Tablet Perspective Toggle */}
        <div className="lg:hidden mt-4">
          <div
            role="tablist"
            aria-label="Product photography views"
            className="inline-flex items-center gap-2"
          >
            {flagshipViews.map((view) => {
              const isSelected = view.id === activeViewId;
              return (
                <button
                  key={view.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`flagship-panel-${view.id}`}
                  id={`mobile-view-tab-${view.id}`}
                  onClick={() => setActiveViewId(view.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-sm tracking-wide transition-all ${
                    isSelected
                      ? "bg-[#D6AD4D] text-[#0A0C09] font-semibold shadow-[0_4px_16px_rgba(214,173,77,0.28)]"
                      : "bg-[#161E15] text-[#B8B0A0] border border-[rgba(235,224,198,0.16)] hover:text-[#F2EEE5] hover:border-[#D6AD4D]/50"
                  }`}
                >
                  {view.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Integrated Product Presentation (Mobile: unified framed unit | Desktop: full-bleed 67/33 studio stage) */}
      <div className="px-4 pb-12 sm:px-8 sm:pb-16 lg:px-0 lg:pb-0">
        <div
          ref={stageRef}
          className="w-full grid grid-cols-1 lg:grid-cols-12 rounded-[8px] lg:rounded-none overflow-hidden border border-[rgba(235,224,198,0.16)] lg:border-x-0 lg:border-b-0 lg:border-t lg:border-[rgba(235,224,198,0.12)] bg-[#111711]"
        >
          {/* Prominent Flagship Photography Stage */}
          <ScrollReveal
            variant="scale-in"
            className="lg:col-span-8 relative aspect-[16/10] lg:aspect-auto lg:min-h-[76vh] bg-[#0A0C09] overflow-hidden"
          >
            <div
              id={`flagship-panel-${activeView.id}`}
              role="tabpanel"
              aria-label={activeView.captionTitle}
              className="w-full h-full relative"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                data-product-img
                src={activeView.imageSrc}
                alt={activeView.imageAlt}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.opacity = "0";
                }}
                className="w-full h-full object-cover object-center will-change-transform"
              />
              {/* Seamless bottom blend on mobile */}
              <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-[#111711] via-transparent via-30% to-transparent pointer-events-none" />
              {/* Desktop caption strip */}
              <div className="hidden lg:block absolute inset-0 bg-gradient-to-t from-[#0A0C09]/80 via-transparent via-32% to-transparent pointer-events-none" />
              <div className="hidden lg:flex absolute bottom-8 left-10 right-10 flex-wrap items-end justify-between gap-4">
                <div data-product-caption className="text-left">
                  <span className="block text-[11px] uppercase tracking-[0.22em] text-[#D6AD4D] font-semibold mb-1">
                    {activeView.label}
                  </span>
                  <h3 className="text-3xl xl:text-4xl font-medium text-[#F2EEE5] tracking-[-0.02em]">
                    {activeView.captionTitle}
                  </h3>
                </div>
                <span
                  data-product-caption
                  className="text-xs text-[#E5DFD2] bg-[#0A0C09]/70 backdrop-blur-sm border border-[rgba(235,224,198,0.18)] px-4 py-1.5 rounded-full"
                >
                  {activeView.captionSubtitle}
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Editorial Detail Panel + Desktop View Switcher */}
          <div className="lg:col-span-4 bg-[#111711] lg:border-l border-[rgba(235,224,198,0.14)] flex flex-col justify-between">
            {/* Desktop 2-View Perspective Switcher */}
            <div
              role="tablist"
              aria-label="Product photography views"
              className="hidden lg:grid grid-cols-2 border-b border-[rgba(235,224,198,0.12)]"
            >
              {flagshipViews.map((view) => {
                const isSelected = view.id === activeViewId;
                return (
                  <button
                    key={view.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`flagship-panel-${view.id}`}
                    id={`desktop-view-tab-${view.id}`}
                    onClick={() => setActiveViewId(view.id)}
                    className={`min-h-[64px] px-5 py-4 text-xs uppercase tracking-[0.18em] font-semibold transition-colors relative border-r last:border-r-0 border-[rgba(235,224,198,0.1)] ${
                      isSelected
                        ? "bg-[#161E15] text-[#D6AD4D]"
                        : "text-[#B8B0A0] hover:text-[#F2EEE5] hover:bg-[#161E15]/50"
                    }`}
                  >
                    {view.label}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#D6AD4D] transition-opacity ${
                        isSelected ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Flagship Product Details */}
            <div className="px-5 pt-4 pb-6 sm:p-7 lg:p-10 text-left flex-1 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-[#D6AD4D] font-semibold mb-1.5">
                    Primary Format
                  </span>
                  <h3 className="text-xl sm:text-2xl lg:text-[1.65rem] font-medium text-[#F2EEE5] tracking-[-0.015em] leading-snug">
                    Coconut-Shell Shisha Charcoal Cube Briquettes
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-[#B8B0A0] leading-[1.68]">
                  Uniformly compressed cube briquettes produced from Indonesian coconut shells, developed for international shisha distributors, wholesalers, and private-label brands.
                </p>

                <dl className="grid grid-cols-1 gap-3.5 pt-4 border-t border-[rgba(235,224,198,0.12)]">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[#B8B0A0] mb-0.5">
                      Raw Material
                    </dt>
                    <dd className="text-sm text-[#F2EEE5]">
                      Natural Indonesian coconut shells
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[#B8B0A0] mb-0.5">
                      Specifications &amp; Sizing
                    </dt>
                    <dd className="text-xs text-[#D6AD4D] font-medium">
                      [DIMENSIONS &amp; TECHNICAL SPECIFICATIONS PENDING CONFIRMATION]
                    </dd>
                  </div>
                </dl>

                <p className="text-xs text-[#B8B0A0] leading-[1.6] pt-3 border-t border-[rgba(235,224,198,0.1)]">
                  Custom manufacturing requirements and private-label packaging options can be discussed directly with our export desk.
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={onOpenWhatsApp}
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-semibold text-[#0A0C09] bg-[#D6AD4D] hover:bg-[#E4C472] transition-colors"
                >
                  Inquire About Cube Briquettes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
