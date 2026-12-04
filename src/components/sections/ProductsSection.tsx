"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

interface ProductShape {
  id: string;
  name: string;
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
    category: "Shisha",
    application: "Hookah bowls and heat management devices",
    summary:
      "Dense geometric cubes formed for steady heat and clean ash retention across extended sessions.",
    specStatus: "[DIMENSIONS & BURN SPECS PENDING CONFIRMATION]",
    imageSrc: "/images/products/product-cube-charcoal.webp",
    imageAlt: "Matte black isometric coconut charcoal briquette cubes stacked on dark slate",
  },
  {
    id: "hexagonal",
    name: "Hexagonal briquettes",
    category: "Barbecue",
    application: "Restaurant grills, yakitori, and culinary barbecue",
    summary:
      "Extruded hexagonal logs with a hollow center channel designed for steady airflow and sustained grilling heat.",
    specStatus: "[DIAMETER & LENGTH SPECS PENDING CONFIRMATION]",
    imageSrc: "/images/products/product-hexagonal-charcoal.webp",
    imageAlt: "Extruded hexagonal coconut charcoal briquette logs with hollow center holes",
  },
  {
    id: "finger",
    name: "Finger and Kaloud segments",
    category: "Specialty Shisha",
    application: "Circular heat management devices",
    summary:
      "Curved and cylindrical formats shaped to sit flush inside round heat management chambers.",
    specStatus: "[SEGMENT SIZES PENDING CONFIRMATION]",
    imageSrc: "/images/products/product-finger-kaloud-charcoal.webp",
    imageAlt: "Curved Kaloud wedge segments and cylindrical finger coconut charcoal briquettes",
  },
  {
    id: "flat",
    name: "Flat tablet briquettes",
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
    category: "Private Label",
    application: "Proprietary moulds and buyer-specified geometries",
    summary:
      "Bespoke extrusion dies and pressing profiles tailored to your brand's target market and packaging format.",
    specStatus: "[CUSTOM MOULD CAPABILITIES CONFIRMED ON INQUIRY]",
    imageSrc: "/images/products/product-custom-oem-charcoal.webp",
    imageAlt: "Assorted custom-moulded coconut charcoal briquette shapes on a sample tray",
  },
];

interface ProductsSectionProps {
  onOpenWhatsApp: () => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  onOpenWhatsApp,
}) => {
  const [selectedId, setSelectedId] = useState<string>("cube");
  const panelRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const activeShape =
    productShapes.find((item) => item.id === selectedId) ?? productShapes[0];

  // Smooth GSAP panel crossfade when switching product shapes
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const panel = panelRef.current;
    if (!panel) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const img = panel.querySelector("[data-shape-img]");
      const copy = panel.querySelectorAll("[data-shape-copy]");

      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.05, opacity: 0.45 },
          { scale: 1, opacity: 1, duration: 0.65, ease: "power2.out" }
        );
      }

      if (copy.length > 0) {
        gsap.fromTo(
          copy,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: "power2.out" }
        );
      }
    }, panel);

    return () => ctx.revert();
  }, [selectedId]);

  return (
    <section
      id="products"
      aria-label="Briquette Shapes and Manufacturing Capabilities"
      className="py-24 sm:py-32 lg:py-40 bg-[#10150F] border-t border-[rgba(224,215,184,0.1)]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Alternating Split-Screen: Text & Shape Selector Left / Large Visual Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Heading + Editorial Shape Selector */}
          <ScrollReveal
            className="lg:col-span-5 text-left"
            staggerSelector="[data-reveal]"
          >
            <p
              data-reveal
              className="text-xs uppercase tracking-[0.22em] font-semibold text-[#C5A34A] mb-5"
            >
              Shapes &amp; Capabilities
            </p>

            <h2
              data-reveal
              className="text-[clamp(2rem,3.6vw,3.25rem)] font-medium tracking-[-0.02em] text-[#F2F0E8] leading-[1.12] mb-5"
            >
              Shaped to your market.
            </h2>

            <p
              data-reveal
              className="text-base text-[#A8AA9D] leading-[1.7] mb-10"
            >
              Standard shisha and barbecue formats alongside custom extrusion moulds for private-label partners.
            </p>

            {/* Vertical Editorial Tab List */}
            <div
              data-reveal
              role="tablist"
              aria-label="Briquette shapes"
              className="border-t border-[rgba(224,215,184,0.14)]"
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
                    className={`w-full min-h-[56px] py-4 px-3 -mx-3 rounded-[4px] border-b border-[rgba(224,215,184,0.12)] flex items-center justify-between gap-4 text-left transition-colors ${
                      isSelected
                        ? "bg-[#151B13] text-[#F2F0E8]"
                        : "text-[#A8AA9D] hover:text-[#F2F0E8] hover:bg-[#151B13]/45"
                    }`}
                  >
                    <span className="text-base font-medium">{shape.name}</span>
                    <span
                      className={`text-xs uppercase tracking-[0.16em] shrink-0 ${
                        isSelected ? "text-[#C5A34A]" : "text-[#A8AA9D]"
                      }`}
                    >
                      {shape.category}
                    </span>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Right Column: Large Active Visual + Concise Details */}
          <ScrollReveal variant="scale-in" className="lg:col-span-7" delay={0.08}>
            <div
              ref={panelRef}
              id={`shape-panel-${activeShape.id}`}
              role="tabpanel"
              aria-labelledby={`shape-tab-${activeShape.id}`}
              className="bg-[#151B13] border border-[rgba(224,215,184,0.14)] rounded-[6px] overflow-hidden"
            >
              <div className="relative aspect-[16/10] bg-[#080A07] overflow-hidden">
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#151B13] via-transparent to-transparent pointer-events-none" />
              </div>

              <div className="p-6 sm:p-10 text-left">
                <p
                  data-shape-copy
                  className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C5A34A] mb-2"
                >
                  {activeShape.category}
                </p>

                <h3
                  data-shape-copy
                  className="text-2xl sm:text-3xl font-medium text-[#F2F0E8] tracking-[-0.015em] mb-4"
                >
                  {activeShape.name}
                </h3>

                <p
                  data-shape-copy
                  className="text-base text-[#A8AA9D] leading-[1.7] mb-7 max-w-2xl"
                >
                  {activeShape.summary}
                </p>

                <dl
                  data-shape-copy
                  className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-[rgba(224,215,184,0.12)] mb-8"
                >
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[#A8AA9D] mb-1">
                      Intended Use
                    </dt>
                    <dd className="text-sm text-[#F2F0E8]">
                      {activeShape.application}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[#A8AA9D] mb-1">
                      Technical Parameters
                    </dt>
                    <dd className="text-xs text-[#C5A34A] font-medium">
                      {activeShape.specStatus}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={onOpenWhatsApp}
                  className="min-h-[48px] inline-flex items-center justify-center px-7 py-3 rounded-full text-sm font-semibold text-[#080A07] bg-[#C5A34A] hover:bg-[#D8BD75] transition-colors"
                >
                  Request Shape &amp; Spec Details
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
