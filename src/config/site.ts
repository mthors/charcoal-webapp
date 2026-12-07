/**
 * Central Site Configuration
 * Defined per TECHNICAL_ARCHITECTURE.md and CONTENT_AND_ASSET_GUIDE.md.
 * All brand facts and contact details remain placeholders until owner confirmation.
 */

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  location: string;
  language: string;
  contact: {
    whatsappNumber: string; // Digits only, international format without + or spaces
    defaultMessage: string;
    email?: string;
  };
  navigation: Array<{
    name: string;
    href: string;
  }>;
  social: Array<{
    name: string;
    href: string;
  }>;
}

export const siteConfig: SiteConfig = {
  // Provisional public-facing brand name (not a finalized legal entity name).
  // Update this single value to rename the brand across header, footer, metadata, and sections.
  name: "Carboras Charcoal",
  tagline: "Indonesian Coconut-Shell Shisha Charcoal Manufacturer",
  description:
    "Carboras Charcoal manufactures coconut-shell shisha charcoal cube briquettes in Sidoarjo, Jawa Timur, Indonesia for international B2B distributors, wholesalers, and OEM private-label brands.",
  // Public-facing regional location only; update here once management confirms exact business address.
  location: "Sidoarjo, Jawa Timur, Indonesia",
  language: "en",
  contact: {
    // WhatsApp number must be verified digits only before rendering a live contact link.
    whatsappNumber: "", // Owner must supply international digits only (e.g., 6281234567890)
    defaultMessage:
      "Hello, I would like to discuss your coconut-shell shisha charcoal cube briquettes and OEM options.",
  },
  navigation: [
    { name: "About", href: "#about" },
    { name: "Capabilities", href: "#capabilities" },
    { name: "Products", href: "#products" },
    { name: "OEM & Packaging", href: "#oem" },
    { name: "Quality", href: "#quality" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ],
  social: [],
};

/**
 * Validates and constructs the official wa.me deep link.
 * Returns null if the phone number is unconfigured or invalid,
 * preventing fake or dead links from being rendered.
 */
export function getWhatsAppUrl(
  phone: string = siteConfig.contact.whatsappNumber,
  message: string = siteConfig.contact.defaultMessage
): string | null {
  const cleanDigits = phone.replace(/\D/g, "");
  if (!cleanDigits || cleanDigits.length < 8) {
    return null;
  }
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${cleanDigits}${encodedText ? `?text=${encodedText}` : ""}`;
}
