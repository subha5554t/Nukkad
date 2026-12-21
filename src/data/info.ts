export interface InfoPage {
  slug: string;
  title: string;
  intro: string;
  blocks: Array<{ heading: string; body: string }>;
}

export const INFO_PAGES: InfoPage[] = [
  {
    slug: "help",
    title: "Help centre",
    intro: "Quick answers about orders, delivery, payments and returns at Nukkad.",
    blocks: [
      {
        heading: "Order help",
        body: "You can add products to your bag, review them in the cart drawer and complete a three-step checkout. For this demonstration store, orders are confirmed on-screen with a sample order ID and no payment is collected.",
      },
      {
        heading: "Talk to a human",
        body: "Our support desk is available 24/7 in English and Hindi. Call 1800-120-4499 or email care@nukkad.in with your order ID and we will get back within one working day.",
      },
    ],
  },
  {
    slug: "track-order",
    title: "Track your order",
    intro: "Every Nukkad order gets a live status from the warehouse to your doorstep.",
    blocks: [
      {
        heading: "How tracking works",
        body: "Once an order is placed, you receive an order ID beginning with NKD. Enter that ID along with your registered mobile number on the tracking page to see the latest scan. This demo store does not connect to a logistics partner, so sample orders stay on the confirmation screen.",
      },
      {
        heading: "Delivery updates",
        body: "We send an SMS and WhatsApp update at dispatch, out-for-delivery and delivery. Most serviceable pincodes receive orders within 1–4 working days.",
      },
    ],
  },
  {
    slug: "returns",
    title: "7-day easy returns",
    intro: "Changed your mind? Most products can be returned within seven days of delivery.",
    blocks: [
      {
        heading: "How to request a return",
        body: "Open Help and share your order ID with our team, or call us on 1800-120-4499. We arrange a free doorstep pickup in serviceable pincodes and refund to the original payment method within 3–5 working days after quality check.",
      },
      {
        heading: "What is not eligible",
        body: "For hygiene and safety reasons, opened personal-care products, innerwear and customised items are not returnable unless they arrive damaged or defective. Size exchanges for apparel and footwear are free of cost.",
      },
    ],
  },
  {
    slug: "shipping",
    title: "Shipping rates & delivery",
    intro: "Simple, transparent delivery charges across 19,000+ Indian pincodes.",
    blocks: [
      {
        heading: "Delivery charges",
        body: "Orders of ₹499 and above ship free. Orders below ₹499 carry a flat delivery fee of ₹49. Cash on Delivery is available on eligible orders at no extra charge.",
      },
      {
        heading: "Dispatch times",
        body: "Orders placed before 6 PM on working days are dispatched the same day. Metro pincodes typically receive delivery the next day; other serviceable pincodes receive orders in 2–4 working days.",
      },
    ],
  },
  {
    slug: "about",
    title: "About Nukkad",
    intro: "Everything you need, from your nukkad — delivered across India.",
    blocks: [
      {
        heading: "Our idea",
        body: "Nukkad brings the trust of your neighbourhood store to a modern multi-category marketplace. We focus on genuine products, honest prices and delivery you can plan your day around.",
      },
      {
        heading: "What we sell",
        body: "Mobiles and electronics, laptops and tablets, fashion, footwear and watches, home and kitchen, beauty and personal care, everyday grocery and sports essentials — all in one place.",
      },
    ],
  },
  {
    slug: "sell-on-nukkad",
    title: "Sell on Nukkad",
    intro: "Partner with Nukkad and reach shoppers in 19,000+ pincodes.",
    blocks: [
      {
        heading: "Who can sell",
        body: "Authorised brand distributors, GST-registered businesses and local sellers with genuine inventory can apply. We verify every seller before their catalogue goes live.",
      },
      {
        heading: "Getting started",
        body: "Email partners@nukkad.in with your business name, GSTIN and the categories you sell. Our onboarding team typically responds within two working days.",
      },
    ],
  },
  {
    slug: "careers",
    title: "Careers at Nukkad",
    intro: "We are building a trust-first marketplace for everyday India.",
    blocks: [
      {
        heading: "Life at Nukkad",
        body: "We are a small, hands-on team across product, design, engineering, category and customer support. We care about clear thinking, honest feedback and shipping useful things quickly.",
      },
      {
        heading: "Open roles",
        body: "We hire across frontend engineering, design and category operations as we grow. Send your portfolio or résumé to careers@nukkad.in and tell us what you would like to improve at Nukkad.",
      },
    ],
  },
  {
    slug: "privacy-policy",
    title: "Privacy policy",
    intro: "We collect only what is needed to run your shopping experience.",
    blocks: [
      {
        heading: "What this demo stores",
        body: "This demonstration storefront keeps your bag and wishlist only in your own browser using local storage. An address you enter at checkout stays in memory for that visit and is never sent to a server. Clearing your browser storage removes the saved bag and wishlist completely.",
      },
      {
        heading: "Payments",
        body: "No real payment is processed. UPI, card and Cash on Delivery options are shown as a front-end preview and no card or bank credentials are collected or stored.",
      },
    ],
  },
  {
    slug: "contact",
    title: "Contact Nukkad",
    intro: "We are here around the clock, every day of the week.",
    blocks: [
      {
        heading: "Customer care",
        body: "Call 1800-120-4499 (toll-free) or email care@nukkad.in. Our team works 24/7, including Sundays and public holidays.",
      },
      {
        heading: "Registered office",
        body: "Nukkad Commerce Pvt. Ltd., 2nd Floor, 14B Park Street, Kolkata, West Bengal 700016. For press and partnerships, write to hello@nukkad.in.",
      },
    ],
  },
];

export const INFO_PAGE_MAP: Record<string, InfoPage> = INFO_PAGES.reduce(
  (map, page) => {
    map[page.slug] = page;
    return map;
  },
  {} as Record<string, InfoPage>,
);
