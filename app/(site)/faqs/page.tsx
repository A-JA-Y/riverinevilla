import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqHero from "@/components/FaqHero";
import FaqCtaBand from "@/components/FaqCtaBand";
import ContactBlock from "@/components/ContactBlock";
import Reveal from "@/components/Reveal";
import StickyDownloadButton from "@/components/StickyButton";
import { FaqPhotoCredits, formatFaqDate } from "@/components/FaqLayout";
import { SITE_URL, breadcrumb, project } from "@/data/project";
import { FAQ_HUB, faqEntries, faqHref, faqsByCategory } from "@/data/faqs";
import { FAQ_PUBLISHED, faqCategoryImages, faqHubHero, getFaqPage } from "@/data/faqPages";

const META_TITLE = "Embassy Riverine FAQs: 32 Buyer Questions Answered";
const META_DESCRIPTION =
  "Answers to the 32 questions buyers ask about Embassy Riverine: location, villas and floor plans, price and payment plan, RERA and possession, and the developer.";

export const metadata: Metadata = {
  title: META_TITLE,
  description: META_DESCRIPTION,
  alternates: { canonical: FAQ_HUB },
  keywords: [
    "Embassy Riverine FAQ",
    "Embassy Riverine questions",
    "Embassy Riverine price",
    "Embassy Riverine RERA number",
    "Embassy Riverine possession date",
    "Embassy Origins FAQ",
  ],
  openGraph: {
    title: META_TITLE,
    description: META_DESCRIPTION,
    url: FAQ_HUB,
    siteName: "Embassy Riverine",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: faqHubHero.src.src,
        width: faqHubHero.src.width,
        height: faqHubHero.src.height,
        alt: faqHubHero.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: META_TITLE,
    description: META_DESCRIPTION,
    images: [faqHubHero.src.src],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}${FAQ_HUB}#webpage`,
      url: `${SITE_URL}${FAQ_HUB}`,
      name: META_TITLE,
      description: META_DESCRIPTION,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#project` },
      dateModified: FAQ_PUBLISHED,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: faqEntries.length,
        itemListElement: faqsByCategory
          .flatMap((c) => c.entries)
          .map((e, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: e.question,
            url: `${SITE_URL}${faqHref(e.slug)}`,
          })),
      },
    },
    breadcrumb([
      { name: "Home", path: "/" },
      { name: "FAQs", path: FAQ_HUB },
    ]),
  ],
};

const linkCls = "text-[#A8822E] font-semibold link-wipe";

export default function FaqHubPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <FaqHero
        image={faqHubHero}
        eyebrow="Buyer questions, answered"
        title="Embassy Riverine FAQs"
        intro={`Straight answers to the ${faqEntries.length} questions buyers ask most, from the address and the floor plans to the price, the RERA number and the possession date.`}
        crumbs={[{ label: "Home", href: "/" }, { label: "FAQs" }]}
        meta={<>Updated {formatFaqDate(FAQ_PUBLISHED)}</>}
      />

      {/* topic jump links */}
      <nav aria-label="FAQ topics" className="w-full border-b border-[#e5dcc5] bg-white px-6 py-5">
        <ul className="mx-auto flex max-w-6xl flex-wrap gap-2.5">
          {faqsByCategory.map((c) => (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#e0d6bd] bg-[#FAF8F3] px-4 py-2 text-[13px] font-semibold text-[#12302a] transition-colors hover:border-[#C8A24A] hover:bg-[#F6F2E8] hover:text-[#A8822E]"
              >
                {c.label}
                <span className="rounded-full bg-white px-1.5 text-[11px] font-bold text-[#A8822E]">{c.entries.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {faqsByCategory.map((c, i) => {
        const image = faqCategoryImages[c.id];
        const flip = i % 2 === 1;
        return (
          <section
            key={c.id}
            id={c.id}
            className={`w-full scroll-mt-24 px-6 py-16 md:py-20 ${
              flip ? "border-y border-[#e5dcc5] bg-[#FAF8F3]" : "bg-white"
            }`}
          >
            <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-12">
              <Reveal variant="up" className={`lg:col-span-4 lg:sticky lg:top-28 lg:self-start ${flip ? "lg:order-last" : ""}`}>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#A8822E]">
                  Topic {i + 1} of {faqsByCategory.length} · {c.entries.length} questions
                </p>
                <h2 className="text-2xl font-bold leading-tight text-[#12302a] md:text-3xl">{c.label}</h2>
                <span aria-hidden="true" className="mt-4 block h-[2px] w-12 bg-[#C8A24A]" />
                <p className="mt-4 text-[15px] leading-relaxed text-gray-600">{c.description}</p>
                <div className="relative mt-7 hidden aspect-[4/3] overflow-hidden rounded-xl border border-[#e5dcc5] bg-[#0b1f1a] lg:block">
                  <Image src={image.src} alt={image.alt} fill sizes="360px" className="object-cover" />
                  <span className="absolute bottom-3 right-3 max-w-[80%] truncate rounded bg-black/55 px-2 py-1 text-[10px] font-medium text-white/90">
                    {image.credit ? image.label : "Representative image"}
                  </span>
                </div>
              </Reveal>

              <ul className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-8">
                {c.entries.map((e, j) => (
                  <Reveal as="li" key={e.slug} variant="up" delay={j * 50} className="h-full">
                    <Link
                      href={faqHref(e.slug)}
                      className="group flex h-full flex-col rounded-xl border border-[#e5dcc5] bg-white p-5 shadow-sm transition-[border-color,box-shadow] hover:border-[#C8A24A] hover:shadow-[0_18px_40px_-24px_rgba(18,48,42,0.45)]"
                    >
                      <span className="text-[15.5px] font-semibold leading-snug text-[#12302a] transition-colors group-hover:text-[#A8822E]">
                        {e.question}
                      </span>
                      <span className="mt-2.5 line-clamp-3 text-[13.5px] leading-relaxed text-gray-600">
                        {getFaqPage(e.slug).answer[0]}
                      </span>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[11px] font-bold uppercase tracking-[0.16em] text-[#A8822E]">
                        Read the answer
                        <svg className="transition-transform group-hover:translate-x-0.5" width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
                          <path d="M1.5 5.5h8M6 2l3.5 3.5L6 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <FaqCtaBand />

      <ContactBlock
        className="bg-white"
        intro={
          <p>
            Did not find your question? Call or WhatsApp {project.phone}, or{" "}
            <Link href="/contact-us" className={linkCls}>
              send us a message
            </Link>
            , and we will send the Embassy Riverine cost sheet, floor plans and live availability the same day.
          </p>
        }
      />

      <FaqPhotoCredits images={[faqHubHero, ...Object.values(faqCategoryImages)]} />

      <div className="relative">
        <StickyDownloadButton />
      </div>
    </>
  );
}
