import { ProductItem } from "@/types";

/**
 * Product & Capability Data Placeholders
 * Note: Specifications and dimensions are marked as pending owner verification.
 * No fabricated measurements or performance claims are included.
 */

export const productPlaceholders: ProductItem[] = [
  {
    id: "cube-shisha",
    name: "[CUBE BRIQUETTE - SHISHA]",
    shape: "Cube (Standard 25mm / 26mm / 27mm pending confirmation)",
    intendedUse: "shisha",
    description:
      "High density coconut charcoal cubes engineered for uniform heat distribution and minimal ash residue.",
    imagePlaceholder: "/images/products/product-cube-charcoal.webp",
    status: "PLACEHOLDER",
  },
  {
    id: "hexagonal-bbq",
    name: "[HEXAGONAL BRIQUETTE - BBQ]",
    shape: "Hexagonal with center air hole",
    intendedUse: "bbq",
    description:
      "Consistent high temperature output suitable for grilling and restaurant culinary use.",
    imagePlaceholder: "/images/products/product-hexagonal-charcoal.webp",
    status: "PLACEHOLDER",
  },
  {
    id: "finger-kaloud",
    name: "[FINGER / KALOUD BRIQUETTE]",
    shape: "Segmented circle / finger segments",
    intendedUse: "shisha",
    description:
      "Form-fitting briquettes tailored for heat management devices and specialty shisha setups.",
    imagePlaceholder: "/images/products/product-finger-kaloud-charcoal.webp",
    status: "PLACEHOLDER",
  },
  {
    id: "custom-shapes",
    name: "[CUSTOM BRIQUETTE SHAPES]",
    shape: "Custom OEM extrusion",
    intendedUse: "custom",
    description:
      "Tailored mould and extrusion options manufactured to client specific dimensions and density targets.",
    imagePlaceholder: "/images/products/product-custom-oem-charcoal.webp",
    status: "PLACEHOLDER",
  },
];
