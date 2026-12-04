"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

interface ProductShape {
  id: string;
  name: string;
  shortLabel: string;
  category: string;
  application: string;
  summary: string;
  specStatus: string;
  imageSrc: string;
  imageAlt: string;
}

const productShapes: ProductShape[] = [
  {
    id: "cube",
    name: "Cube briquettes",
    shortLabel: "Cube",
    category: "Shisha",
    application: "Hookah bowls and heat management devices",
    summary:
      "Dense geometric cubes formed for steady heat and clean ash retention across extended sessions.",
    specStatus: "[DIMENSIONS & BURN SPECS PENDING CONFIRMATION]",
    imageSrc: "/images/products/product-cube-charcoal.webp",
    imageAlt:
      "Matte black isometric coconut charcoal briquette cubes stacked on dark slate",
  },
  {
    id: "hexagonal",
    name: "Hexagonal briquettes",
    shortLabel: "Hexagonal",
    category: "Barbecue",
    application: "Restaurant grills, yakitori, and culinary barbecue",
    summary:
      "Extruded hexagonal logs with a hollow center channel designed for steady airflow and sustained grilling heat.",
    specStatus: "[DIAMETER & LENGTH SPECS PENDING CONFIRMATION]",
    imageSrc: "/images/products/product-hexagonal-charcoal.webp",
    imageAlt:
      "Extruded hexagonal coconut charcoal briquette logs with hollow center holes",
  },
  {
    id: "finger",
    name: "Finger and Kaloud segments",
    shortLabel: "Finger / Kaloud",
    category: "Specialty Shisha",
    application: "Circular heat management devices",
    summary:
      "Curved and cylindrical formats shaped to sit flush inside round heat management chambers.",
    specStatus: "[SEGMENT SIZES PENDING CONFIRMATION]",
    imageSrc: "/images/products/product-finger-kaloud-charcoal.webp",
    imageAlt:
      "Curved Kaloud wedge segments and cylindrical finger coconut charcoal briquettes",
  },
  {
    id: "flat",
    name: "Flat tablet briquettes",
    shortLabel: "Flat Tablet",
    category: "Shisha",
    application: "Traditional foil setups and shorter sessions",
    summary:
      "Slim-profile briquettes engineered for faster ignition and stable placement on compact bowls.",
    specStatus: "[TABLET DIMENSIONS PENDING CONFIRMATION]",
    imageSrc: "/images/products/product-flat-tablet-charcoal.webp",
    imageAlt: "Slim flat tablet coconut charcoal briquettes arranged on dark mesh",
  },
  {
    id: "custom",
    name: "Custom OEM shapes",
    shortLabel: "Custom OEM",
    category: "Private Label",
    application: "Proprietary moulds and buyer-specified geometries",
    summary:
      "Bespoke extrusion dies and pressing profiles tailored to your brand's target market and packaging format.",
    specStatus: "[CUSTOM MOULD CAPABILITIES CONFIRMED ON INQUIRY]",
    imageSrc: "/images/products/product-custom-oem-charcoal.webp",
    imageAlt:
      "Assorted custom-moulded coconut charcoal briquette shapes on a sample tray",
  },
];

interface ProductsSectionProps {
  onOpenWhatsApp: () => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  onOpenWhatsApp,
}) => {
  const [selectedId, setSelectedId] = useState<string>("cube");
  const stageRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const activeShape =
    productShapes.find((item) => item.id === selectedId) ?? productShapes[0];

  // Smooth, quick GSAP image & copy transition when switching product shapes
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
      const img = stage.querySelector("[data-shape-img]");
      const copy = stage.querySelectorAll("[data-shape-copy]");

      if (img) {
        gsap.fromTo(
          img,
          { scale: isMobile ? 1.03 : 1.06, opacity: 0.45 },
          {
            scale: 1,
            opacity: 1,
            duration: isMobile ? 0.36 : 0.65,
            ease: "power2.out",
          }
        );
      }

      if (copy.length > 0) {
        gsap.fromTo(
          copy,
          { y: 8, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: isMobile ? 0.28 : 0.45,
            stagger: 0.04,
            ease: "power2.out",
          }
        );
      }
    }, stage);

    return () => ctx.revert();
  }, [selectedId]);

  const handleSelectShape = (
    shapeId: string,
    buttonEl?: HTMLButtonElement | null
  ) => {
    setSelectedId(shapeId);
    if (buttonEl) {
      buttonEl.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  };

  return (
    <section
      id="products"
      aria-label="Briquette Shapes and Manufacturing Capabilities"
      className="relative w-full bg-[#0A0C09] overflow-x-hidden border-t border-[rgba(235,224,198,0.12)]"
    >
      {/* A. Section Heading & Short Introduction */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-11 pb-4 lg:pt-20 lg:pb-8">
        <ScrollReveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-2 md:gap-4 text-left"
          staggerSelector="[data-reveal]"
        >
          <div data-reveal>
            <p className="text-xs uppercase tracking-[0.24em] font-semibold text-[#D6AD4D] mb-1.5 lg:mb-2">
              Shapes &amp; Capabilities
            </p>
            <h2 className="text-[clamp(1.75rem,3.6vw,3.25rem)] font-medium tracking-[-0.02em] text-[#F2EEE5] leading-[1.08]">
              Shaped to your market.
            </h2>
          </div>
          <p
            data-reveal
            className="text-sm sm:text-base text-[#B8B0A0] leading-[1.5] max-w-md"
          >
            Select a briquette format to inspect shape, structure, and application.
          </p>
        </ScrollReveal>

        {/* B. Mobile / Tablet Horizontal Scrollable Shape Chips */}
        <div className="lg:hidden mt-4 -mx-5 px-5 sm:-mx-8 sm:px-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div
            role="tablist"
            aria-label="Briquette shapes"
            className="inline-flex items-center gap-2 min-w-max pb-1"
          >
            {productShapes.map((shape) => {
              const isSelected = shape.id === selectedId;
              return (
                <button
                  key={shape.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`shape-panel-${shape.id}`}
                  id={`mobile-shape-tab-${shape.id}`}
                  onClick={(e) => handleSelectShape(shape.id, e.currentTarget)}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-sm tracking-wide transition-all shrink-0 ${
                    isSelected
                      ? "bg-[#D6AD4D] text-[#0A0C09] font-semibold shadow-[0_4px_16px_rgba(214,173,77,0.28)]"
                      : "bg-[#161E15] text-[#B8B0A0] border border-[rgba(235,224,198,0.16)] hover:text-[#F2EEE5] hover:border-[#D6AD4D]/50"
                  }`}
                >
                  {shape.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* C. Integrated Product Presentation (Mobile: unified framed card | Desktop: full-bleed 67/33 stage) */}
      <div className="px-4 pb-12 sm:px-8 sm:pb-16 lg:px-0 lg:pb-0">
        <div
          ref={stageRef}
          className="w-full grid grid-cols-1 lg:grid-cols-12 rounded-[8px] lg:rounded-none overflow-hidden border border-[rgba(235,224,198,0.16)] lg:border-x-0 lg:border-b-0 lg:border-t lg:border-[rgba(235,224,198,0.12)] bg-[#111711]"
        >
          {/* Selected Product Image */}
          <ScrollReveal
            variant="scale-in"
            className="lg:col-span-8 relative aspect-[16/10] lg:aspect-auto lg:min-h-[76vh] bg-[#0A0C09] overflow-hidden"
          >
            <div
              id={`shape-panel-${activeShape.id}`}
              role="tabpanel"
              aria-label={activeShape.name}
              className="w-full h-full relative"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                data-shape-img
                src={activeShape.imageSrc}
                alt={activeShape.imageAlt}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.opacity = "0";
                }}
                className="w-full h-full object-cover object-center will-change-transform"
              />
              {/* Seamless bottom blend into mobile copy */}
              <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-[#111711] via-transparent via-30% to-transparent pointer-events-none" />
              {/* Desktop-only bottom caption bar on the visual stage */}
              <div className="hidden lg:block absolute inset-0 bg-gradient-to-t from-[#0A0C09]/75 via-transparent via-32% to-transparent pointer-events-none" />
              <div className="hidden lg:flex absolute bottom-8 left-10 right-10 flex-wrap items-end justify-between gap-4">
                <div data-shape-copy className="text-left">
                  <span className="block text-[11px] uppercase tracking-[0.22em] text-[#D6AD4D] font-semibold mb-1">
                    {activeShape.category}
                  </span>
                  <h3 className="text-4xl font-medium text-[#F2EEE5] tracking-[-0.02em]">
                    {activeShape.name}
                  </h3>
                </div>
                <span
                  data-shape-copy
                  className="text-xs text-[#E5DFD2] bg-[#0A0C09]/70 backdrop-blur-sm border border-[rgba(235,224,198,0.18)] px-3.5 py-1.5 rounded-full"
                >
                  {activeShape.application}
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* Desktop Selector Rail + Integrated Details */}
          <div className="lg:col-span-4 bg-[#111711] lg:border-l border-[rgba(235,224,198,0.14)] flex flex-col justify-between">
            {/* Desktop-only Vertical Shape Selector Rail */}
            <div
              role="tablist"
              aria-label="Briquette shapes"
              className="hidden lg:block divide-y divide-[rgba(235,224,198,0.1)] border-b border-[rgba(235,224,198,0.12)]"
            >
              {productShapes.map((shape) => {
                const isSelected = shape.id === selectedId;
                return (
                  <button
                    key={shape.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`shape-panel-${shape.id}`}
                    id={`shape-tab-${shape.id}`}
                    onClick={() => setSelectedId(shape.id)}
                    className={`w-full min-h-[60px] px-8 py-4 flex items-center justify-between gap-4 text-left transition-colors relative ${
                      isSelected
                        ? "bg-[#161E15] text-[#F2EEE5]"
                        : "text-[#B8B0A0] hover:text-[#F2EEE5] hover:bg-[#161E15]/50"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-0 bottom-0 w-[3px] bg-[#D6AD4D] transition-opacity ${
                        isSelected ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <span className="text-base font-medium">{shape.name}</span>
                    <span
                      className={`text-[11px] uppercase tracking-[0.16em] shrink-0 ${
                        isSelected
                          ? "text-[#D6AD4D] font-semibold"
                          : "text-[#B8B0A0]"
                      }`}
                    >
                      {shape.category}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Product Details */}
            <div className="px-5 pt-4 pb-6 sm:p-7 lg:p-10 text-left flex-1 flex flex-col justify-between gap-5 lg:gap-6">
              <div className="space-y-3 lg:space-y-4">
                {/* Mobile-only Title & Category directly beneath image */}
                <div
                  data-shape-copy
                  className="lg:hidden flex items-baseline justify-between gap-3"
                >
                  <h3 className="text-xl sm:text-2xl font-medium text-[#F2EEE5] tracking-[-0.015em]">
                    {activeShape.name}
                  </h3>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#D6AD4D] font-semibold shrink-0">
                    {activeShape.category}
                  </span>
                </div>

                <p
                  data-shape-copy
                  className="text-sm sm:text-base text-[#B8B0A0] leading-[1.6]"
                >
                  {activeShape.summary}
                </p>

                <dl
                  data-shape-copy
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 pt-3 border-t border-[rgba(235,224,198,0.12)]"
                >
                  <div className="lg:hidden">
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[#B8B0A0] mb-0.5">
                      Intended Use
                    </dt>
                    <dd className="text-sm text-[#F2EEE5]">
                      {activeShape.application}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[#B8B0A0] mb-0.5">
                      Technical Parameters
                    </dt>
                    <dd className="text-xs text-[#D6AD4D] font-medium">
                      {activeShape.specStatus}
                    </dd>
                  </div>
                </dl>
              </div>

              <div>
                <button
                  type="button"
                  onClick={onOpenWhatsApp}
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-semibold text-[#0A0C09] bg-[#D6AD4D] hover:bg-[#E4C472] transition-colors"
                >
                  Request Shape &amp; Spec Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
