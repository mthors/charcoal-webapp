/**
 * Project Type Definitions
 */

export interface ProductItem {
  id: string;
  name: string;
  shape: string;
  intendedUse: "shisha" | "bbq" | "industrial" | "custom";
  description: string;
  dimensions?: string;
  specifications?: {
    burnTime?: string;
    ashContent?: string;
    calorificValue?: string;
    moisture?: string;
  };
  imagePlaceholder: string;
  status: "APPROVED" | "NEEDS VERIFICATION" | "PLACEHOLDER";
}

export interface SectionContent {
  eyebrow?: string;
  title: string;
  description?: string;
  status: "APPROVED" | "NEEDS VERIFICATION" | "PLACEHOLDER";
}
