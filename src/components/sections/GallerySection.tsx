"use client";

import React, { useState } from "react";
import { ImageModal } from "@/components/ui/ImageModal";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageSrc: string;
  gridClass: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: "cube-macro",
    title: "Dense coconut-shell charcoal cube texture",
    category: "Cube Macro",
    imageSrc: "/images/gallery/gallery-cube-macro.webp",
    gridClass:
      "col-span-2 aspect-[16/10] md:col-span-7 md:aspect-auto md:h-[380px] lg:h-[520px]",
  },
  {
    id: "shisha-bowl",
    title: "Shisha bowl and heated cube application",
    category: "Shisha Application",
    imageSrc: "/images/gallery/gallery-shisha-bowl.webp",
    gridClass:
      "col-span-1 aspect-[4/3] md:col-span-5 md:aspect-auto md:h-[380px] lg:h-[520px]",
  },
  {
    id: "coconut-carbon",
    title: "From coconut shell to precision cube briquettes",
    category: "Raw Material",
    imageSrc: "/images/gallery/gallery-coconut-carbon.webp",
    gridClass:
      "col-span-1 aspect-[4/3] md:col-span-5 md:aspect-auto md:h-[340px] lg:h-[460px]",
  },
  {
    id: "cube-presentation",
    title: "Uniform black cube geometry and finish",
    category: "Product Presentation",
    imageSrc: "/images/products/product-cube-charcoal.webp",
    gridClass:
      "col-span-2 aspect-[16/10] md:col-span-7 md:aspect-auto md:h-[340px] lg:h-[460px]",
  },
];

export const GallerySection: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  return (
    <section
      id="gallery"
      aria-label="Shisha Charcoal Visual Gallery"
      className="w-full bg-[#0A0C09] overflow-hidden border-t border-[rgba(235,224,198,0.12)]"
    >
      {/* Compact Header Strip */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-6 lg:pt-20 lg:pb-8">
        <ScrollReveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-2.5 md:gap-4 text-left"
          staggerSelector="[data-reveal]"
        >
          <div data-reveal>
            <p className="text-xs uppercase tracking-[0.24em] font-semibold text-[#D6AD4D] mb-2">
              Visual Study
            </p>
            <h2 className="text-[clamp(1.75rem,3.6vw,3.25rem)] font-medium tracking-[-0.02em] text-[#F2EEE5] leading-[1.08]">
              Coconut carbon, cube geometry, and shisha heat.
            </h2>
          </div>
          <p data-reveal className="text-sm text-[#B8B0A0] max-w-sm leading-[1.55]">
            Select any frame to inspect full size. Conceptual studio visuals pending final company photography.
          </p>
        </ScrollReveal>
      </div>

      {/* Mobile: balanced 2-col magazine mosaic | Tablet & Desktop: edge-to-edge editorial wall */}
      <ScrollReveal
        variant="scale-in"
        className="w-full grid grid-cols-2 md:grid-cols-12 gap-1.5 sm:gap-2 px-1.5 sm:px-2 pb-2"
        staggerSelector="[data-gallery-item]"
        stagger={0.09}
      >
        {galleryItems.map((item) => (
          <button
            key={item.id}
            type="button"
            data-gallery-item
            onClick={() =>
              setSelectedImage({ src: item.imageSrc, alt: item.title })
            }
            aria-label={`View full size: ${item.title}`}
            className={`group relative overflow-hidden bg-[#161E15] text-left focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D6AD4D] ${item.gridClass}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.imageSrc}
              alt={item.title}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.opacity = "0";
              }}
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C09]/85 via-transparent via-40% to-transparent" />

            <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5">
              <span className="block text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#D6AD4D] font-semibold mb-0.5 sm:mb-1">
                {item.category}
              </span>
              <span className="block text-xs sm:text-base lg:text-lg font-medium text-[#F2EEE5] leading-snug">
                {item.title}
              </span>
            </div>
          </button>
        ))}
      </ScrollReveal>

      <ImageModal
        isOpen={Boolean(selectedImage)}
        imageSrc={selectedImage?.src || ""}
        imageAlt={selectedImage?.alt || ""}
        onClose={() => setSelectedImage(null)}
      />
    </section>
  );
};
