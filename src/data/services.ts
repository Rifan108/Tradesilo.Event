export interface ServiceItem {
  id: string;
  title: string;
  category: "decoration" | "sfx" | "production";
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  objectPosition?: string;
  enquiryKey: string;
}

export const DECORATION_SERVICES: ServiceItem[] = [
  {
    id: "wedding-decoration",
    title: "Wedding Decoration",
    category: "decoration",
    subtitle: "Grand Mandaps & Royal Floral Architecture",
    description:
      "Bespoke floral installations, luxury stage draping, crystal chandeliers, and immersive venue styling tailored to traditional and contemporary weddings.",
    highlights: [
      "Custom floral & chandelier canopies",
      "Entrance pathways & aisle artistry",
      "Indoor ballroom & outdoor garden setups",
    ],
    image: "/images/events/dec-wedding.webp",
    objectPosition: "object-center",
    enquiryKey: "Wedding Decoration",
  },
  {
    id: "haldi-decoration",
    title: "Haldi Decoration",
    category: "decoration",
    subtitle: "Sunlit Marigold & Festive Folk Elegance",
    description:
      "Vibrant marigold cascades, traditional brass accents, floral swings, and sunlit yellow backdrops designed for joyful daytime ceremonies.",
    highlights: [
      "Fresh marigold & jasmine backdrops",
      "Custom seating & floral photo corners",
      "Vibrant daytime colour curation",
    ],
    image: "/images/events/dec-haldi.webp",
    objectPosition: "object-center",
    enquiryKey: "Haldi Decoration",
  },
  {
    id: "birthday-decoration",
    title: "Birthday Decoration",
    category: "decoration",
    subtitle: "Bespoke Milestones & Curated Theme Styling",
    description:
      "Sophisticated balloon sculptures, illuminated marquees, dessert table styling, and custom theme backdrops for milestone birthdays.",
    highlights: [
      "Sculptural organic balloon arches",
      "Custom monogram & theme backdrops",
      "Cake & dessert stage styling",
    ],
    image: "/images/events/dec-birthday.webp",
    objectPosition: "object-center",
    enquiryKey: "Birthday Decoration",
  },
  {
    id: "customized-stage",
    title: "Customized Stage",
    category: "decoration",
    subtitle: "Architectural Centerpieces Built From Your Vision",
    description:
      "One-of-a-kind architectural stages combining layered florals, sculpted arches, bespoke lighting washes, and luxury lounge seating.",
    highlights: [
      "Tailored 3D stage concepts",
      "Premium royal seating & backdrops",
      "Synchronized ambient lighting",
    ],
    image: "/images/events/dec-stage.webp",
    objectPosition: "object-center",
    enquiryKey: "Customized Stage",
  },
  {
    id: "pre-wedding-decor",
    title: "Pre-Wedding Decor",
    category: "decoration",
    subtitle: "Intimate Mehendi, Sangeet & Sunset Styling",
    description:
      "Atmospheric lounges, fairy-lit canopies, bohemian seating, and thematic vignettes crafted for pre-wedding festivities.",
    highlights: [
      "Sangeet, Mehendi & sunset lounge themes",
      "Warm string lights & lantern walkways",
      "Custom photo-ready focal sets",
    ],
    image: "/images/events/dec-prewedding.webp",
    objectPosition: "object-center",
    enquiryKey: "Pre-Wedding Decor",
  },
  {
    id: "wedding-shoot",
    title: "Wedding Shoot",
    category: "decoration",
    subtitle: "Editorial Set Styling for Timeless Portraits",
    description:
      "Curated floral props, dramatic lighting rigs, and scenic portrait environments designed to elevate every wedding frame.",
    highlights: [
      "Editorial portrait sets & props",
      "Golden-hour & studio-lit backdrops",
      "Seamless coordination with photographers",
    ],
    image: "/images/events/dec-weddingshoot.webp",
    objectPosition: "object-[50%_20%]",
    enquiryKey: "Wedding & Birthday Shoot",
  },
  {
    id: "engagement-decoration",
    title: "Engagement Decoration",
    category: "decoration",
    subtitle: "Romantic Florals & Illuminated Ring Ceremonies",
    description:
      "Luxe floral arches, neon script focal signs, candlelit aisles, and refined reception tables for unforgettable engagements and proposals.",
    highlights: [
      "Statement floral rings & heart arches",
      "Candlelight & red-carpet pathways",
      "Intimate or grand banquet styling",
    ],
    image: "/images/events/dec-engagement.webp",
    objectPosition: "object-center",
    enquiryKey: "Engagement Decoration",
  },
  {
    id: "birthday-shoot",
    title: "Birthday Shoot",
    category: "decoration",
    subtitle: "Styled Portrait Sets for Every Milestone",
    description:
      "Playful yet refined editorial sets featuring custom props, floral frames, and studio lighting for memorable birthday portraits.",
    highlights: [
      "Custom milestone backdrop frames",
      "Thematic floral & balloon styling",
      "Child, teen & adult portrait sets",
    ],
    image: "/images/events/dec-birthdayshoot.webp",
    objectPosition: "object-center",
    enquiryKey: "Wedding & Birthday Shoot",
  },
  {
    id: "bride-to-be",
    title: "Bride-to-Be",
    category: "decoration",
    subtitle: "Chic Bridal Showers & Champagne Aesthetics",
    description:
      "Elegant pastel florals, bespoke table settings, custom signage, and celebratory lounges curated for unforgettable bridal gatherings.",
    highlights: [
      "Signature bridal lounge backdrops",
      "Boutique floral & candle centerpieces",
      "Curated photo-worthy party styling",
    ],
    image: "/images/events/dec-bridetobe.webp",
    objectPosition: "object-center",
    enquiryKey: "Bride-to-Be & Baby Shower",
  },
  {
    id: "baby-shower",
    title: "Baby Shower",
    category: "decoration",
    subtitle: "Soft Botanical Elegance & Warm Celebrations",
    description:
      "Thoughtfully styled pastel florals, whimsical welcome arches, and cozy family gathering setups celebrating new beginnings.",
    highlights: [
      "Custom botanical & pastel arches",
      "Welcome easels & dessert styling",
      "Warm, welcoming family seating",
    ],
    image: "/images/events/dec-babyshower.webp",
    objectPosition: "object-center",
    enquiryKey: "Bride-to-Be & Baby Shower",
  },
];

export const SFX_SERVICES: ServiceItem[] = [
  {
    id: "cold-pyro",
    title: "Cold Pyro",
    category: "sfx",
    subtitle: "Smokeless Golden Spark Fountains",
    description:
      "Synchronized indoor-safe spark fountains that frame grand couple entries, cake cuttings, and first dances in brilliant gold.",
    highlights: [
      "Low-heat, smokeless indoor-safe cues",
      "DMX synchronized multi-fountain arrays",
      "Ideal for stage entries & vows",
    ],
    image: "/images/events/sfx-cold-pyro.webp",
    objectPosition: "object-[50%_35%]",
    enquiryKey: "Cold Pyro & Low Fog",
  },
  {
    id: "low-fog",
    title: "Low Fog",
    category: "sfx",
    subtitle: "Dancing on Clouds Atmospheric Floor Mist",
    description:
      "Dense, chilled low-lying cloud blankets that hug the dance floor without rising, turning first dances into cinema.",
    highlights: [
      "Floor-hugging dry-ice cloud effect",
      "Zero haze interference with photography",
      "Perfect for couple dances & entries",
    ],
    image: "/images/events/sfx-low-fog.webp",
    objectPosition: "object-[50%_22%]",
    enquiryKey: "Cold Pyro & Low Fog",
  },
  {
    id: "foam-party",
    title: "Foam Party",
    category: "sfx",
    subtitle: "High-Energy Outdoor Celebration Cannons",
    description:
      "High-output celebration foam cannons delivering exhilarating daytime and evening party energy with skin-safe solutions.",
    highlights: [
      "Hypoallergenic high-volume foam output",
      "Dedicated operator & safety management",
      "Paired seamlessly with DJ lighting",
    ],
    image: "/images/events/sfx-foam-party.webp",
    objectPosition: "object-center",
    enquiryKey: "Foam Party & Laser Light",
  },
  {
    id: "laser-light",
    title: "Laser Light",
    category: "sfx",
    subtitle: "Architectural Concert Beams & Night Shows",
    description:
      "Precision multi-beam laser arrays and kinetic light choreography transforming sangeets, receptions, and after-parties.",
    highlights: [
      "Synchronized musical beam choreography",
      "Custom monogram & sky projections",
      "Full lighting rig & technician crew",
    ],
    image: "/images/events/sfx-laser-light.webp",
    objectPosition: "object-center",
    enquiryKey: "Foam Party & Laser Light",
  },
  {
    id: "fog-bubble",
    title: "Fog Bubble",
    category: "sfx",
    subtitle: "Iridescent Mist-Filled Dream Bubbles",
    description:
      "Luminous bubbles infused with cool mist that burst gently into miniature clouds across walkways and stage entries.",
    highlights: [
      "Surreal mist-filled floating spheres",
      "Enchanting under warm stage spotlights",
      "Safe for indoor & outdoor venues",
    ],
    image: "/images/events/sfx-fog-bubble.webp",
    objectPosition: "object-center",
    enquiryKey: "Pyro Gun, Paper Blast & Bubbles",
  },
  {
    id: "pyro-gun",
    title: "Pyro Gun",
    category: "sfx",
    subtitle: "Handheld Golden Spark & Celebration Blasts",
    description:
      "Choreographed handheld golden spark projectors delivering dramatic celebratory highlights during DJ sets and grand entrances.",
    highlights: [
      "Trained SFX crew operation",
      "Instant dramatic burst on musical drops",
      "High-impact visual stage moments",
    ],
    image: "/images/events/sfx-pyro-gun.webp",
    objectPosition: "object-center",
    enquiryKey: "Pyro Gun, Paper Blast & Bubbles",
  },
  {
    id: "paper-blast",
    title: "Paper Blast",
    category: "sfx",
    subtitle: "CO2 Confetti & Metallic Foil Showers",
    description:
      "Powerful synchronized confetti cannons showering gold foil, metallic ribbons, or fresh petals across peak celebration moments.",
    highlights: [
      "Gold metallic & custom petal options",
      "High-altitude multi-cannon spread",
      "Timed to vows, entrances & finales",
    ],
    image: "/images/events/sfx-paper-blast.webp",
    objectPosition: "object-center",
    enquiryKey: "Pyro Gun, Paper Blast & Bubbles",
  },
  {
    id: "butterfly",
    title: "Butterfly",
    category: "sfx",
    subtitle: "Luminous Butterfly Effect & Floral Reveals",
    description:
      "Signature fluttering butterfly effect installations and illuminated reveals adding fairytale wonder to bridal entrances.",
    highlights: [
      "Signature golden butterfly reveal",
      "Poetic visual framing for couple entries",
      "Custom lighting & stage integration",
    ],
    image: "/images/events/sfx-butterfly.webp",
    objectPosition: "object-center",
    enquiryKey: "Butterfly Effect",
  },
  {
    id: "smoke-bubble",
    title: "Smoke Bubble",
    category: "sfx",
    subtitle: "Atmospheric Smoke-Capped Stage Spheres",
    description:
      "Dramatic smoke-infused bubbles designed for moody evening receptions, dramatic portraits, and immersive sangeet floors.",
    highlights: [
      "Dense white-smoke bubble bursts",
      "Photogenic atmospheric contrast",
      "Precision flow & timing control",
    ],
    image: "/images/events/sfx-smoke-bubble.webp",
    objectPosition: "object-center",
    enquiryKey: "Pyro Gun, Paper Blast & Bubbles",
  },
];

export const PRODUCTION_SERVICES: ServiceItem[] = [
  {
    id: "prod-sfx",
    title: "SFX",
    category: "production",
    subtitle: "Complete Special Effects Direction",
    description:
      "End-to-end special effects engineering spanning Cold Pyro, Low Fog, Laser shows, Confetti Blasts, and atmospheric effects.",
    highlights: [
      "Cue-by-cue show timing & direction",
      "Certified technicians on site",
    ],
    image: "/images/events/prod-sfx.webp",
    objectPosition: "object-center",
    enquiryKey: "Cold Pyro & Low Fog",
  },
  {
    id: "prod-live-food-counters",
    title: "Live Food Counters",
    category: "production",
    subtitle: "Interactive Culinary Hospitality",
    description:
      "Sizzling live food stations serving freshly grilled Chicken Shawai, Arabic Shawarma, Broasted Chicken, Crispy Fries, Full Mutton, and complete event menus.",
    highlights: [
      "Freshly prepared live on venue",
      "Hygienic & experienced culinary team",
    ],
    image: "/images/events/prod-live-food.webp",
    objectPosition: "object-[50%_25%]",
    enquiryKey: "Live Food Counters",
  },
  {
    id: "prod-stage-decoration",
    title: "Stage Decoration",
    category: "production",
    subtitle: "Showstopping Structural Staging",
    description:
      "Full structural staging, multi-layered floral backdrops, luxury drapery, and architectural focal designs for weddings and galas.",
    highlights: [
      "Bespoke stage fabrication & florals",
      "Integrated spotlighting & seating",
    ],
    image: "/images/events/prod-stage-decor.webp",
    objectPosition: "object-center",
    enquiryKey: "Customized Stage",
  },
  {
    id: "prod-welcome-juice",
    title: "Welcome Juice",
    category: "production",
    subtitle: "Artisanal Refreshment & Guest Reception",
    description:
      "Fresh Lime, Mint Lime, Watermelon, Pineapple, and Mango welcome drinks served chilled to greet guests in style.",
    highlights: [
      "Fresh seasonal fruits & mocktails",
      "Styled beverage service stations",
    ],
    image: "/images/events/prod-welcome-juice.webp",
    objectPosition: "object-center",
    enquiryKey: "Welcome Juice",
  },
  {
    id: "prod-grooming",
    title: "Grooming",
    category: "production",
    subtitle: "Refined Groom Styling & Finishing Touches",
    description:
      "Dedicated grooming and styling support ensuring the groom and key hosts look sharp, camera-ready, and composed.",
    highlights: [
      "Tailored event-day grooming care",
      "Outfit & pre-entry styling prep",
    ],
    image: "/images/events/prod-grooming.webp",
    objectPosition: "object-[50%_20%]",
    enquiryKey: "Grooming & Styling",
  },
  {
    id: "prod-muttipat",
    title: "Muttipat",
    category: "production",
    subtitle: "Authentic Malabar Cultural Percussion",
    description:
      "Vibrant traditional Muttipat ensembles bringing rhythmic celebration, heritage charm, and authentic cultural joy to Kerala and Karnataka weddings.",
    highlights: [
      "Traditional live percussion performers",
      "Authentic cultural procession energy",
    ],
    image: "/images/events/prod-muttipat.webp",
    objectPosition: "object-center",
    enquiryKey: "Muttipat",
  },
  {
    id: "prod-foam-party",
    title: "Foam Party",
    category: "production",
    subtitle: "Full Party Zone Production",
    description:
      "Complete foam party arena setup with high-output cannons, perimeter styling, sound integration, and crowd-safe operation.",
    highlights: [
      "Turnkey foam arena & equipment",
      "Safe, vibrant party atmosphere",
    ],
    image: "/images/events/prod-foam.webp",
    objectPosition: "object-center",
    enquiryKey: "Foam Party & Laser Light",
  },
  {
    id: "prod-drone-shoot",
    title: "Drone Shoot",
    category: "production",
    subtitle: "4K Aerial Wedding & Venue Cinematography",
    description:
      "Sweeping aerial 4K cinematography capturing grand baraat processions, heritage venues, coastal landscapes, and outdoor receptions.",
    highlights: [
      "Licensed aerial cinema pilots",
      "Smooth stabilized 4K aerial reels",
    ],
    image: "/images/events/prod-drone.webp",
    objectPosition: "object-center",
    enquiryKey: "Drone Shoot",
  },
  {
    id: "prod-photo-video",
    title: "Photo & Videography",
    category: "production",
    subtitle: "Cinematic Films & Editorial Still Stories",
    description:
      "Dedicated candid photographers, gimbal cinematographers, and storytelling editors preserving every tear, smile, and spark.",
    highlights: [
      "Candid stills & stabilized cinema films",
      "Same-day highlights & full edits",
    ],
    image: "/images/events/prod-photo-video.webp",
    objectPosition: "object-[50%_20%]",
    enquiryKey: "Photo & Videography",
  },
];

export const OFFICIAL_COLLATERAL = [
  {
    id: "poster-decoration",
    title: "Event Decoration Portfolio",
    subtitle: "Crafting Beautiful Moments — You Dream It, We Decorate It",
    image: "/images/references/poster-decoration.jpg",
    tag: "Decoration",
  },
  {
    id: "poster-sfx",
    title: "Special Effects Showcase",
    subtitle: "Cold Pyro, Low Fog, Foam Party, Laser Light & Atmospheric FX",
    image: "/images/references/poster-sfx.jpg",
    tag: "Special Effects",
  },
  {
    id: "poster-food-counters",
    title: "Live Food Counters Menu",
    subtitle: "Taste the Moment, Celebrate the Flavour!",
    image: "/images/references/poster-food-counters.jpg",
    tag: "Live Counters",
  },
  {
    id: "poster-live-events-menu",
    title: "Complete Live Events Menu",
    subtitle: "Welcome Drinks, Starters, Biryani, Mandi, Breads, Curries & Chinese",
    image: "/images/references/poster-live-events-menu.jpg",
    tag: "Full Event Menu",
  },
  {
    id: "poster-all-services",
    title: "All Under One Roof Production",
    subtitle: "Complete Event Production, Grooming, Muttipat & Cinema",
    image: "/images/references/poster-all-services.jpg",
    tag: "Production",
  },
  {
    id: "business-card",
    title: "Official Tradesilo Brand Card",
    subtitle: "Dream • Plan • Celebrate — Scan & Connect",
    image: "/images/references/business-card.jpg",
    tag: "Brand Identity",
  },
  {
    id: "official-logo-ivory",
    title: "Official TRADESILO Emblem",
    subtitle: "Original Gold Brand Identity Lockup",
    image: "/images/references/official-logo-ivory.jpg",
    tag: "Official Logo",
  },
] as const;
