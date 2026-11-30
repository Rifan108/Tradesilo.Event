export type GalleryCategory =
  | "ALL"
  | "WEDDINGS"
  | "DECORATION"
  | "CELEBRATIONS"
  | "SFX"
  | "FOOD COUNTERS";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "ALL">;
  caption: string;
  image: string;
  aspect: "tall" | "wide" | "square";
  objectPosition?: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "ALL",
  "WEDDINGS",
  "DECORATION",
  "CELEBRATIONS",
  "SFX",
  "FOOD COUNTERS",
];

// Every gallery item uses a completely distinct, non-duplicated photograph
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Royal Mandap & Floral Stage",
    category: "WEDDINGS",
    caption: "Radiant red and gold draped outdoor wedding stage.",
    image: "/images/events/gal-mandap-red.webp",
    aspect: "wide",
    objectPosition: "object-center",
  },
  {
    id: "gal-2",
    title: "Wedding Entrance Walkway",
    category: "WEDDINGS",
    caption: "Illuminated aerial light canopy welcoming guests down the aisle.",
    image: "/images/events/gal-wedding-entrance.webp",
    aspect: "wide",
    objectPosition: "object-center",
  },
  {
    id: "gal-3",
    title: "Sunlit Marigold Haldi Setup",
    category: "DECORATION",
    caption: "Vibrant marigold floral garlands curated for daytime Haldi festivities.",
    image: "/images/events/gal-marigold-haldi.webp",
    aspect: "tall",
    objectPosition: "object-center",
  },
  {
    id: "gal-4",
    title: "Traditional Kerala Mandapam",
    category: "WEDDINGS",
    caption: "Carved heritage wedding mandapam layered with lush floral canopies.",
    image: "/images/events/gal-traditional-mandap.webp",
    aspect: "square",
    objectPosition: "object-center",
  },
  {
    id: "gal-5",
    title: "Grand Outdoor Reception Tent",
    category: "DECORATION",
    caption: "Expansive marquee banquet styling for evening wedding receptions.",
    image: "/images/events/gal-reception-tent.webp",
    aspect: "wide",
    objectPosition: "object-center",
  },
  {
    id: "gal-6",
    title: "Night Sparkler Fireworks",
    category: "SFX",
    caption: "High-intensity golden spark celebrations lighting up the night sky.",
    image: "/images/events/gal-sparkler-night.webp",
    aspect: "wide",
    objectPosition: "object-center",
  },
  {
    id: "gal-7",
    title: "Architectural Laser Concert Rig",
    category: "SFX",
    caption: "Precision synchronized golden laser beams for sangeets and after-parties.",
    image: "/images/events/gal-laser-concert.webp",
    aspect: "wide",
    objectPosition: "object-center",
  },
  {
    id: "gal-8",
    title: "Milestone Birthday Balloon Stage",
    category: "CELEBRATIONS",
    caption: "Sculpted luxury balloon architecture and custom milestone styling.",
    image: "/images/events/gal-birthday-stage.webp",
    aspect: "tall",
    objectPosition: "object-center",
  },
  {
    id: "gal-9",
    title: "Luxury Banquet Reception Hall",
    category: "DECORATION",
    caption: "Tailored floral centerpieces and golden atmospheric banquet lighting.",
    image: "/images/events/gal-reception-hall.webp",
    aspect: "square",
    objectPosition: "object-center",
  },
  {
    id: "gal-10",
    title: "Warm Lantern Evening Walkway",
    category: "DECORATION",
    caption: "Warm glowing brass lanterns lining evening celebration entrances.",
    image: "/images/events/gal-lantern-lights.webp",
    aspect: "wide",
    objectPosition: "object-center",
  },
  {
    id: "gal-11",
    title: "Celebration Cake & Candlelight",
    category: "CELEBRATIONS",
    caption: "Tiered luxury celebration cakes framed by warm sparklers and candlelight.",
    image: "/images/events/gal-cake-celebration.webp",
    aspect: "wide",
    objectPosition: "object-center",
  },
  {
    id: "gal-12",
    title: "Live Culinary Mandi & Roast Platter",
    category: "FOOD COUNTERS",
    caption: "Aromatic live hospitality platters crafted fresh for wedding guests.",
    image: "/images/events/gal-food-mandi.webp",
    aspect: "wide",
    objectPosition: "object-center",
  },
  {
    id: "gal-13",
    title: "Bespoke Event Catering Line",
    category: "FOOD COUNTERS",
    caption: "Curated culinary stations and hygienic live guest service.",
    image: "/images/events/gal-food-catering.webp",
    aspect: "wide",
    objectPosition: "object-center",
  },
  {
    id: "gal-14",
    title: "Groom Garland & Heritage Ceremony",
    category: "WEDDINGS",
    caption: "Candid editorial wedding photography capturing timeless rituals.",
    image: "/images/events/gal-sehra-wedding.webp",
    aspect: "square",
    objectPosition: "object-center",
  },
  {
    id: "gal-15",
    title: "Special Effects Portfolio",
    category: "SFX",
    caption: "Cold pyro, low fog, laser light, foam party, and butterfly reveals.",
    image: "/images/references/poster-sfx.jpg",
    aspect: "tall",
    objectPosition: "object-top",
  },
  {
    id: "gal-16",
    title: "Tradesilo Decoration Showcase",
    category: "DECORATION",
    caption: "Official Tradesilo curation — weddings, proposals, and sparkler dances.",
    image: "/images/references/poster-decoration.jpg",
    aspect: "tall",
    objectPosition: "object-top",
  },
];
