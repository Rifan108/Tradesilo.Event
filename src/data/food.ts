export interface FoodCounterItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  objectPosition?: string;
}

export interface EventMenuCategory {
  id: string;
  title: string;
  accent: "cream" | "orange" | "espresso" | "ivory";
  items: string[];
}

export const FOOD_COUNTERS: FoodCounterItem[] = [
  {
    id: "chicken-shawai",
    name: "CHICKEN SHAWAI",
    tagline: "Juicy. Tender. Perfectly Roasted.",
    description:
      "Whole marinated birds slow-rotated over open flame until the skin blisters golden and aromatic Arabic spices lock in tender, juicy flavour.",
    image: "/images/food/chicken-shawai.webp",
    objectPosition: "object-center",
  },
  {
    id: "chicken-shawarma",
    name: "CHICKEN SHAWARMA",
    tagline: "Authentic Taste. Arabic Style.",
    description:
      "Carved fresh off rotating vertical spits and wrapped to order in warm flatbread with crisp vegetables, pickles, and signature garlic toum.",
    image: "/images/food/chicken-shawarma.webp",
    objectPosition: "object-center",
  },
  {
    id: "broasted-chicken",
    name: "BROASTED CHICKEN",
    tagline: "Crispy Outside. Juicy Inside.",
    description:
      "Pressure-fried to golden perfection right at your event counter—delivering an unmistakable crunch paired with succulent, spiced meat.",
    image: "/images/food/broasted-chicken.webp",
    objectPosition: "object-center",
  },
  {
    id: "french-fries",
    name: "FRENCH FRIES",
    tagline: "Crispy. Hot. Irresistible.",
    description:
      "Golden hand-cut batches fried fresh in small waves and served piping hot with signature seasonings and artisan dipping sauces.",
    image: "/images/food/french-fries.webp",
    objectPosition: "object-center",
  },
  {
    id: "full-mutton",
    name: "FULL MUTTON",
    tagline: "Rich Flavour. Traditional Taste.",
    description:
      "Slow-cooked traditional celebration mutton finished live with roasted whole spices, tender cuts, and rich heritage aromas.",
    image: "/images/food/full-mutton.webp",
    objectPosition: "object-center",
  },
];

export const LIVE_EVENTS_MENU_CATEGORIES: EventMenuCategory[] = [
  {
    id: "welcome-drinks",
    title: "Welcome Drinks",
    accent: "cream",
    items: [
      "Fresh Lime",
      "Mint Lime",
      "Watermelon Juice",
      "Pineapple Juice",
      "Mango Juice",
    ],
  },
  {
    id: "bread-counter",
    title: "Bread Counter",
    accent: "cream",
    items: [
      "Kerala Parotta",
      "Pathiri",
      "Appam",
      "Kalthappam",
      "Ari Pathiri",
      "Neer Dosa",
    ],
  },
  {
    id: "soup",
    title: "Soup & Salads",
    accent: "orange",
    items: [
      "Cream of Mushroom Soup",
      "Russian Salad",
      "Green Salad",
      "Sweet Corn Soup",
      "Chicken Soup",
      "Mutton Soup",
    ],
  },
  {
    id: "rice-counter",
    title: "Rice Counter",
    accent: "orange",
    items: [
      "Mutton Biryani",
      "Chicken Dum Biryani",
      "Veg Biryani",
      "Ghee Rice",
      "Boiled Rice",
      "Chicken Mandi",
      "Mutton Mandi",
    ],
  },
  {
    id: "special-dishes",
    title: "Special Dishes",
    accent: "espresso",
    items: [
      "Malai Tikka",
      "Chicken Tikka",
      "Chicken Ghee Roast",
      "Mutton Ghee Roast",
      "Anjal Tawa Fry",
      "Mutton Chaps",
      "Beef Pepper Fry",
      "Chilli Chicken",
      "Prawns Fry",
    ],
  },
  {
    id: "curry-counter",
    title: "Curry Counter",
    accent: "espresso",
    items: [
      "Butter Chicken",
      "Chicken Curry",
      "Mutton Curry",
      "Fish Curry",
      "Paneer Kurma",
      "Vegetable Kurma",
    ],
  },
  {
    id: "starters",
    title: "Starters",
    accent: "ivory",
    items: [
      "Chicken Lollipop",
      "Chicken Kebab",
      "Paneer Tikka",
      "Crispy Baby Corn",
    ],
  },
  {
    id: "chinese-counter",
    title: "Chinese Counter",
    accent: "ivory",
    items: [
      "Chicken Fried Rice",
      "Veg Fried Rice",
      "Chicken Noodles",
      "Veg Noodles",
      "Chicken Manchurian",
      "Gobi Manchurian",
    ],
  },
];

export const FOOD_TRUST_BADGES = [
  "Premium Quality",
  "Live Counters",
  "Fresh Ingredients",
  "Experienced Team",
  "Hygienic & Safe",
] as const;
