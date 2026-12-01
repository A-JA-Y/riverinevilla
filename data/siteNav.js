import { FAQ_HUB, faqEntries, faqHref, faqsByCategory } from "./faqs";

/**
 * Primary navigation, grouped into the header dropdowns.
 * The desktop header renders each group as a dropdown; the mobile drawer
 * renders the same groups as collapsible sections.
 *
 * A group with `sections` instead of `items` is a mega menu: the FAQs, one
 * column of questions per topic, plus `all`, the link to the /faqs hub. The
 * drawer and the footer show its topics as nested dropdowns.
 */
export const navGroups = [
  {
    id: "project",
    label: "The Project",
    items: [
      { label: "Villas & Configurations", href: "/villas-configurations" },
      { label: "Price", href: "/price" },
      { label: "Floor Plans", href: "/floor-plans" },
      { label: "Master Plan", href: "/master-plan" },
      { label: "Amenities", href: "/amenities" },
      { label: "Location & Connectivity", href: "/location-connectivity" },
    ],
  },
  {
    id: "faqs",
    label: "FAQs",
    sections: faqsByCategory.map((category) => ({
      id: category.id,
      label: category.label,
      items: category.entries.map((entry) => ({ label: entry.nav, href: faqHref(entry.slug) })),
    })),
    all: { label: `All ${faqEntries.length} questions`, href: FAQ_HUB },
  },
  {
    id: "insights",
    label: "Insights",
    items: [
      { label: "Blogs", href: "/blogs" },
      { label: "News", href: "/news" },
      {
        label: "3 BHK or 4 BHK Guide",
        href: "/3-bhk-or-4-bhk-which-is-better-to-live-in-bangalore",
      },
      { label: "Live or Invest in Bangalore", href: "/is-bangalore-good-to-live-or-invest-in" },
    ],
  },
  {
    id: "about",
    label: "About",
    items: [
      { label: "About Embassy Riverine", href: "/about-embassy-riverine" },
      { label: "About Embassy Group", href: "/about-embassy-group" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
];

/** Every link in a group: its items, or a mega menu's questions and hub link. */
export function groupLinks(group) {
  return group.sections
    ? [...group.sections.flatMap((section) => section.items), group.all]
    : group.items;
}

/** The FAQ mega menu, which the footer renders as one dropdown per topic. */
export const faqNavGroup = navGroups.find((group) => group.id === "faqs");

/**
 * Scarcity pill shown beside the dropdowns. `short` is the desktop label,
 * `label` the mobile drawer one.
 */
export const navHighlight = {
  label: "5 BHK — Only 32",
  short: "5 BHK · Only 32",
  href: "/villas-configurations#5bhk",
};

/** The footer's quick links. The FAQs have their own dropdowns there instead. */
export const footerNavLinks = [
  { label: "Home", href: "/" },
  ...navGroups.filter((group) => !group.sections).flatMap((group) => group.items),
];
