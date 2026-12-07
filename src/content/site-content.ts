import { siteConfig } from "@/config/site";

/**
 * Placeholder Content Structure
 * Following CONTENT_AND_ASSET_GUIDE.md and antislop guidelines:
 * - No em dashes (—) used in copy.
 * - All unconfirmed claims and company metrics are marked explicitly as placeholders.
 * - No fake testimonials, certifications, or statistics.
 */

export const siteContent = {
  hero: {
    eyebrow: "Indonesian Coconut Charcoal",
    title: "Pure Coconut Charcoal. Refined by Nature.",
    description:
      "Premium coconut shell charcoal, crafted with precision and consistency.",
    primaryCtaLabel: "Discuss Requirements on WhatsApp",
    secondaryCtaLabel: "View Flagship Product",
    status: "PLACEHOLDER",
  },

  about: {
    eyebrow: "About The Manufacturer",
    title: "Dedicated Production and Export Infrastructure",
    description: `${siteConfig.name} operates manufacturing facilities in Indonesia, producing charcoal briquettes from 100% natural coconut shells.`,
    highlights: [
      {
        label: "Raw Material",
        value: "100% Natural Coconut Shell",
        note: "Sustainably harvested raw material",
      },
      {
        label: "Production Focus",
        value: "Coconut-Shell Shisha Charcoal Cubes",
        note: "Primary export format for global distributors",
      },
      {
        label: "Export Markets",
        value: "[VERIFY EXPORT REGIONS]",
        note: "Supplying international distribution partners",
      },
    ],
    status: "PLACEHOLDER",
  },

  capabilities: {
    eyebrow: "Manufacturing Capabilities",
    title: "Custom Shapes and Technical Specifications",
    description:
      "We accommodate diverse buyer requirements through custom moulds, formulation calibration, and dedicated packaging lines.",
    status: "PLACEHOLDER",
  },

  oem: {
    eyebrow: "OEM and Private Label",
    title: "Comprehensive Private Label Packaging",
    description:
      "Complete packaging solutions from inner plastic lining to printed retail boxes and master cartons ready for container dispatch.",
    features: [
      "Custom inner bag and outer carton printing",
      "Retail box design adaptation (1kg, 2kg, 5kg, 10kg bulk)",
      "Moisture resistant protective inner wrap",
      "Full container load (FCL) palletized shipping",
    ],
    status: "PLACEHOLDER",
  },

  quality: {
    eyebrow: "Quality Assurance",
    title: "Rigorous Batch Testing and Laboratory Verification",
    description:
      "Every production run undergoes strict moisture, ash, and drop test verification to ensure steady export quality.",
    verificationNote: "[VERIFY CERTIFICATION: SHT / MSDS / SURVEYOR REPORT]",
    status: "PLACEHOLDER",
  },

  contact: {
    eyebrow: "LET'S WORK TOGETHER",
    title: "Ready to Build Your Charcoal Brand?",
    description:
      "Whether you're looking for a reliable manufacturing partner or exploring custom charcoal solutions, let's discuss how we can bring your vision to life.",
    ctaLabel: "Start a Conversation",
    status: "APPROVED",
  },
};
