import type { StaticImageData } from "next/image";
import { photoCredits, type PhotoCreditInfo } from "./photoCredits";
import { faqEntries, type FaqCategoryId } from "./faqs";

import riverineHero from "@/assets/riverine-hero.webp";
import villaExterior1 from "@/assets/villa-exterior-1.webp";
import villaExterior2 from "@/assets/villa-exterior-2.webp";
import villaExterior3 from "@/assets/villa-exterior-3.webp";
import enquiryBackdrop from "@/assets/enquiry-backdrop.webp";
import riverineHeroMobile from "@/assets/riverine-hero-mobile.webp";
import riparianCorridor from "@/assets/riparian-corridor.webp";
import joggingTrail from "@/assets/jogging-trail.webp";
import indoorPool from "@/assets/indoor-pool.webp";
import townshipAerial from "@/assets/township-85-acres.webp";
import townshipTrees from "@/assets/township-trees.webp";
import masterPlan from "@/assets/master-plan.webp";
import villaLivingRoom from "@/assets/villa-living-room.webp";
import specDining from "@/assets/spec-dining.webp";
import specKitchen from "@/assets/spec-kitchen.webp";
import specBedroom from "@/assets/spec-bedroom.webp";
import specBathroom from "@/assets/spec-bathroom.webp";
import loungeBar from "@/assets/lounge-bar.webp";
import locAirport from "@/assets/loc-airport.webp";
import locSchool from "@/assets/loc-school.webp";
import locOfficePark from "@/assets/loc-office-park.webp";
import keys from "@/public/blog-2.webp";
import kiaTerminal2 from "@/assets/guides/kempegowda-airport-terminal-2.webp";
import mgRoadMetro from "@/assets/guides/mg-road-metro.webp";
import hebbalRoad from "@/assets/guides/hebbal-road-traffic.webp";
import manyata from "@/public/guides/bangalore-live-or-invest.webp";

/**
 * Everything an FAQ page needs beyond its menu entry (data/faqs.ts): the SEO
 * copy, the short answer, the photos and the related questions. Server-side
 * only: the static image imports would bloat the header bundle.
 *
 * `answer` is the opening paragraph of the question's content doc, word for
 * word. The page shows it in the "short answer" box above the rest of the copy
 * (content/faqs/<slug>.mdx) and the FAQPage schema uses it as the answer, so
 * the structured data always matches what the page shows.
 *
 * Photos follow the site's imagery note: villa, interior and amenity images
 * are representative; floor plans and the master plan are schematic. The few
 * photos of real places are Creative Commons, so they carry a credit that the
 * page prints at its foot.
 */
export type FaqImage = {
  src: StaticImageData;
  alt: string;
  /** What the photo shows, as a gallery caption. */
  label: string;
  /** Photos of real places only: the attribution their licence requires. */
  credit?: { subject: string; info: PhotoCreditInfo };
};

export type FaqHero = FaqImage & {
  /** "contain" for drawings (the master plan), so nothing is cropped off. */
  fit?: "cover" | "contain";
};

export type FaqPageContent = {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  /** The doc's opening paragraph(s), verbatim. */
  answer: string[];
  hero: FaqHero;
  /** Four photos for the gallery band, none repeated from the page itself. Empty: no band. */
  gallery: FaqImage[];
  /** Slugs of three questions for the "Related questions" cards. */
  related: string[];
};

/** Date the FAQ pages went live, for the schema and the "Updated" line. */
export const FAQ_PUBLISHED = "2026-12-01";

const images = {
  riverineHero: { src: riverineHero, alt: "Representative image of an independent villa behind wrought-iron gates and mature trees", label: "Villa entrance" },
  villaExterior1: { src: villaExterior1, alt: "Representative image of modern villas set into a wooded hillside", label: "Villas" },
  villaExterior2: { src: villaExterior2, alt: "Representative image of a two-storey villa with a stone facade, a car porch and a garden", label: "Villa facade" },
  villaExterior3: { src: villaExterior3, alt: "Representative image of an independent villa behind wrought-iron gates and mature trees", label: "Villa entrance" },
  enquiryBackdrop: { src: enquiryBackdrop, alt: "Representative image of white gabled villas among palm trees", label: "Villas" },
  riverineHeroMobile: { src: riverineHeroMobile, alt: "Representative image of white gabled villas among palm trees", label: "Villas" },
  riparianCorridor: { src: riparianCorridor, alt: "Representative image of a natural stream running over rocks under tree cover", label: "Stream corridor" },
  joggingTrail: { src: joggingTrail, alt: "Representative image of a shaded jogging and cycling trail under mature trees", label: "Riparian trail" },
  indoorPool: { src: indoorPool, alt: "Representative image of a resort-style pool among palm trees, seen from above", label: "Resort pool" },
  townshipAerial: { src: townshipAerial, alt: "Representative aerial image of a villa with a pool and garden beside a river", label: "Aerial view" },
  townshipTrees: { src: townshipTrees, alt: "Representative image of young trees planted along a path", label: "Tree cover" },
  masterPlan: { src: masterPlan, alt: "Schematic master plan of the 85-acre Embassy Origins township: villa clusters on either side of the stream corridor, with the central lake and the clubhouse", label: "Master plan" },
  villaLivingRoom: { src: villaLivingRoom, alt: "Representative image of a formal living room with a fireplace and silk drapes", label: "Living room" },
  specDining: { src: specDining, alt: "Representative image of a dining room with a crystal chandelier beside a staircase with a gold rail", label: "Dining area" },
  specKitchen: { src: specKitchen, alt: "Representative image of a marble-floored entrance hall with a curved staircase", label: "Entrance hall" },
  specBedroom: { src: specBedroom, alt: "Representative image of a villa bedroom with a carved feature wall", label: "Bedroom" },
  specBathroom: { src: specBathroom, alt: "Representative image of a marble bathroom with a bathtub and a glass shower", label: "Master bath" },
  loungeBar: { src: loungeBar, alt: "Representative image of a clubhouse lounge and lobby", label: "Lounge" },
  locAirport: { src: locAirport, alt: "Representative image of aircraft at an airport apron at sunset", label: "Airport" },
  locSchool: { src: locSchool, alt: "Representative image of students walking across a school campus", label: "School campus" },
  locOfficePark: { src: locOfficePark, alt: "Representative image of glass office towers against a blue sky", label: "Office park" },
  keys: { src: keys, alt: "Representative image of house keys beside a row of model houses", label: "Keys" },
  kiaTerminal2: {
    src: kiaTerminal2,
    alt: "Terminal 2 departures at Kempegowda International Airport, Bengaluru",
    label: "Kempegowda International Airport, Terminal 2",
    credit: { subject: "Kempegowda Airport Terminal 2", info: photoCredits.kempegowdaTerminal2 },
  },
  mgRoadMetro: {
    src: mgRoadMetro,
    alt: "Aerial view of the Namma Metro line along MG Road, Bengaluru",
    label: "Namma Metro along MG Road, Bengaluru",
    credit: { subject: "MG Road metro", info: photoCredits.mgRoadMetro },
  },
  hebbalRoad: {
    src: hebbalRoad,
    alt: "Traffic on Hebbal Road, Bengaluru",
    label: "Hebbal Road, Bengaluru",
    credit: { subject: "Hebbal Road", info: photoCredits.hebbalRoadTraffic },
  },
  manyata: {
    src: manyata,
    alt: "Manyata Embassy Business Park and the North Bangalore skyline at sunset",
    label: "Manyata Embassy Business Park, Bengaluru",
    credit: { subject: "Manyata Embassy Business Park", info: photoCredits.manyataBusinessPark },
  },
} satisfies Record<string, FaqImage>;

/** One photo per topic for the /faqs hub. */
export const faqCategoryImages: Record<FaqCategoryId, FaqImage> = {
  location: images.kiaTerminal2,
  villas: images.villaExterior2,
  price: images.specDining,
  legal: images.villaExterior1,
  township: images.townshipAerial,
  compare: images.riparianCorridor,
};

/** The /faqs hub's hero. */
export const faqHubHero: FaqHero = images.riverineHero;

export const faqPages: Record<string, FaqPageContent> = {
  "where-is-embassy-riverine-located": {
    metaTitle: "Where Is Embassy Riverine Located? Address & Drive Times",
    metaDescription: "Embassy Riverine is on Chapparkallu Road, Tharahunise, just off NH-44 in North Bangalore. See the full address and drive times to the airport, schools and Hebbal.",
    keywords: ["Embassy Riverine location", "Embassy Riverine address", "Embassy Origins location", "Tharahunise Bangalore", "villas off NH-44", "villas near Bangalore airport"],
    answer: [
      "Embassy Riverine is at Embassy Origins, Chapparkallu Road, Tharahunise, Bettahalsur, Jala Hobli, Bengaluru 562157. The site sits just off NH-44, close to IVC Road, in the North Yelahanka belt of North Bangalore.",
    ],
    hero: images.riverineHero,
    gallery: [images.kiaTerminal2, images.mgRoadMetro, images.locOfficePark, images.hebbalRoad],
    related: ["what-is-the-master-plan-of-embassy-riverine", "what-is-the-embassy-riverine-price", "embassy-riverine-sales-office-and-experience-centre"],
  },
  "where-is-tharahunise-how-far-from-bangalore-airport": {
    metaTitle: "Where Is Tharahunise? Distance to Bangalore Airport",
    metaDescription: "Tharahunise is a village area in Jala Hobli, North Bengaluru, off NH-44. Embassy Riverine is about 15 km, or 20 to 25 minutes, from Kempegowda Airport.",
    keywords: ["Tharahunise", "Tarahunise Bangalore", "Embassy Riverine distance from airport", "Kempegowda International Airport distance", "Bettahalsur", "Jala Hobli"],
    answer: [
      "Tharahunise, also spelled Tarahunise, is a village area in Jala Hobli, North Bengaluru, next to Bettahalsur. It lies off NH-44, the main road from Hebbal and Yelahanka to Kempegowda International Airport. Embassy Riverine's address uses both names: Chapparkallu Road, Tharahunise, Bettahalsur, Bengaluru 562157.",
      "From Embassy Riverine, the airport is about 15 km by road, or 20 to 25 minutes. In a straight line it is roughly 12 km.",
    ],
    hero: images.kiaTerminal2,
    gallery: [images.mgRoadMetro, images.locSchool, images.hebbalRoad, images.locAirport],
    related: ["what-is-embassy-origins", "embassy-riverine-sales-office-and-experience-centre", "is-embassy-riverine-a-good-investment"],
  },
  "public-transport-near-embassy-riverine": {
    metaTitle: "Public Transport Near Embassy Riverine: Metro, Rail, Road",
    metaDescription: "Public transport near Embassy Riverine is limited today. See the nearest railway station, the planned Namma Metro Blue Line station point at Doddajala and NH-44.",
    keywords: ["public transport near Embassy Riverine", "Namma Metro Blue Line airport", "Doddajala metro station", "Yelahanka Junction railway station", "Embassy Riverine connectivity"],
    answer: [
      "Not yet. Public transport near Embassy Riverine is limited today, and most residents will need a car for daily travel.",
    ],
    hero: images.mgRoadMetro,
    gallery: [images.kiaTerminal2, images.locSchool, images.locOfficePark, images.hebbalRoad],
    related: ["does-embassy-riverine-have-covered-car-parking", "where-is-tharahunise-how-far-from-bangalore-airport", "embassy-riverine-sales-office-and-experience-centre"],
  },
  "where-is-embassy-knowledge-park-is-it-in-devanahalli": {
    metaTitle: "Where Is Embassy Knowledge Park? Is It in Devanahalli?",
    metaDescription: "Embassy Knowledge Park is Embassy's 200-acre landholding at Tharahunise and Bettahalsur, off NH-44. It is not strictly in Devanahalli. Here is why that matters.",
    keywords: ["Embassy Knowledge Park location", "Embassy Knowledge Park Devanahalli", "is Embassy Riverine in Devanahalli", "Tharahunise taluk", "Embassy Origins location"],
    answer: [
      "Embassy Knowledge Park is Embassy's landholding of about 200 acres at Tharahunise and Bettahalsur, just off NH-44 and north of Yelahanka. Embassy Origins and its Embassy Riverine villas sit inside it, on Chapparkallu Road, Bengaluru 562157.",
    ],
    hero: images.locAirport,
    gallery: [images.kiaTerminal2, images.mgRoadMetro, images.locSchool, images.locOfficePark],
    related: ["is-embassy-riverine-the-same-as-embassy-knowledge-park", "what-is-embassy-origins", "embassy-riverine-rera-number"],
  },
  "how-many-villas-are-there-in-embassy-riverine": {
    metaTitle: "How Many Villas Are in Embassy Riverine? Density Explained",
    metaDescription: "Embassy Riverine has 217 villas on about 50 acres, fewer than 4.5 homes per acre: 48 of 4 BHK, 137 of 4.5 BHK and 32 of 5 BHK, with 19 acres of open space.",
    keywords: ["Embassy Riverine number of villas", "Embassy Riverine density", "217 villas", "Embassy Riverine total units", "low-density villas North Bangalore"],
    answer: [
      "Embassy Riverine has 217 independent villas on roughly 50 acres, which works out to fewer than 4.5 homes per acre. The Karnataka RERA registration covers 50.8 acres, and 19 acres of the layout are kept as open space.",
    ],
    hero: images.villaExterior1,
    gallery: [images.villaExterior2, images.villaLivingRoom, images.specDining, images.specBedroom],
    related: ["what-are-the-floor-plans-of-embassy-riverine", "what-is-the-master-plan-of-embassy-riverine", "embassy-origins-launch-sales"],
  },
  "what-are-the-floor-plans-of-embassy-riverine": {
    metaTitle: "Embassy Riverine Floor Plans: 4, 4.5 & 5 BHK Villas",
    metaDescription: "Embassy Riverine floor plans: 4 BHK (4,200 sq ft), 4.5 BHK (5,200 sq ft) and 5 BHK (6,800 sq ft) villas, each built as ground plus two floors with a terrace.",
    keywords: ["Embassy Riverine floor plans", "Embassy Riverine 4 BHK floor plan", "Embassy Riverine 4.5 BHK floor plan", "Embassy Riverine 5 BHK floor plan", "Embassy Riverine villa sizes"],
    answer: [
      "Embassy Riverine offers three villa formats, each built as ground plus two floors with a terrace above.",
    ],
    hero: images.specDining,
    gallery: [images.villaExterior2, images.villaLivingRoom, images.specBedroom, images.indoorPool],
    related: ["what-is-the-embassy-riverine-carpet-area", "embassy-riverine-brochure-and-floor-plans-download", "what-is-the-embassy-riverine-price"],
  },
  "what-is-the-embassy-riverine-carpet-area": {
    metaTitle: "Embassy Riverine Carpet Area: RERA vs Built-Up Area",
    metaDescription: "The RERA carpet area of Embassy Riverine villas is not published. Built-up areas are 4,200, 5,200 and 6,800 sq ft. Here is why carpet area matters and what to ask.",
    keywords: ["Embassy Riverine carpet area", "RERA carpet area", "Embassy Riverine built-up area", "Embassy Riverine plot size", "carpet area vs built-up area"],
    answer: [
      "The RERA carpet area of each Embassy Riverine villa has not been published on the project's sales pages. The sizes shared publicly are built-up areas: 4,200 sq ft for the 4 BHK, 5,200 sq ft for the 4.5 BHK and 6,800 sq ft for the 5 BHK. The carpet area is smaller than these, and the sales team sends the RERA carpet figure in writing on request.",
    ],
    hero: images.villaLivingRoom,
    gallery: [images.villaExterior2, images.specDining, images.specBedroom, images.indoorPool],
    related: ["what-are-the-floor-plans-of-embassy-riverine", "what-is-the-embassy-riverine-price", "embassy-riverine-rera-number"],
  },
  "what-amenities-does-embassy-riverine-offer": {
    metaTitle: "Embassy Riverine Amenities: 40,000 Sq Ft Clubhouse & More",
    metaDescription: "Embassy Riverine amenities: a 40,000 sq ft clubhouse with a heated indoor pool, gym, spa and squash court, 19 acres of open space, trails and a central lake.",
    keywords: ["Embassy Riverine amenities", "Embassy Riverine clubhouse", "40,000 sq ft clubhouse", "villa amenities North Bangalore", "Embassy Origins amenities"],
    answer: [
      "Embassy Riverine's amenities centre on a 40,000 sq ft clubhouse in the middle of the villa precinct, set within a landscape of open space, trails and a central lake.",
    ],
    hero: images.indoorPool,
    gallery: [images.villaExterior2, images.villaLivingRoom, images.specDining, images.specBedroom],
    related: ["are-embassy-riverine-villas-waterfront", "what-is-the-master-plan-of-embassy-riverine", "what-is-the-embassy-riverine-price"],
  },
  "does-embassy-riverine-have-covered-car-parking": {
    metaTitle: "Does Embassy Riverine Have Covered Car Parking?",
    metaDescription: "Every Embassy Riverine villa has its own car parks: 3 for the 4 BHK, 4 for the 4.5 BHK and 6 for the 5 BHK. Here is what to check about covered parking.",
    keywords: ["Embassy Riverine car parking", "Embassy Riverine covered parking", "Embassy Riverine car parks", "villa parking Bangalore", "EV-ready parking"],
    answer: [
      "Every Embassy Riverine villa comes with its own car parks, but the project's published details do not say whether they are covered.",
    ],
    hero: images.enquiryBackdrop,
    gallery: [images.villaLivingRoom, images.specDining, images.specBedroom, images.indoorPool],
    related: ["what-are-the-floor-plans-of-embassy-riverine", "public-transport-near-embassy-riverine", "apartments-in-embassy-knowledge-park"],
  },
  "are-embassy-riverine-villas-waterfront": {
    metaTitle: "Are Embassy Riverine Villas Waterfront? The Stream & Lake",
    metaDescription: "No. Embassy Riverine is not a waterfront project. A natural stream runs across the land and a central lake sits in the villa precinct. Here is what that means.",
    keywords: ["Embassy Riverine waterfront villas", "Embassy Riverine stream", "Embassy Riverine lake", "riverine villas Bangalore", "Embassy Origins stream corridor"],
    answer: [
      "No. Embassy Riverine is not a waterfront project, even though its name and some listings suggest it. A natural stream runs across the land, and there is a central lake in the middle of the villa precinct. The project's own sales page describes it as \"a stream and a lake, not a waterfront.\"",
    ],
    hero: images.riparianCorridor,
    gallery: [images.villaExterior2, images.villaLivingRoom, images.specDining, images.specBedroom],
    related: ["what-is-the-master-plan-of-embassy-riverine", "embassy-riverine-sales-office-and-experience-centre", "what-amenities-does-embassy-riverine-offer"],
  },
  "what-is-the-master-plan-of-embassy-riverine": {
    metaTitle: "Embassy Riverine Master Plan: Origins & Knowledge Park",
    metaDescription: "How Embassy Riverine's 50-acre villa precinct sits inside the 85-acre Embassy Origins township and Embassy's 200-acre Knowledge Park landholding, explained.",
    keywords: ["Embassy Riverine master plan", "Embassy Origins master plan", "Embassy Knowledge Park master plan", "Embassy Riverine layout", "Embassy South Reserve location"],
    answer: [
      "Embassy Riverine sits at the centre of a three-level plan: Embassy's wider Knowledge Park landholding, the Embassy Origins township inside it, and the Riverine villa precinct inside that.",
    ],
    hero: images.joggingTrail,
    gallery: [images.villaExterior2, images.villaLivingRoom, images.specDining, images.specBedroom],
    related: ["what-is-embassy-origins", "is-embassy-riverine-the-same-as-embassy-knowledge-park", "are-embassy-riverine-villas-waterfront"],
  },
  "what-is-the-embassy-riverine-price": {
    metaTitle: "Embassy Riverine Price: 4, 4.5 & 5 BHK Villa Cost",
    metaDescription: "Embassy Riverine price starts at Rs 14.10 Cr for the 4 BHK and Rs 17.43 Cr for the 4.5 BHK villa. See the rate per sq ft and the charges on top of the base price.",
    keywords: ["Embassy Riverine price", "Embassy Riverine price list", "Embassy Riverine 4 BHK price", "Embassy Riverine price per sq ft", "Embassy Knowledge Park villas price"],
    answer: [
      "Embassy Riverine's indicative base price starts at ₹14.10 crore for the 4 BHK villa and ₹17.43 crore for the 4.5 BHK. The 5 BHK is priced on request. These prices were last updated on 24 October 2026, and the cost sheet changes with the inventory left.",
    ],
    hero: images.villaExterior2,
    gallery: [images.villaLivingRoom, images.specKitchen, images.specBathroom, images.riparianCorridor],
    related: ["embassy-riverine-booking-amount-and-payment-plan", "embassy-riverine-bank-loan-approved-banks", "is-embassy-riverine-a-good-investment"],
  },
  "embassy-riverine-booking-amount-and-payment-plan": {
    metaTitle: "Embassy Riverine Booking Amount & Payment Plan",
    metaDescription: "The Embassy Riverine booking amount is about 10% of the villa price, about Rs 1.41 Cr on a 4 BHK, with the balance in construction-linked instalments.",
    keywords: ["Embassy Riverine booking amount", "Embassy Riverine payment plan", "construction-linked payment plan", "Embassy Riverine EOI", "Embassy Riverine payment schedule"],
    answer: [
      "The booking amount for Embassy Riverine is about 10% of the villa's price, and the balance is paid in construction-linked instalments as the project reaches set milestones. On the 4 BHK's starting price of ₹14.10 crore, a 10% booking works out to about ₹1.41 crore.",
    ],
    hero: images.keys,
    gallery: [images.villaExterior2, images.specDining, images.specKitchen, images.specBathroom],
    related: ["what-is-the-embassy-riverine-price", "embassy-riverine-bank-loan-approved-banks", "embassy-riverine-possession-date"],
  },
  "embassy-riverine-bank-loan-approved-banks": {
    metaTitle: "Embassy Riverine Home Loan: Which Banks Approve It?",
    metaDescription: "You can buy an Embassy Riverine villa with a home loan, but no approved bank list is published. See how much you can borrow and what to check with your bank.",
    keywords: ["Embassy Riverine home loan", "Embassy Riverine approved banks", "Embassy Riverine bank loan", "home loan for villa Bangalore", "Embassy Riverine EMI"],
    answer: [
      "Yes, you can buy an Embassy Riverine villa with a home loan, but the developer has not published a list of approved banks. The project's sales page names no lending partners. Its sales team offers a free comparison of loan offers across lenders.",
    ],
    hero: images.specKitchen,
    gallery: [images.villaExterior2, images.villaLivingRoom, images.specBathroom, images.riparianCorridor],
    related: ["embassy-riverine-booking-amount-and-payment-plan", "are-embassy-riverine-villas-freehold", "what-is-the-embassy-riverine-price"],
  },
  "how-to-buy-a-villa-in-embassy-riverine": {
    metaTitle: "How to Buy a Villa in Embassy Riverine: Step by Step",
    metaDescription: "How to buy an Embassy Riverine villa: the cost sheet, site visit, RERA check, booking amount, home loan, agreement for sale, instalments and possession.",
    keywords: ["how to buy Embassy Riverine villa", "Embassy Riverine booking process", "buying a villa in Bangalore", "NRI villa purchase Bangalore", "Embassy Riverine channel partner"],
    answer: [
      "Buying an Embassy Riverine villa follows the usual path for an under-construction, RERA-registered project in Karnataka.",
    ],
    hero: images.villaExterior3,
    gallery: [images.villaExterior2, images.specDining, images.villaLivingRoom, images.specKitchen],
    related: ["embassy-riverine-rera-number", "embassy-riverine-booking-amount-and-payment-plan", "embassy-riverine-sales-office-and-experience-centre"],
  },
  "embassy-riverine-sales-office-and-experience-centre": {
    metaTitle: "Embassy Riverine Site Visit, Sales Office & Experience Centre",
    metaDescription: "Embassy Riverine site visits run seven days a week by appointment, with pickup from Hebbal or Yelahanka. See what to look at on the land and what to take home.",
    keywords: ["Embassy Riverine site visit", "Embassy Riverine sales office", "Embassy Origins experience centre", "Embassy Riverine show villa", "Embassy Riverine address"],
    answer: [
      "Yes. Site visits run seven days a week, by appointment, at Embassy Origins, Chapparkallu Road, Tharahunise, Bettahalsur, Bengaluru 562157. To book, call or WhatsApp +91 63566 63535, and ask for pickup from Hebbal or Yelahanka if you need it.",
    ],
    hero: images.loungeBar,
    gallery: [images.villaExterior2, images.specDining, images.villaLivingRoom, images.specKitchen],
    related: ["where-is-embassy-riverine-located", "embassy-riverine-site-photos", "embassy-riverine-construction-status"],
  },
  "embassy-riverine-brochure-and-floor-plans-download": {
    metaTitle: "Download the Embassy Riverine Brochure & Floor Plans",
    metaDescription: "Get the Embassy Riverine brochure, floor plan set and cost sheet on WhatsApp or email the same day. See what you receive and how to check it against RERA.",
    keywords: ["Embassy Riverine brochure", "Embassy Riverine brochure PDF", "Embassy Riverine floor plan PDF", "download Embassy Riverine brochure", "Embassy Origins brochure"],
    answer: [
      "You can get the Embassy Riverine brochure from the \"Download Brochure\" button on the project's sales page, embassyriverinevilla.in. The brochure, the full floor plan set and the current cost sheet are sent on WhatsApp or email the same day you ask.",
    ],
    hero: images.specBedroom,
    gallery: [images.villaExterior2, images.specDining, images.villaLivingRoom, images.specKitchen],
    related: ["what-are-the-floor-plans-of-embassy-riverine", "what-is-the-master-plan-of-embassy-riverine", "embassy-riverine-rera-number"],
  },
  "embassy-riverine-site-photos": {
    metaTitle: "Embassy Riverine Photos: Gallery & Video Walkthrough",
    metaDescription: "See the Embassy Riverine photo gallery of villas, landscape and clubhouse images, an aerial view and a video walkthrough, and how to get current site photos.",
    keywords: ["Embassy Riverine photos", "Embassy Riverine site photos", "Embassy Riverine gallery", "Embassy Riverine video", "Embassy Origins images"],
    answer: [
      "The project's sales page, embassyriverinevilla.in, has the main image gallery. It also has an aerial view of the township, the master plan and a video walkthrough on YouTube.",
    ],
    hero: images.villaExterior2,
    gallery: [],  // the page itself is a photo gallery
    related: ["embassy-riverine-construction-status", "embassy-riverine-sales-office-and-experience-centre", "what-amenities-does-embassy-riverine-offer"],
  },
  "embassy-riverine-rera-number": {
    metaTitle: "Embassy Riverine RERA Number & How to Verify It",
    metaDescription: "Embassy Riverine's Karnataka RERA number is PRM/KA/RERA/1251/309/PR/090926/008924, registered on 9 September 2026. Here is how to verify it.",
    keywords: ["Embassy Riverine RERA number", "Embassy Riverine RERA", "Embassy Origins RERA", "Embassy South Reserve RERA number", "Karnataka RERA verify project"],
    answer: [
      "Embassy Riverine's Karnataka RERA registration number is PRM/KA/RERA/1251/309/PR/090926/008924. The project was registered on 9 September 2026, covers 50.8 acres and has a RERA completion date of 30 September 2032.",
    ],
    hero: images.villaExterior1,
    gallery: [images.enquiryBackdrop, images.specDining, images.villaLivingRoom, images.riparianCorridor],
    related: ["embassy-riverine-possession-date", "is-embassy-riverine-the-same-as-embassy-knowledge-park", "how-to-buy-a-villa-in-embassy-riverine"],
  },
  "are-embassy-riverine-villas-freehold": {
    metaTitle: "Are Embassy Riverine Villas Freehold? Title Explained",
    metaDescription: "The developer has not stated whether Embassy Riverine villas are freehold. See what other sources say, what the RERA Act requires and what to ask before you book.",
    keywords: ["Embassy Riverine freehold", "Embassy Riverine leasehold", "Embassy Riverine title", "conveyance deed RERA", "villa title check Bangalore"],
    answer: [
      "The developer has not stated the title type on the project's sales page. Treat this as an open question until you see the documents, and do not assume freehold ownership from the word \"villa\" alone.",
    ],
    hero: images.riverineHeroMobile,
    gallery: [images.villaExterior1, images.specDining, images.villaLivingRoom, images.riparianCorridor],
    related: ["embassy-riverine-bank-loan-approved-banks", "how-to-buy-a-villa-in-embassy-riverine", "embassy-riverine-rera-number"],
  },
  "embassy-riverine-possession-date": {
    metaTitle: "Embassy Riverine Possession Date: RERA Completion 2032",
    metaDescription: "The Embassy Riverine RERA completion date is 30 September 2032, with phased handover indicated from 2030. Here is what protects you if possession is late.",
    keywords: ["Embassy Riverine possession date", "Embassy Riverine completion date", "Embassy Riverine handover", "RERA delay compensation", "Embassy Origins possession"],
    answer: [
      "The RERA completion date for Embassy Riverine is 30 September 2032. That is the date the developer committed to in its Karnataka RERA registration, and it is the one you can enforce.",
    ],
    hero: images.keys,
    gallery: [images.villaExterior1, images.enquiryBackdrop, images.specDining, images.villaLivingRoom],
    related: ["embassy-riverine-construction-status", "embassy-riverine-booking-amount-and-payment-plan", "embassy-riverine-rera-number"],
  },
  "embassy-riverine-construction-status": {
    metaTitle: "Embassy Riverine Construction Status: Latest Update",
    metaDescription: "Embassy Riverine is at an early stage: registered with Karnataka RERA on 9 September 2026 and launched the next week. See the key dates and how to track progress.",
    keywords: ["Embassy Riverine construction status", "Embassy Riverine construction update", "Embassy Riverine progress", "Embassy Origins construction", "Embassy Riverine launch date"],
    answer: [
      "Embassy Riverine is at an early stage. The project was registered with Karnataka RERA on 9 September 2026 and launched the following week. No construction percentage has been published yet.",
    ],
    hero: images.townshipTrees,
    gallery: [images.villaExterior1, images.enquiryBackdrop, images.specDining, images.villaLivingRoom],
    related: ["embassy-riverine-possession-date", "embassy-riverine-site-photos", "embassy-riverine-booking-amount-and-payment-plan"],
  },
  "is-embassy-riverine-the-same-as-embassy-knowledge-park": {
    metaTitle: "Is Embassy Riverine the Same as Embassy Knowledge Park?",
    metaDescription: "Mostly, yes. Embassy Knowledge Park villas means Embassy Riverine, but Knowledge Park is also Embassy's wider 200-acre landholding. Here is how the names fit.",
    keywords: ["Embassy Knowledge Park villas", "EKP villas", "Embassy Riverine Embassy Knowledge Park", "Embassy Knowledge Park apartments", "Embassy Origins"],
    answer: [
      "Mostly, yes. Listings for \"Embassy Knowledge Park villas\" or \"EKP Villas\" mean Embassy Riverine. But Embassy Knowledge Park is also the name of a much larger area, so the two are not exactly the same.",
    ],
    hero: images.riparianCorridor,
    gallery: [images.townshipAerial, images.joggingTrail, images.indoorPool, images.townshipTrees],
    related: ["where-is-embassy-knowledge-park-is-it-in-devanahalli", "what-is-embassy-origins", "what-is-the-master-plan-of-embassy-riverine"],
  },
  "what-is-embassy-origins": {
    metaTitle: "What Is Embassy Origins? The 85-Acre Township Explained",
    metaDescription: "Embassy Origins is an 85-acre township in North Bengaluru by Embassy Developments, with the Embassy Riverine villas and the Embassy South Reserve apartments.",
    keywords: ["Embassy Origins", "Embassy Origins North Bangalore", "Embassy Origins township", "Embassy Origins phase 1", "Bhumiputra Architecture"],
    answer: [
      "Embassy Origins is an 85-acre residential township in North Bengaluru by Embassy Developments Limited, a company listed on the NSE and BSE. It was launched in mid-September 2026 and is designed around what Embassy calls \"Natural Intelligence\".",
    ],
    hero: images.townshipAerial,
    gallery: [images.joggingTrail, images.indoorPool, images.townshipTrees, images.villaExterior1],
    related: ["what-is-the-master-plan-of-embassy-riverine", "embassy-origins-launch-sales", "apartments-in-embassy-knowledge-park"],
  },
  "apartments-in-embassy-knowledge-park": {
    metaTitle: "Apartments in Embassy Knowledge Park: Embassy South Reserve",
    metaDescription: "Yes. Embassy South Reserve is the apartment project in Embassy Origins, with 855 homes from studio to 3.5 BHK. See how it compares with the Riverine villas.",
    keywords: ["Embassy Knowledge Park apartments", "Embassy South Reserve", "Embassy South Reserve price", "Embassy Origins apartments", "Embassy Codename Yelahanka"],
    answer: [
      "Yes. Embassy South Reserve is the apartment project in the first phase of Embassy Origins, the township inside the Knowledge Park land. It sits on the township's outer edge towards NH-44, separate from the Embassy Riverine villas.",
    ],
    hero: { ...images.masterPlan, fit: "contain" },
    gallery: [images.townshipAerial, images.riparianCorridor, images.joggingTrail, images.indoorPool],
    related: ["embassy-riverine-vs-embassy-hub", "what-is-embassy-origins", "how-many-villas-are-there-in-embassy-riverine"],
  },
  "who-is-the-owner-of-embassy-group": {
    metaTitle: "Who Is the Owner of Embassy Group? The Virwani Family",
    metaDescription: "Embassy Group is owned by the Virwani family. Jitendra Virwani founded it in Bengaluru in 1993. See who leads it and how it connects to Embassy Riverine.",
    keywords: ["owner of Embassy Group", "Embassy Group founder", "Jitu Virwani", "Aditya Virwani", "Embassy Developments Limited"],
    answer: [
      "Embassy Group is privately owned by the Virwani family. Jitendra \"Jitu\" Virwani is its founder and chairman, and he set up the group in Bengaluru in 1993. Its main company is Embassy Property Developments Private Limited.",
    ],
    hero: images.manyata,
    gallery: [images.townshipAerial, images.riparianCorridor, images.joggingTrail, images.indoorPool],
    related: ["embassy-riverine-vs-embassy-springs-and-embassy-boulevard", "embassy-origins-launch-sales", "embassy-riverine-reviews"],
  },
  "embassy-origins-launch-sales": {
    metaTitle: "Embassy Origins Launch Sales: Rs 1,800 Cr in a Week",
    metaDescription: "Embassy Origins pre-sold more than Rs 1,800 crore across 477 homes within a week of its September 2026 launch. See the numbers and what they mean for buyers.",
    keywords: ["Embassy Origins sales", "Embassy Origins launch", "Embassy Origins pre-sales", "Embassy Riverine demand", "Embassy Developments pre-sales"],
    answer: [
      "Strongly, by Embassy's own figures. In a regulatory filing on 5 October 2026, Embassy Developments reported pre-sales of more than ₹1,800 crore at Embassy Origins. The bookings came within a week of the mid-September launch.",
    ],
    hero: images.enquiryBackdrop,
    gallery: [images.townshipAerial, images.riparianCorridor, images.joggingTrail, images.indoorPool],
    related: ["is-embassy-riverine-a-good-investment", "how-many-villas-are-there-in-embassy-riverine", "what-is-the-embassy-riverine-price"],
  },
  "embassy-riverine-vs-embassy-hub": {
    metaTitle: "Embassy Riverine vs Embassy Hub: Villas vs Apartments",
    metaDescription: "Embassy Riverine is a gated community of independent villas; Embassy Hub is an apartment project in Yelahanka. Compare home type, land, RERA status and price.",
    keywords: ["Embassy Riverine vs Embassy Hub", "Embassy Hub Yelahanka", "Embassy Hub apartments", "villa vs apartment Bangalore", "Embassy Business Hub"],
    answer: [
      "They are different products from the same developer group. Embassy Riverine is a gated community of independent villas, while Embassy Hub is an apartment project being marketed in Yelahanka.",
    ],
    hero: images.riverineHero,
    gallery: [images.villaExterior2, images.riparianCorridor, images.indoorPool, images.villaLivingRoom],
    related: ["apartments-in-embassy-knowledge-park", "embassy-riverine-vs-embassy-springs-and-embassy-boulevard", "embassy-villas-vs-other-luxury-villas-in-north-bangalore"],
  },
  "embassy-riverine-vs-embassy-springs-and-embassy-boulevard": {
    metaTitle: "Embassy Riverine vs Embassy Springs & Embassy Boulevard",
    metaDescription: "How Embassy Riverine compares with Embassy Boulevard and Embassy Springs on format, scale, homes, location, status and price, and which one suits whom.",
    keywords: ["Embassy Riverine vs Embassy Boulevard", "Embassy Riverine vs Embassy Springs", "Embassy Boulevard villas", "Embassy Springs Devanahalli", "Embassy villa projects"],
    answer: [
      "Embassy Riverine is Embassy's newest villa community in North Bangalore. It shares the NH-44 corridor with Embassy Boulevard and Embassy Springs, but differs from both in format, stage and price.",
    ],
    hero: images.villaExterior3,
    gallery: [images.villaExterior2, images.indoorPool, images.villaLivingRoom, images.specDining],
    related: ["embassy-villas-vs-other-luxury-villas-in-north-bangalore", "embassy-riverine-reviews", "who-is-the-owner-of-embassy-group"],
  },
  "embassy-riverine-reviews": {
    metaTitle: "Embassy Riverine Reviews: What Buyers Should Know",
    metaDescription: "There are no resident reviews of Embassy Riverine yet, as the villas are due from 2030. See what buyers have done so far and how to judge the developer instead.",
    keywords: ["Embassy Riverine reviews", "Embassy Riverine review", "Embassy Origins reviews", "Embassy Boulevard reviews", "Embassy Group reviews"],
    answer: [
      "Not real ones yet. Embassy Riverine was launched in September 2026, and the villas are due between 2030 and 2032, so no one lives there. Anything online called a \"review\" is a listing write-up or a sales page, not a resident's experience.",
    ],
    hero: images.villaLivingRoom,
    gallery: [images.villaExterior2, images.riparianCorridor, images.indoorPool, images.specDining],
    related: ["embassy-origins-launch-sales", "embassy-riverine-vs-embassy-springs-and-embassy-boulevard", "embassy-riverine-construction-status"],
  },
  "is-embassy-riverine-a-good-investment": {
    metaTitle: "Is Embassy Riverine a Good Investment? Pros & Cons",
    metaDescription: "Is Embassy Riverine a good investment in North Bangalore real estate? Weigh the location, scarcity and demand against the price, costs, timeline and liquidity.",
    keywords: ["Embassy Riverine investment", "is Embassy Riverine a good investment", "North Bangalore real estate investment", "villa investment Bangalore", "Embassy Riverine resale"],
    answer: [
      "It depends on your budget, timeline and reason for buying. Embassy Riverine has real strengths, but it sits at the top of the North Bangalore villa market and completes only by 2032. This is general information, not financial advice.",
    ],
    hero: images.kiaTerminal2,
    gallery: [images.villaExterior2, images.riparianCorridor, images.indoorPool, images.villaLivingRoom],
    related: ["what-is-the-embassy-riverine-price", "embassy-origins-launch-sales", "embassy-villas-vs-other-luxury-villas-in-north-bangalore"],
  },
  "embassy-villas-vs-other-luxury-villas-in-north-bangalore": {
    metaTitle: "Embassy Villas vs Other Luxury Villas in North Bangalore",
    metaDescription: "How Embassy Riverine and Embassy Boulevard compare with White Lotus Amanvana, Sobha Oakshire and Brigade Orchards on price, size, density and status.",
    keywords: ["luxury villas North Bangalore", "Embassy Riverine vs White Lotus Amanvana", "Embassy Riverine vs Sobha Oakshire", "villas in Devanahalli", "luxury villas Yelahanka"],
    answer: [
      "Embassy's villas are priced at the top of the North Bangalore market. An April 2026 market guide puts luxury 4 BHK villas in Yelahanka at ₹4 crore to ₹8 crore. Branded villas around Devanahalli run from about ₹1.5 crore to over ₹5 crore.",
    ],
    hero: images.indoorPool,
    gallery: [images.riparianCorridor, images.villaLivingRoom, images.specDining, images.joggingTrail],
    related: ["is-embassy-riverine-a-good-investment", "embassy-riverine-vs-embassy-springs-and-embassy-boulevard", "what-is-the-embassy-riverine-price"],
  },
};

/** The page content for this slug. Throws, failing the build, if it is missing. */
export function getFaqPage(slug: string): FaqPageContent {
  const page = faqPages[slug];
  if (!page) throw new Error(`No FAQ page "${slug}" in data/faqPages.ts`);
  return page;
}

// Every catalogue entry needs its page content, and every related link a real page.
for (const entry of faqEntries) {
  for (const related of getFaqPage(entry.slug).related) {
    if (!faqEntries.some((e) => e.slug === related)) {
      throw new Error(`FAQ "${entry.slug}" relates to unknown "${related}"`);
    }
  }
}
