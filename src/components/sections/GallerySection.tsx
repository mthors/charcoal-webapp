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
    id: "macro-texture",
    title: "Dense carbonized charcoal grain",
    category: "Material",
    imageSrc: "/images/gallery/charcoal-macro-texture.webp",
    gridClass: "md:col-span-8 aspect-[16/10]",
  },
  {
    id: "glowing-embers",
    title: "Steady heat dispersion and ember glow",
    category: "Combustion",
    imageSrc: "/images/gallery/glowing-embers-macro.webp",
    gridClass: "md:col-span-4 aspect-[4/5] md:aspect-auto",
  },
  {
    id: "black-texture",
    title: "Granular carbonized charcoal texture",
    category: "Forming",
    imageSrc: "/images/gallery/black-industrial-texture.webp",
    gridClass: "md:col-span-5 aspect-[4/3]",
  },
  {
    id: "pyrolysis-fire",
    title: "Controlled carbonization heat",
    category: "Kiln",
    imageSrc: "/images/gallery/kiln-fire.webp",
    gridClass: "md:col-span-7 aspect-[16/10]",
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
      aria-label="Material and Production Gallery"
      className="py-24 sm:py-32 lg:py-40 bg-[#080A07] border-t border-[rgba(224,215,184,0.1)]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <ScrollReveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 text-left"
          staggerSelector="[data-reveal]"
        >
          <div data-reveal className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.22em] font-semibold text-[#C5A34A] mb-4">
              Visual Study
            </p>
            <h2 className="text-[clamp(2rem,3.6vw,3.25rem)] font-medium tracking-[-0.02em] text-[#F2F0E8] leading-[1.12]">
              Texture, fire, and finished form.
            </h2>
          </div>
          <p data-reveal className="text-sm text-[#A8AA9D] max-w-sm leading-[1.65]">
            Select any frame to view full size. Provisional concept photography pending final factory assets.
          </p>
        </ScrollReveal>

        <ScrollReveal
          variant="scale-in"
          className="grid grid-cols-1 md:grid-cols-12 gap-5"
          staggerSelector="[data-gallery-item]"
          stagger={0.1}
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
              className={`group relative overflow-hidden rounded-[6px] bg-[#151B13] border border-[rgba(224,215,184,0.12)] text-left focus-visible:ring-2 focus-visible:ring-[#C5A34A] ${item.gridClass}`}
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
              <div className="absolute inset-0 bg-gradient-to-t from-[#080A07]/85 via-[#080A07]/15 to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5">
                <span className="block text-[11px] uppercase tracking-[0.18em] text-[#C5A34A] font-semibold mb-1">
                  {item.category}
                </span>
                <span className="block text-sm sm:text-base font-medium text-[#F2F0E8]">
                  {item.title}
                </span>
              </div>
            </button>
          ))}
        </ScrollReveal>
      </div>

      <ImageModal
        isOpen={Boolean(selectedImage)}
        imageSrc={selectedImage?.src || ""}
        imageAlt={selectedImage?.alt || ""}
        onClose={() => setSelectedImage(null)}
      />
    </section>
  );
};
