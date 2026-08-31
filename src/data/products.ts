export type Category = "men" | "women" | "unisex";
export type Material = "gold" | "silver" | "leather" | "beaded";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  material: Material;
  price: number;
  compareAtPrice?: number;
  description: string;
  details: string[];
  sizes: string[];
  isNew?: boolean;
  isBestseller?: boolean;
  /** Tailwind gradient classes used to render the product swatch. */
  swatch: string;
}

export const products: Product[] = [
  {
    id: "p1",
    slug: "aurum-chain",
    name: "Aurum Chain Bracelet",
    category: "unisex",
    material: "gold",
    price: 149,
    description:
      "A substantial curb-link chain in warm gold vermeil, equally at home layered or worn solo.",
    details: [
      "18k gold vermeil over sterling silver",
      "Lobster clasp closure",
      "Tarnish resistant, water safe",
    ],
    sizes: ["6.5\"", "7\"", "7.5\"", "8\""],
    isBestseller: true,
    swatch: "from-[#e8d7a8] via-[#b08d57] to-[#8f7143]",
  },
  {
    id: "p2",
    slug: "sterling-cuff",
    name: "Sterling Cuff",
    category: "men",
    material: "silver",
    price: 129,
    description:
      "A brushed sterling silver cuff with a clean, architectural silhouette for daily wear.",
    details: ["925 sterling silver", "Adjustable open cuff", "Brushed matte finish"],
    sizes: ["One Size"],
    isBestseller: true,
    swatch: "from-[#e9e9ec] via-[#b7b8bd] to-[#8a8b90]",
  },
  {
    id: "p3",
    slug: "black-leather-wrap",
    name: "Black Leather Wrap",
    category: "men",
    material: "leather",
    price: 59,
    description:
      "Triple-wrap Italian leather with a matte gunmetal magnetic clasp. Understated and rugged.",
    details: ["Genuine Italian leather", "Magnetic clasp", "Gunmetal hardware"],
    sizes: ["S", "M", "L"],
    swatch: "from-[#3a3733] via-[#211f1c] to-[#0e0d0b]",
  },
  {
    id: "p4",
    slug: "moonstone-beaded",
    name: "Moonstone Beaded Strand",
    category: "women",
    material: "beaded",
    price: 69,
    description:
      "Hand-strung moonstone beads on elastic cord, with a single gold-vermeil accent bead.",
    details: ["Natural moonstone", "Elastic stretch fit", "Gold vermeil accent"],
    sizes: ["S/M", "M/L"],
    isNew: true,
    swatch: "from-[#eef1f5] via-[#cfd6e0] to-[#a9b3c2]",
  },
  {
    id: "p5",
    slug: "rose-gold-bangle",
    name: "Rose Gold Bangle",
    category: "women",
    material: "gold",
    price: 119,
    description:
      "A slim, solid bangle in rose gold vermeil with a soft hammered texture that catches the light.",
    details: ["Rose gold vermeil", "Hammered texture", "Slip-on fit"],
    sizes: ["S", "M", "L"],
    isNew: true,
    swatch: "from-[#f2cfc4] via-[#d9a58f] to-[#b97e63]",
  },
  {
    id: "p6",
    slug: "onyx-bead-strand",
    name: "Onyx Bead Strand",
    category: "men",
    material: "beaded",
    price: 55,
    description:
      "Polished black onyx beads paired with a brushed steel logo bead for quiet contrast.",
    details: ["Natural onyx stone", "Brushed steel accent", "Elastic stretch fit"],
    sizes: ["S/M", "M/L"],
    swatch: "from-[#4a4a4c] via-[#212123] to-[#050506]",
  },
  {
    id: "p7",
    slug: "tennis-line",
    name: "Tennis Line Bracelet",
    category: "women",
    material: "silver",
    price: 189,
    compareAtPrice: 219,
    description:
      "A continuous line of lab-grown cubic zirconia set in rhodium-plated sterling silver.",
    details: ["Rhodium-plated 925 silver", "Lab-grown CZ stones", "Box clasp with safety latch"],
    sizes: ["6.5\"", "7\"", "7.5\""],
    isBestseller: true,
    swatch: "from-[#ffffff] via-[#dfe3ea] to-[#b9c0cc]",
  },
  {
    id: "p8",
    slug: "tan-leather-double",
    name: "Tan Leather Double Wrap",
    category: "unisex",
    material: "leather",
    price: 49,
    description:
      "Soft tan leather, double-wrapped with a brushed gold snap closure. Pairs well with everything.",
    details: ["Vegetable-tanned leather", "Brushed gold snap", "Adjustable length"],
    sizes: ["S", "M", "L"],
    swatch: "from-[#cba97c] via-[#a9824f] to-[#7c5d36]",
  },
  {
    id: "p9",
    slug: "signet-chain",
    name: "Signet Chain Bracelet",
    category: "men",
    material: "gold",
    price: 159,
    description:
      "A figaro-style gold chain finished with a hand-engravable signet plate.",
    details: ["18k gold vermeil", "Engravable plate", "Spring ring closure"],
    sizes: ["7\"", "7.5\"", "8\"", "8.5\""],
    swatch: "from-[#e6cf95] via-[#bd9750] to-[#8c6f37]",
  },
  {
    id: "p10",
    slug: "pearl-strand",
    name: "Freshwater Pearl Strand",
    category: "women",
    material: "beaded",
    price: 79,
    description:
      "Genuine freshwater pearls, hand-knotted with a delicate gold-filled clasp.",
    details: ["Freshwater pearls", "Hand-knotted silk cord", "Gold-filled clasp"],
    sizes: ["6.5\"", "7\""],
    isNew: true,
    swatch: "from-[#fbf6ee] via-[#eee0cb] to-[#d9c6a4]",
  },
  {
    id: "p11",
    slug: "gunmetal-id-chain",
    name: "Gunmetal ID Chain",
    category: "men",
    material: "silver",
    price: 99,
    description:
      "A weighty flat-link chain in matte gunmetal with an engravable ID tag.",
    details: ["Stainless steel, gunmetal PVD", "Engravable ID tag", "Toggle closure"],
    sizes: ["7.5\"", "8\"", "8.5\""],
    swatch: "from-[#5c5f66] via-[#33353b] to-[#16171a]",
  },
  {
    id: "p12",
    slug: "minimalist-bar",
    name: "Minimalist Bar Bracelet",
    category: "unisex",
    material: "silver",
    price: 89,
    description:
      "A fine box chain finished with a single polished sterling bar. Quietly refined.",
    details: ["925 sterling silver", "Polished bar detail", "Lobster clasp closure"],
    sizes: ["6.5\"", "7\"", "7.5\"", "8\""],
    swatch: "from-[#f1f2f4] via-[#c7cad0] to-[#9a9ea6]",
  },
];

export const materials: { id: Material; label: string }[] = [
  { id: "gold", label: "Gold" },
  { id: "silver", label: "Silver" },
  { id: "leather", label: "Leather" },
  { id: "beaded", label: "Beaded" },
];

export const categories: { id: Category; label: string }[] = [
  { id: "women", label: "Women" },
  { id: "men", label: "Men" },
  { id: "unisex", label: "Unisex" },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.material === product.material))
    .slice(0, limit);
}
