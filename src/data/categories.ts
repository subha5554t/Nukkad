import type { Category, CategorySlug, Storefront, StorefrontSlug } from "@/types/commerce";

export const CATEGORIES: Category[] = [
  {
    slug: "mobiles",
    name: "Mobiles & electronics",
    label: "Mobiles",
    tagline: "5G phones, audio & everyday tech",
    description:
      "Genuine 5G smartphones, noise-cancelling audio and daily-use electronics with brand warranty.",
    image: "/images/dept-mobiles.webp",
    heroImage: "/images/banner-5g.webp",
    subcategories: ["5G Smartphones", "Headphones & audio", "Power banks & speakers"],
  },
  {
    slug: "laptops-tablets",
    name: "Laptops & tablets",
    label: "Laptops & Tablets",
    tagline: "Work, study & streaming essentials",
    description:
      "Everyday laptops, FHD tablets and water-resistant backpacks built for work, classes and everything in between.",
    image: "/images/dept-laptops.webp",
    heroImage: "/images/banner-tech.webp",
    subcategories: ["Laptops", "Tablets", "Bags & accessories"],
  },
  {
    slug: "fashion",
    name: "Fashion",
    label: "Fashion",
    tagline: "Breathable cottons & everyday classics",
    description:
      "Tailored cotton shirts, easy kurtas, stretch denim and polarised sunglasses for every day of the week.",
    image: "/images/dept-fashion.webp",
    heroImage: "/images/banner-fashion.webp",
    storefrontPath: "/fashion",
    subcategories: ["Cotton shirts", "Ethnic wear", "Denim", "Sunglasses"],
  },
  {
    slug: "footwear-watches",
    name: "Footwear & watches",
    label: "Footwear & Watches",
    tagline: "Cushioned sneakers & timeless watches",
    description:
      "Cushioned running sneakers, classic leather-strap watches and AMOLED smartwatches for every step of the day.",
    image: "/images/dept-footwear.webp",
    heroImage: "/images/sneakers-running.webp",
    subcategories: ["Sneakers", "Watches", "Smartwatches"],
  },
  {
    slug: "home-kitchen",
    name: "Home & kitchen",
    label: "Home & Kitchen",
    tagline: "Built for Indian kitchens & dining",
    description:
      "Stoneware dinner sets, tri-ply cookware, borosilicate jars and stainless steel appliances made for daily Indian cooking.",
    image: "/images/dept-home.webp",
    heroImage: "/images/banner-kitchen.webp",
    storefrontPath: "/kitchen",
    subcategories: ["Dinnerware", "Cookware", "Appliances", "Storage"],
  },
  {
    slug: "beauty",
    name: "Beauty & personal care",
    label: "Beauty & Skincare",
    tagline: "Gentle, proven formulas",
    description:
      "Vitamin C serums, SPF 50 sunscreens, barrier creams and grooming essentials from authorised brands.",
    image: "/images/dept-beauty.webp",
    heroImage: "/images/banner-beauty.webp",
    storefrontPath: "/beauty",
    subcategories: ["Skincare", "Hair & grooming"],
  },
  {
    slug: "grocery",
    name: "Grocery & pantry",
    label: "Grocery",
    tagline: "Fresh staples from your nukkad",
    description:
      "Aged basmati, cold-pressed oils, whole spices and Assam tea at honest everyday prices.",
    image: "/images/dept-grocery.webp",
    heroImage: "/images/hero-grocery.webp",
    storefrontPath: "/grocery",
    subcategories: ["Rice & staples", "Tea & beverages", "Oils & dry fruits"],
  },
  {
    slug: "sports",
    name: "Sports & fitness",
    label: "Sports",
    tagline: "Yoga mats, hydration & daily movement",
    description:
      "Anti-slip yoga mats and insulated steel bottles for home workouts, studio classes and everything in between.",
    image: "/images/dept-sports.webp",
    heroImage: "/images/dept-sports.webp",
    subcategories: ["Yoga & mats", "Hydration"],
  },
];

export const CATEGORY_MAP: Record<CategorySlug, Category> = CATEGORIES.reduce(
  (map, category) => {
    map[category.slug] = category;
    return map;
  },
  {} as Record<CategorySlug, Category>,
);

export function getCategory(slug: string): Category | undefined {
  return CATEGORY_MAP[slug as CategorySlug];
}

export const STOREFRONTS: Storefront[] = [
  {
    slug: "grocery",
    name: "Nukkad Pantry & Grocery",
    navLabel: "Nukkad Pantry & Grocery",
    category: "grocery",
    eyebrow: "Pantry & daily essentials",
    title: "Fresh staples from your nukkad, delivered daily.",
    description:
      "Aged basmati, cold-pressed oils, whole spices, and Assam tea at honest everyday prices.",
    trustLabel: "Free delivery above ₹499",
    sectionTitle: "Pantry & daily essentials",
    image: "/images/hero-grocery.webp",
    imageAlt: "Indian kitchen pantry staples arranged on a wooden counter",
    productIds: [
      "premium-basmati-rice-5kg",
      "kachi-ghani-mustard-oil-1l",
      "assam-ctc-loose-leaf-tea-500g",
      "whole-raw-california-almonds-500g",
    ],
  },
  {
    slug: "beauty",
    name: "Nukkad Beauty & Skincare",
    navLabel: "Nukkad Beauty & Skincare",
    category: "beauty",
    eyebrow: "Daily skincare essentials",
    title: "Beauty & skincare under ₹499",
    description:
      "Vitamin C serums, SPF 50 sunscreens, and barrier creams sourced directly from authorised brands.",
    trustLabel: "Batch-verified expiry dates",
    sectionTitle: "Daily skincare essentials",
    image: "/images/banner-beauty.webp",
    imageAlt: "Skincare dropper bottle on a stone ledge in soft daylight",
    productIds: [
      "vitamin-c-face-serum-30ml",
      "spf-50-matte-sunscreen-50g",
      "gentle-foaming-face-cleanser-150ml",
      "ceramide-barrier-night-cream-50g",
    ],
  },
  {
    slug: "kitchen",
    name: "Nukkad Home & Kitchen",
    navLabel: "Nukkad Home & Kitchen",
    category: "home-kitchen",
    eyebrow: "Cookware, dining & storage",
    title: "Built for Indian kitchens & dining.",
    description:
      "Stoneware dinner sets, seasoned cookware, borosilicate jars, and stainless steel appliances.",
    trustLabel: "Damage-free replacement guarantee",
    sectionTitle: "Cookware, dining & storage",
    image: "/images/banner-dining.webp",
    imageAlt: "Dining table set with ceramic dinnerware",
    productIds: [
      "ceramic-dinner-set-18-pc",
      "tri-ply-stainless-steel-kadhai-2-5l",
      "stainless-steel-electric-kettle-1-5l",
      "borosilicate-glass-jars-set-of-4",
    ],
  },
  {
    slug: "fashion",
    name: "Nukkad Fashion, Footwear & Watches",
    navLabel: "Nukkad Fashion, Footwear & Watches",
    category: "fashion",
    eyebrow: "Trending in fashion & footwear",
    title: "Breathable cottons & everyday classics.",
    description:
      "Tailored cotton shirts, linen kurtas, cushioned sneakers, and timeless analog watches.",
    trustLabel: "Easy 7-day size exchange",
    sectionTitle: "Trending in fashion & footwear",
    image: "/images/banner-fashion.webp",
    imageAlt: "Breathable cotton shirts in soft natural light",
    productIds: [
      "mens-classic-cotton-shirt",
      "pure-cotton-straight-kurta",
      "everyday-cushioned-running-sneakers",
      "classic-leather-strap-wristwatch",
    ],
  },
];

export const STOREFRONT_MAP: Record<StorefrontSlug, Storefront> = STOREFRONTS.reduce(
  (map, storefront) => {
    map[storefront.slug] = storefront;
    return map;
  },
  {} as Record<StorefrontSlug, Storefront>,
);

export const DEPARTMENT_TILES: Array<{
  slug: CategorySlug;
  label: string;
  href: string;
  image: string;
}> = [
  { slug: "mobiles", label: "Mobiles", href: "/category/mobiles", image: "/images/dept-mobiles.webp" },
  {
    slug: "laptops-tablets",
    label: "Laptops & Tablets",
    href: "/category/laptops-tablets",
    image: "/images/dept-laptops.webp",
  },
  { slug: "fashion", label: "Fashion", href: "/fashion", image: "/images/dept-fashion.webp" },
  {
    slug: "footwear-watches",
    label: "Footwear & Watches",
    href: "/category/footwear-watches",
    image: "/images/dept-footwear.webp",
  },
  { slug: "home-kitchen", label: "Home & Kitchen", href: "/kitchen", image: "/images/dept-home.webp" },
  { slug: "beauty", label: "Beauty & Skincare", href: "/beauty", image: "/images/dept-beauty.webp" },
  { slug: "grocery", label: "Grocery", href: "/grocery", image: "/images/dept-grocery.webp" },
  { slug: "sports", label: "Sports", href: "/category/sports", image: "/images/dept-sports.webp" },
];

export const MEGA_MENU_GROUPS: Array<{
  heading: string;
  href: string;
  links: Array<{ label: string; href: string }>;
}> = [
  {
    heading: "Electronics",
    href: "/category/mobiles",
    links: [
      { label: "5G smartphones", href: "/search?q=smartphone" },
      { label: "Everyday laptops", href: "/search?q=laptop" },
      { label: "Headphones & audio", href: "/search?q=headphones" },
      { label: "Smartwatches", href: "/search?q=smartwatch" },
    ],
  },
  {
    heading: "Fashion",
    href: "/fashion",
    links: [
      { label: "Cotton shirts", href: "/search?q=shirt" },
      { label: "Casual sneakers", href: "/search?q=sneakers" },
      { label: "Analog watches", href: "/search?q=watch" },
      { label: "Ethnic kurtas", href: "/search?q=kurta" },
    ],
  },
  {
    heading: "Home & kitchen",
    href: "/kitchen",
    links: [
      { label: "Ceramic dinnerware", href: "/search?q=dinner+set" },
      { label: "Electric kettles", href: "/search?q=kettle" },
      { label: "Cookware", href: "/search?q=kadhai" },
      { label: "Daily grocery & rice", href: "/grocery" },
    ],
  },
  {
    heading: "Beauty & sports",
    href: "/beauty",
    links: [
      { label: "Vitamin C serums", href: "/search?q=vitamin+c" },
      { label: "Daily sunscreens", href: "/search?q=sunscreen" },
      { label: "Yoga mats & fitness", href: "/search?q=yoga+mat" },
      { label: "Bottles & hydration", href: "/search?q=bottle" },
    ],
  },
];
