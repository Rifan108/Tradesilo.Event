export const BRAND = {
  name: "TRADESILO EVENT PLANNERS",
  shortName: "TRADESILO",
  tagline: "WE CREATE MOMENTS, YOU CHERISH FOREVER.",
  altHeadline: "YOUR SPECIAL DAY. OUR PASSION.",
  cardMotto: "DREAM . PLAN . CELEBRATE",
  decorMotto: "YOU DREAM IT, WE DECORATE IT",
  phones: [
    { display: "72049 51392", raw: "+917204951392", wa: "917204951392" },
  ],
  email: "tradesilo271@gmail.com",
  instagramHandle: "@trade_eves",
  instagramUrl: "https://www.instagram.com/trade_eves/",
  locations: ["Karnataka", "Kerala"],
  whatsappPrefill:
    "Hello Tradesilo! I am interested in planning an event. I would like to know more about your services.",
  get whatsappUrl() {
    return `https://wa.me/${this.phones[0].wa}?text=${encodeURIComponent(this.whatsappPrefill)}`;
  },
  copyright: "© 2026 TRADESILO EVENT PLANNERS. ALL RIGHTS RESERVED.",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#hero", id: "hero" },
  { label: "About", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Experiences", href: "#experiences", id: "experiences" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Food Counters", href: "#food-counters", id: "food-counters" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export const ABOUT_PILLARS = [
  {
    number: "01",
    title: "CREATIVE EXCELLENCE",
    description: "Unique concepts and thoughtfully designed celebrations.",
  },
  {
    number: "02",
    title: "PROFESSIONAL EXECUTION",
    description:
      "An experienced team committed to delivering memorable experiences.",
  },
  {
    number: "03",
    title: "COMPLETE EVENT EXPERIENCES",
    description: "Multiple event services brought together under one roof.",
  },
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    id: "premium-decoration",
    title: "Premium Decoration",
    description:
      "Bespoke floral installations, draped stages, and architectural lighting tailored to your venue.",
    icon: "Sparkles",
  },
  {
    id: "expert-team",
    title: "Expert Team",
    description:
      "Seasoned planners, florists, SFX technicians, and culinary crews working in harmony.",
    icon: "Users",
  },
  {
    id: "creative-design",
    title: "Creative Design",
    description:
      "Original mood boards and spatial concepts crafted uniquely around your celebration story.",
    icon: "Palette",
  },
  {
    id: "on-time-delivery",
    title: "On-Time Delivery",
    description:
      "Disciplined production schedules ensuring every stage, counter, and cue is ready ahead of guests.",
    icon: "Clock",
  },
  {
    id: "affordable-packages",
    title: "Affordable Packages",
    description:
      "Thoughtfully structured packages delivering luxury visual impact with transparent value.",
    icon: "BadgeCheck",
  },
  {
    id: "customized-experiences",
    title: "Customized Experiences",
    description:
      "Flexible combinations of decor, SFX, photography, and live food counters under one roof.",
    icon: "SlidersHorizontal",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "SHARE YOUR VISION",
    description: "Tell us about your event and expectations.",
  },
  {
    step: "02",
    title: "PLAN & DESIGN",
    description: "We discuss ideas and create an event concept.",
  },
  {
    step: "03",
    title: "CUSTOMIZE YOUR EXPERIENCE",
    description: "Choose the services that suit your occasion.",
  },
  {
    step: "04",
    title: "EVENT EXECUTION",
    description: "Our team brings the planned experience to life.",
  },
  {
    step: "05",
    title: "MAKE MEMORIES",
    description: "Enjoy your celebration and unforgettable moments.",
  },
] as const;

export const SERVICE_LOCATIONS = [
  {
    region: "KARNATAKA",
    tagline: "Grand Heritage Venues, Garden Estates & Urban Celebrations",
    description:
      "Full-scale event decoration, cinematic special effects, production, photography, and live culinary counters delivered seamlessly across Karnataka.",
    highlights: [
      "Royal Mandap & Stage Production",
      "Indoor Ballroom & Outdoor Lawn Setups",
      "Full SFX & Live Food Counter Crews",
    ],
  },
  {
    region: "KERALA",
    tagline: "Coastal Elegance, Cultural Traditions & Intimate Luxury",
    description:
      "Art-directed weddings, traditional festivities including Muttipat, welcome hospitality, and curated celebration experiences across Kerala.",
    highlights: [
      "Traditional & Contemporary Floral Styling",
      "Cultural Entertainment & Atmospheric Effects",
      "End-to-End Destination Event Management",
    ],
  },
] as const;
