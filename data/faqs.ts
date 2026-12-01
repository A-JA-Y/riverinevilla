/**
 * The Embassy Riverine FAQ pages: one page per buyer question, each at the site
 * root (/<slug>) like the guides, not under /blogs. Their copy is taken word for
 * word from the "Embassy Riverine FAQ Answers" content docs, one Google Doc per
 * question.
 *
 * This is the light catalogue: the question, its menu label and its topic. The
 * header and footer menus read it (so it carries no images or SEO copy, keeping
 * the header bundle small), and so do the /faqs hub and the page route.
 * data/faqPages.ts has each page's SEO copy, short answer and photos, and
 * content/faqs/<slug>.mdx the rest of its copy.
 *
 * To add a question: an entry here, its entry in data/faqPages.ts and its copy
 * at content/faqs/<slug>.mdx. The route, menus, hub and sitemap pick it up.
 */

export type FaqCategoryId = "location" | "villas" | "price" | "legal" | "township" | "compare";

export type FaqCategory = {
  id: FaqCategoryId;
  /** Section title on /faqs, and the group heading in the menus. */
  label: string;
  /** One line under the title on /faqs. */
  description: string;
};

export type FaqEntry = {
  /** The page URL is /<slug>, at the site root. */
  slug: string;
  /** The question, word for word from its doc: the page's H1. */
  question: string;
  /** Short label for the menus. */
  nav: string;
  category: FaqCategoryId;
};

/** The /faqs hub. */
export const FAQ_HUB = "/faqs";

/** Topic order here is the order of the menus and the /faqs sections. */
export const faqCategories: FaqCategory[] = [
  {
    id: "location",
    label: "Location & Connectivity",
    description: "Where the project is, how far the airport is and how you get around.",
  },
  {
    id: "villas",
    label: "Villas & Master Plan",
    description: "The villa count, floor plans, carpet area, amenities, parking, the stream and the master plan.",
  },
  {
    id: "price",
    label: "Price & Buying",
    description: "Prices, the booking amount, home loans, the buying process, site visits, downloads and photos.",
  },
  {
    id: "legal",
    label: "RERA & Possession",
    description: "The RERA number, the title, the possession date and where construction stands.",
  },
  {
    id: "township",
    label: "Township & Developer",
    description: "Embassy Origins, Embassy Knowledge Park, the apartments next door and the group behind it.",
  },
  {
    id: "compare",
    label: "Comparisons & Investment",
    description: "How Embassy Riverine compares with other projects, what reviews exist and whether it is a good investment.",
  },
];

/** Grouped by topic, in reading order within each topic. */
export const faqEntries: FaqEntry[] = [
  // Location & Connectivity
  {
    slug: "where-is-embassy-riverine-located",
    question: "Where is Embassy Riverine located?",
    nav: "Where is Embassy Riverine?",
    category: "location",
  },
  {
    slug: "where-is-tharahunise-how-far-from-bangalore-airport",
    question: "Where is Tharahunise, and how far is it from Bangalore airport?",
    nav: "How far is the airport?",
    category: "location",
  },
  {
    slug: "public-transport-near-embassy-riverine",
    question: "Is public transport easily available near Embassy Riverine?",
    nav: "Is there public transport?",
    category: "location",
  },
  {
    slug: "where-is-embassy-knowledge-park-is-it-in-devanahalli",
    question: "Where is Embassy Knowledge Park, and is it in Devanahalli?",
    nav: "Is it in Devanahalli?",
    category: "location",
  },
  // Villas & Master Plan
  {
    slug: "how-many-villas-are-there-in-embassy-riverine",
    question: "How many villas are there, and what is the density?",
    nav: "How many villas are there?",
    category: "villas",
  },
  {
    slug: "what-are-the-floor-plans-of-embassy-riverine",
    question: "What are the floor plans of Embassy Riverine?",
    nav: "What are the floor plans?",
    category: "villas",
  },
  {
    slug: "what-is-the-embassy-riverine-carpet-area",
    question: "What is the Embassy Riverine carpet area?",
    nav: "What is the carpet area?",
    category: "villas",
  },
  {
    slug: "what-amenities-does-embassy-riverine-offer",
    question: "What amenities does Embassy Riverine offer?",
    nav: "What amenities are there?",
    category: "villas",
  },
  {
    slug: "does-embassy-riverine-have-covered-car-parking",
    question: "Does Embassy Riverine have covered car parking?",
    nav: "Is the car parking covered?",
    category: "villas",
  },
  {
    slug: "are-embassy-riverine-villas-waterfront",
    question: "Are these waterfront villas?",
    nav: "Are these waterfront villas?",
    category: "villas",
  },
  {
    slug: "what-is-the-master-plan-of-embassy-riverine",
    question: "What is the master plan of Embassy Riverine, Embassy Origins and Embassy Knowledge Park?",
    nav: "What is the master plan?",
    category: "villas",
  },
  // Price & Buying
  {
    slug: "what-is-the-embassy-riverine-price",
    question: "What is the Embassy Riverine price?",
    nav: "What is the price?",
    category: "price",
  },
  {
    slug: "embassy-riverine-booking-amount-and-payment-plan",
    question: "What is the Embassy Riverine booking amount and payment plan?",
    nav: "What is the booking amount?",
    category: "price",
  },
  {
    slug: "embassy-riverine-bank-loan-approved-banks",
    question: "Is a bank loan available for Embassy Riverine, and which banks approve it?",
    nav: "Which banks give loans?",
    category: "price",
  },
  {
    slug: "how-to-buy-a-villa-in-embassy-riverine",
    question: "How can I buy a villa in Embassy Riverine?",
    nav: "How do I buy a villa?",
    category: "price",
  },
  {
    slug: "embassy-riverine-sales-office-and-experience-centre",
    question: "Can I visit the Embassy Riverine sales office and experience centre?",
    nav: "Can I visit the sales office?",
    category: "price",
  },
  {
    slug: "embassy-riverine-brochure-and-floor-plans-download",
    question: "Where can I download the Embassy Riverine brochure and floor plans?",
    nav: "Where is the brochure?",
    category: "price",
  },
  {
    slug: "embassy-riverine-site-photos",
    question: "Where can I see photos of the Embassy Riverine site?",
    nav: "Where are the site photos?",
    category: "price",
  },
  // RERA & Possession
  {
    slug: "embassy-riverine-rera-number",
    question: "What is the RERA number for Embassy Riverine?",
    nav: "What is the RERA number?",
    category: "legal",
  },
  {
    slug: "are-embassy-riverine-villas-freehold",
    question: "Are the villas at Embassy Riverine freehold?",
    nav: "Are the villas freehold?",
    category: "legal",
  },
  {
    slug: "embassy-riverine-possession-date",
    question: "What is the Embassy Riverine possession date?",
    nav: "When is possession?",
    category: "legal",
  },
  {
    slug: "embassy-riverine-construction-status",
    question: "What is the construction status of Embassy Riverine?",
    nav: "What is the construction status?",
    category: "legal",
  },
  // Township & Developer
  {
    slug: "is-embassy-riverine-the-same-as-embassy-knowledge-park",
    question: "Is Embassy Riverine the same as Embassy Knowledge Park?",
    nav: "Is it Embassy Knowledge Park?",
    category: "township",
  },
  {
    slug: "what-is-embassy-origins",
    question: "What is the Embassy Origins project?",
    nav: "What is Embassy Origins?",
    category: "township",
  },
  {
    slug: "apartments-in-embassy-knowledge-park",
    question: "Are there apartments in Embassy Knowledge Park?",
    nav: "Are there apartments too?",
    category: "township",
  },
  {
    slug: "who-is-the-owner-of-embassy-group",
    question: "Who is the owner of Embassy Group?",
    nav: "Who owns Embassy Group?",
    category: "township",
  },
  {
    slug: "embassy-origins-launch-sales",
    question: "How well did Embassy Origins sell at launch?",
    nav: "How did the launch sell?",
    category: "township",
  },
  // Comparisons & Investment
  {
    slug: "embassy-riverine-vs-embassy-hub",
    question: "How is Embassy Riverine different from Embassy Hub?",
    nav: "Riverine vs Embassy Hub",
    category: "compare",
  },
  {
    slug: "embassy-riverine-vs-embassy-springs-and-embassy-boulevard",
    question: "How is Embassy Riverine different from other Embassy projects, such as Embassy Springs and Embassy Boulevard?",
    nav: "Riverine vs Springs & Boulevard",
    category: "compare",
  },
  {
    slug: "embassy-riverine-reviews",
    question: "Are there any reviews of Embassy Riverine?",
    nav: "Are there any reviews?",
    category: "compare",
  },
  {
    slug: "is-embassy-riverine-a-good-investment",
    question: "Is Embassy Riverine a good investment in North Bangalore real estate?",
    nav: "Is it a good investment?",
    category: "compare",
  },
  {
    slug: "embassy-villas-vs-other-luxury-villas-in-north-bangalore",
    question: "How do Embassy villas compare with other luxury villas in North Bangalore?",
    nav: "Riverine vs other luxury villas",
    category: "compare",
  },
];

export const faqHref = (slug: string) => `/${slug}`;

/** The entry with this slug, or undefined. */
export function findFaqEntry(slug: string): FaqEntry | undefined {
  return faqEntries.find((e) => e.slug === slug);
}

export function getFaqCategory(id: FaqCategoryId): FaqCategory {
  const category = faqCategories.find((c) => c.id === id);
  if (!category) throw new Error(`No FAQ category "${id}" in data/faqs.ts`);
  return category;
}

/** Each topic with its questions, in menu order. */
export const faqsByCategory = faqCategories.map((category) => ({
  ...category,
  entries: faqEntries.filter((e) => e.category === category.id),
}));
