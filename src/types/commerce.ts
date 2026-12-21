export type CategorySlug =
  | "mobiles"
  | "laptops-tablets"
  | "fashion"
  | "footwear-watches"
  | "home-kitchen"
  | "beauty"
  | "grocery"
  | "sports";

export type StorefrontSlug = "grocery" | "beauty" | "kitchen" | "fashion";

export type ProductGroup = "mobiles" | "fashion" | "home" | "beauty";

export type CustomizerTemplate = "apparel" | "mug" | "package";

export type Model3DType = "headphones" | "phone" | "laptop" | "watch" | "bottle" | "mug" | "box";

export type ProductTag = "deal" | "bestseller" | "new";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductOption {
  name: string;
  values: string[];
}

export interface ProductReview {
  name: string;
  city: string;
  rating: number;
  title: string;
  quote: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  category: CategorySlug;
  subcategory: string;
  brand: string;
  price: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  stock: number;
  image: string;
  hoverImage?: string;
  gallery: string[];
  description: string;
  highlights: string[];
  specs: ProductSpec[];
  options: ProductOption[];
  group: ProductGroup;
  tags: ProductTag[];
  customizerTemplate: CustomizerTemplate;
  model3d: Model3DType;
  freeDeliveryEligible: boolean;
  emiEligible: boolean;
  popularity: number;
  createdAt: string;
  reviews?: ProductReview[];
}

export interface CartCustomization {
  id: string;
  template: CustomizerTemplate;
  preview: string;
  note: string;
  text: string;
}

export interface CartItem {
  id: string;
  productId: string;
  slug: string;
  title: string;
  image: string;
  variant: string;
  price: number;
  mrp: number;
  quantity: number;
  maxQuantity: number;
  customization?: CartCustomization;
}

export interface AddToCartInput {
  product: Product;
  variant?: string;
  quantity?: number;
  customization?: CartCustomization;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  label: string;
  tagline: string;
  description: string;
  image: string;
  heroImage: string;
  storefrontPath?: string;
  subcategories: string[];
}

export interface Storefront {
  slug: StorefrontSlug;
  name: string;
  navLabel: string;
  category: CategorySlug;
  eyebrow: string;
  title: string;
  description: string;
  trustLabel: string;
  sectionTitle: string;
  image: string;
  imageAlt: string;
  productIds: string[];
}

export interface Offer {
  id: string;
  eyebrow: string;
  title: string;
  detail: string;
  icon: "upi" | "emi" | "first-order";
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  city: string;
  initials: string;
  rating: number;
}

export interface TrustFeature {
  id: string;
  title: string;
  description: string;
  icon: "verified" | "returns" | "secure" | "support";
}

export type SortOption = "featured" | "price-asc" | "price-desc" | "rating" | "discount";

export type PriceRangeId = "under-5000" | "5000-20000" | "above-20000";

export interface FilterState {
  subcategories: string[];
  brands: string[];
  priceRange: PriceRangeId | null;
  minRating: number | null;
  minDiscount: number | null;
  freeDeliveryOnly: boolean;
  emiOnly: boolean;
}

export interface ShowcaseBlock {
  id: string;
  title: string;
  href: string;
  eyebrow: string;
  featureTitle: string;
  featureSubtitle: string;
  featureImage: string;
  featureAlt: string;
  productIds: string[];
}
