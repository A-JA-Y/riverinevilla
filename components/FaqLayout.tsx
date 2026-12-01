import { Fragment, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import FaqHero from "./FaqHero";
import FaqCtaBand from "./FaqCtaBand";
import ContactBlock from "./ContactBlock";
import PhotoCredit from "./PhotoCredit";
import Reveal from "./Reveal";
import StickyDownloadButton from "./StickyButton";
import { FaqActionButton } from "./FaqActions";
import { SITE_URL, breadcrumb, project } from "@/data/project";
import {
  FAQ_HUB,
  faqEntries,
  faqHref,
  getFaqCategory,
  type FaqCategoryId,
  type FaqEntry,
} from "@/data/faqs";
import { FAQ_PUBLISHED, getFaqPage, type FaqImage, type FaqPageContent } from "@/data/faqPages";
import type { PhotoCreditInfo } from "@/data/photoCredits";

const MESSAGE =
  "Hi, I am interested in Embassy Riverine villas at Embassy Origins, North Bangalore. Please share the price sheet and availability.";
const waHref = `https://wa.me/${project.whatsapp}?text=${encodeURIComponent(MESSAGE)}`;
const telHref = `tel:${project.phoneHref}`;
const linkCls = "text-[#A8822E] font-semibold link-wipe";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2026-12-01" -> "1 December 2026", without time-zone drift. */
export function formatFaqDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** Gallery band heading, by topic. */
const galleryTitles: Record<FaqCategoryId, string> = {
  location: "Around Embassy Riverine",
  villas: "The villas, in pictures",
  price: "The villas, in pictures",
  legal: "Inside Embassy Riverine",
  township: "The Embassy Origins landscape",
  compare: "Embassy Riverine, in pictures",
};

/** Article + FAQPage + breadcrumb graph. The FAQ answer is the short answer the page shows. */
export function faqPageSchema(entry: FaqEntry, page: FaqPageContent) {
  const path = faqHref(entry.slug);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: entry.question,
        description: page.metaDescription,
        image: `${SITE_URL}${page.hero.src.src}`,
        datePublished: FAQ_PUBLISHED,
        dateModified: FAQ_PUBLISHED,
        inLanguage: "en-IN",
        author: { "@type": "Organization", name: "Real Revenue" },
        publisher: {
          "@type": "Organization",
          name: "Real Revenue",
          logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.webp` },
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${path}` },
        about: { "@id": `${SITE_URL}/#project` },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: entry.question,
            acceptedAnswer: { "@type": "Answer", text: page.answer.join(" ") },
          },
        ],
      },
      breadcrumb([
        { name: "Home", path: "/" },
        { name: "FAQs", path: FAQ_HUB },
        { name: entry.question, path },
      ]),
    ],
  };
}

/** Makes the phone number and the site and RERA addresses in the short answer clickable. */
function linkify(text: string): ReactNode[] {
  return text.split(/(\+91 63566 63535|embassyriverinevilla\.in|rera\.karnataka\.gov\.in)/).map((part, i) => {
    if (part === project.phone) return <a key={i} href={telHref} className={linkCls}>{part}</a>;
    if (part === "embassyriverinevilla.in") return <Link key={i} href="/" className={linkCls}>{part}</Link>;
    if (part === "rera.karnataka.gov.in") {
      return (
        <a key={i} href="https://rera.karnataka.gov.in" target="_blank" rel="noopener noreferrer" className={linkCls}>
          {part}
        </a>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function ShortAnswer({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="relative mb-10 overflow-hidden rounded-xl border border-[#e0d6bd] bg-[#F6F2E8] px-6 py-6 md:px-8 md:py-7">
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-[#C8A24A]" />
      <p className="mb-3 flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#A8822E]">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.4" />
          <path d="m5 8.2 2 2 4-4.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        The short answer
      </p>
      {paragraphs.map((p) => (
        <p key={p.slice(0, 40)} className="mb-3 text-[16.5px] leading-relaxed text-[#12302a] last:mb-0 md:text-[17px]">
          {linkify(p)}
        </p>
      ))}
    </div>
  );
}

function EnquiryCard() {
  return (
    <div className="relative overflow-hidden rounded-xl bg-[#12302a] p-6 text-white shadow-[0_24px_48px_-28px_rgba(11,31,26,0.75)]">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-[#A8822E] via-[#C8A24A] to-[#E3C77E]" />
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#E3C77E]">Talk to the sales team</p>
      <p className="text-xl font-bold leading-snug">Price sheet, floor plans and live availability</p>
      <p className="mt-2 text-sm leading-relaxed text-white/70">Sent the same day on WhatsApp or email.</p>

      <div className="mt-5 flex flex-col gap-2.5">
        <FaqActionButton className="w-full">Get the Cost Sheet</FaqActionButton>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#25D366] hover:bg-[#25D366]"
        >
          <FaWhatsapp className="text-base" aria-hidden="true" />
          WhatsApp Us
        </a>
        <a
          href={telHref}
          className="inline-flex items-center justify-center gap-2 py-1.5 text-[13px] font-semibold text-white/85 transition-colors hover:text-[#E3C77E]"
        >
          <FaPhoneAlt className="text-[11px] text-[#C8A24A]" aria-hidden="true" />
          {project.phone}
        </a>
      </div>

      <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-[12.5px] text-white/70">
        {["Site visits, seven days a week", "Pickup from Hebbal or Yelahanka", "No brokerage added to your cost"].map((t) => (
          <li key={t} className="flex items-start gap-2">
            <svg className="mt-0.5 shrink-0 text-[#C8A24A]" width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="m3 8.5 3 3 7-7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

function TopicLinks({ entry }: { entry: FaqEntry }) {
  const category = getFaqCategory(entry.category);
  const siblings = faqEntries.filter((e) => e.category === entry.category && e.slug !== entry.slug);
  return (
    <nav aria-label={`More questions on ${category.label}`} className="rounded-xl border border-[#e5dcc5] bg-[#FAF8F3] p-5">
      <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#A8822E]">More on {category.label}</p>
      <ul className="divide-y divide-[#e5dcc5]">
        {siblings.map((e) => (
          <li key={e.slug}>
            <Link
              href={faqHref(e.slug)}
              className="group flex items-start justify-between gap-3 py-2.5 text-[14px] font-medium leading-snug text-[#12302a] transition-colors hover:text-[#A8822E]"
            >
              {e.question}
              <svg className="mt-1 shrink-0 text-[#C8A24A] transition-transform group-hover:translate-x-0.5" width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
                <path d="M1.5 5.5h8M6 2l3.5 3.5L6 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </li>
        ))}
      </ul>
      <Link href={FAQ_HUB} className={`mt-4 inline-flex items-center gap-1.5 text-[13px] ${linkCls}`}>
        All {faqEntries.length} questions
      </Link>
    </nav>
  );
}

/** Four photos: one large, three smaller, with their captions. */
export function FaqGallery({ title, images }: { title: string; images: FaqImage[] }) {
  if (images.length === 0) return null;
  const tiles = [
    "col-span-2 lg:row-span-2 aspect-[16/10] lg:aspect-auto",
    "aspect-square lg:aspect-auto",
    "aspect-square lg:aspect-auto",
    "col-span-2 aspect-[16/9] lg:aspect-auto",
  ];
  const credited = images.some((i) => i.credit);
  const representative = images.some((i) => !i.credit);

  return (
    <section className="w-full border-y border-[#e5dcc5] bg-[#FAF8F3] px-6 py-14 md:py-16">
      <div className="mx-auto max-w-6xl">
        <Reveal variant="up" className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#A8822E]">In pictures</p>
            <h2 className="text-2xl font-bold text-[#12302a] md:text-3xl">{title}</h2>
          </div>
          <Link href="/about-embassy-riverine" className={`text-sm ${linkCls}`}>
            About Embassy Riverine
          </Link>
        </Reveal>

        <Reveal variant="up" className="grid grid-cols-2 gap-3 md:gap-4 lg:h-[460px] lg:grid-cols-4 lg:grid-rows-2">
          {images.slice(0, 4).map((img, i) => (
            <figure key={img.alt} className={`group relative overflow-hidden rounded-lg bg-[#0b1f1a] ${tiles[i]}`}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes={i === 0 ? "(min-width: 1024px) 560px, 100vw" : "(min-width: 1024px) 280px, 50vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 to-transparent px-3.5 pb-2.5 pt-8 text-[12.5px] font-semibold text-white">
                {img.label}
              </figcaption>
            </figure>
          ))}
        </Reveal>

        <p className="mt-3 text-[12px] text-gray-500">
          {representative ? "Villa, interior, amenity and landscape images are representative and do not depict the actual project." : null}
          {credited ? `${representative ? " " : ""}Photos of places in Bengaluru are credited at the foot of the page.` : null}
        </p>
      </div>
    </section>
  );
}

function RelatedQuestions({ slugs }: { slugs: string[] }) {
  const items = slugs.map((slug) => ({ entry: faqEntries.find((e) => e.slug === slug)!, page: getFaqPage(slug) }));
  return (
    <section className="w-full bg-white px-6 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal variant="up" className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#A8822E]">Keep reading</p>
            <h2 className="text-2xl font-bold text-[#12302a] md:text-3xl">Related questions</h2>
          </div>
          <Link href={FAQ_HUB} className={`text-sm ${linkCls}`}>
            Browse all {faqEntries.length} questions
          </Link>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {items.map(({ entry, page }, i) => (
            <Reveal
              as="article"
              key={entry.slug}
              variant="up"
              delay={i * 90}
              className="card-lift group flex flex-col overflow-hidden rounded-xl border border-[#e5dcc5] bg-[#FAF8F3] shadow-sm"
            >
              <div className={`relative h-[190px] overflow-hidden ${page.hero.fit === "contain" ? "bg-[#F6F2E8]" : "bg-[#0b1f1a]"}`}>
                <Image
                  src={page.hero.src}
                  alt={page.hero.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  className={`transition-transform duration-700 group-hover:scale-105 ${
                    page.hero.fit === "contain" ? "object-contain p-4" : "object-cover"
                  }`}
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A8822E]">
                  {getFaqCategory(entry.category).label}
                </p>
                <h3 className="text-lg font-semibold leading-snug text-[#12302a]">
                  <Link href={faqHref(entry.slug)} className="transition-colors hover:text-[#A8822E]">
                    {entry.question}
                  </Link>
                </h3>
                <p className="mt-2.5 line-clamp-3 text-[14px] leading-relaxed text-gray-600">{page.answer[0]}</p>
                <Link
                  href={faqHref(entry.slug)}
                  aria-label={`Read the answer: ${entry.question}`}
                  className="mt-auto inline-flex w-fit items-center gap-1.5 pt-5 text-sm text-[#A8822E] font-semibold link-wipe"
                >
                  Read the answer
                  <svg width="12" height="12" viewBox="0 0 11 11" fill="none" aria-hidden="true">
                    <path d="M1.5 5.5h8M6 2l3.5 3.5L6 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The attribution line for the Creative Commons photos on the page, kept off the images. */
export function FaqPhotoCredits({ images }: { images: FaqImage[] }) {
  // one line per photo, even when a photo appears twice on the page
  const credits = new Map<string, PhotoCreditInfo>();
  for (const img of images) if (img.credit) credits.set(img.credit.subject, img.credit.info);
  if (credits.size === 0) return null;
  return (
    <div className="w-full bg-white px-6 pb-10">
      <p className="mx-auto max-w-5xl border-t border-[#e5dcc5] pt-5 text-[11px] leading-relaxed text-gray-400">
        {[...credits].map(([subject, info], i) => (
          <Fragment key={subject}>
            {i > 0 ? " · " : null}
            <PhotoCredit credit={info} label={subject} />
          </Fragment>
        ))}
      </p>
    </div>
  );
}

/**
 * Shell for one FAQ page: the hero, the short answer and the doc's copy (the
 * page's MDX, passed as children) beside the sticky enquiry card, then the
 * gallery, the site-visit band, related questions and the contact close.
 */
export default function FaqLayout({
  entry,
  page,
  children,
}: {
  entry: FaqEntry;
  page: FaqPageContent;
  children: ReactNode;
}) {
  const category = getFaqCategory(entry.category);
  const schema = faqPageSchema(entry, page);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <FaqHero
        image={page.hero}
        eyebrow={`Embassy Riverine FAQ · ${category.label}`}
        title={entry.question}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "FAQs", href: FAQ_HUB },
          { label: category.label, href: `${FAQ_HUB}#${category.id}` },
        ]}
        meta={<>Updated {formatFaqDate(FAQ_PUBLISHED)}</>}
      />

      <section className="w-full bg-white px-6 py-12 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
          <article className="min-w-0 max-w-3xl">
            <ShortAnswer paragraphs={page.answer} />
            {children}
          </article>
          <aside className="space-y-6 self-start lg:sticky lg:top-28">
            <EnquiryCard />
            <TopicLinks entry={entry} />
          </aside>
        </div>
      </section>

      <FaqGallery title={galleryTitles[entry.category]} images={page.gallery} />

      <FaqCtaBand />

      <RelatedQuestions slugs={page.related} />

      <ContactBlock
        className="bg-[#FAF8F3] border-t border-[#e5dcc5]"
        intro={
          <p>
            Have a question this page does not answer? Call or WhatsApp {project.phone}, or{" "}
            <Link href="/contact-us" className={linkCls}>
              send us a message
            </Link>
            , and we will send the Embassy Riverine cost sheet, floor plans and live availability the same day.
          </p>
        }
      />

      <FaqPhotoCredits images={[page.hero, ...page.gallery]} />

      <div className="relative">
        <StickyDownloadButton />
      </div>
    </>
  );
}
