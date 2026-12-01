import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import ArticleFigure from "./ArticleFigure";
import { rera } from "@/data/project";

/**
 * Building blocks for the FAQ pages' copy (content/faqs/*.mdx): the element
 * styles, passed to the MDX as its `components`, and the figures, photo grid
 * and RERA card the copy places between its paragraphs.
 *
 * Captions follow the site's imagery note: photos are representative, floor
 * plans and the master plan are schematic.
 */

const linkCls = "text-[#A8822E] font-semibold link-wipe";

type FaqPhoto = { src: StaticImageData; alt: string; label?: string };

/** One photo or drawing, with an optional caption. */
export const FaqFigure = ArticleFigure;

/**
 * Two or three images side by side (one column on phones). `contain` keeps
 * drawings whole on a cream mat instead of cropping them to the tile.
 */
export function FaqFigureRow({
  images,
  caption,
  contain = false,
}: {
  images: FaqPhoto[];
  caption?: ReactNode;
  contain?: boolean;
}) {
  const cols = images.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3";
  return (
    <figure className="my-9">
      <div className={`grid grid-cols-1 ${cols} gap-3`}>
        {images.map((img) => (
          <div
            key={img.alt}
            className="overflow-hidden rounded-lg border border-[#e5dcc5] bg-[#FAF8F3]"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 100vw, 260px"
                className={contain ? "object-contain p-2" : "object-cover"}
              />
            </div>
            {img.label ? (
              <p className="border-t border-[#e5dcc5] bg-white px-3 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#A8822E]">
                {img.label}
              </p>
            ) : null}
          </div>
        ))}
      </div>
      {caption ? (
        <figcaption className="mt-2.5 text-[13px] leading-relaxed text-gray-500">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

/** A labelled photo grid, for the gallery page. */
export function FaqPhotoGrid({ images, caption }: { images: FaqPhoto[]; caption?: ReactNode }) {
  return (
    <figure className="my-9">
      <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
        {images.map((img) => (
          <li key={img.alt} className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-[#0b1f1a]">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 640px) 50vw, 250px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {img.label ? (
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 to-transparent px-3 pb-2 pt-6 text-[12px] font-semibold text-white">
                {img.label}
              </span>
            ) : null}
          </li>
        ))}
      </ul>
      {caption ? (
        <figcaption className="mt-2.5 text-[13px] leading-relaxed text-gray-500">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

/** Long registration numbers may only wrap after a slash. */
function SlashBreaks({ text }: { text: string }) {
  return (
    <>
      {text.split("/").map((part, i) => (
        <span key={i}>
          {i > 0 ? (
            <>
              <wbr />/
            </>
          ) : null}
          {part}
        </span>
      ))}
    </>
  );
}

/** The project's Karnataka RERA registration at a glance, with the link to verify it. */
export function FaqReraCard() {
  const rows = [
    { label: "Embassy Riverine, 217 villas", value: rera.villas, wide: true, strong: true },
    { label: "Registered", value: rera.registered },
    { label: "RERA completion date", value: rera.completion },
    { label: "Embassy South Reserve, apartments", value: rera.apartments, wide: true },
  ];

  return (
    <aside
      aria-label="Karnataka RERA registration"
      className="my-9 overflow-hidden rounded-xl border border-[#e0d6bd] bg-white shadow-sm"
    >
      <div className="flex items-center gap-3 bg-[#12302a] px-5 py-3.5">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-6 w-6 shrink-0 text-[#E3C77E]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M2 10l10-6 10 6H2z" />
        </svg>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E3C77E]">
          Karnataka RERA registration
        </p>
      </div>

      <dl className="grid gap-px bg-[#efe7d6] sm:grid-cols-2">
        {rows.map((row) => (
          <div key={row.label} className={`bg-white px-5 py-4 ${row.wide ? "sm:col-span-2" : ""}`}>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A8822E]">{row.label}</dt>
            <dd
              className={`mt-1 text-[#12302a] ${
                row.strong ? "text-lg font-bold tracking-tight" : "text-[15px] font-medium"
              }`}
            >
              <SlashBreaks text={row.value} />
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF8F3] px-5 py-4">
        <p className="text-[13px] text-gray-600">Check the filing on the regulator&apos;s own website.</p>
        <a
          href={rera.portal}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded bg-[#C8A24A] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#A8822E]"
        >
          Verify on rera.karnataka.gov.in
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M4 2h6v6M10 2 3 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </aside>
  );
}

/** Element styles for the FAQ copy, passed to the MDX as its `components`. */
export const faqMdxComponents: MDXComponents = {
  h2: ({ children, ...rest }) => (
    // `!`: globals.css sizes every h2 outside Tailwind's layers, which would
    // otherwise win; these are subheadings within an answer, not page sections
    <h2
      className="mt-12 mb-4 text-[1.4rem]! md:text-[1.65rem]! font-bold leading-snug! text-[#12302a] scroll-mt-28"
      {...rest}
    >
      <span aria-hidden="true" className="mb-3 block h-[2px] w-10 bg-[#C8A24A]" />
      {children}
    </h2>
  ),
  h3: ({ children, ...rest }) => (
    <h3 className="mt-8 mb-3 text-lg font-bold text-[#12302a] scroll-mt-28" {...rest}>
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="mb-5 text-[15.5px] md:text-base leading-relaxed text-gray-700 last:mb-0">{children}</p>
  ),
  strong: ({ children }) => <strong className="font-semibold text-[#12302a]">{children}</strong>,
  a: ({ href = "#", children }) => {
    if (href.startsWith("/") || href.startsWith("#")) {
      return (
        <Link href={href} className={linkCls}>
          {children}
        </Link>
      );
    }
    // phone and email links open in place; other sites in a new tab
    if (href.startsWith("tel:") || href.startsWith("mailto:")) {
      return (
        <a href={href} className={linkCls}>
          {children}
        </a>
      );
    }
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={linkCls}>
        {children}
      </a>
    );
  },
  ul: ({ children }) => (
    <ul className="mb-6 list-disc space-y-2.5 pl-5 text-[15.5px] md:text-base leading-relaxed text-gray-700 marker:text-[#C8A24A]">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-6 list-decimal space-y-2.5 pl-5 text-[15.5px] md:text-base leading-relaxed text-gray-700 marker:font-semibold marker:text-[#A8822E]">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  /* scrolls inside its own box on phones; the first column reads as the row label */
  table: ({ children }) => (
    <div className="my-8 overflow-x-auto rounded-lg border border-[#e5dcc5] bg-white shadow-sm">
      <table className="w-full min-w-[520px] text-left text-sm [&_td:first-child]:font-semibold [&_td:first-child]:text-[#12302a]">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-[#F6F2E8] text-[11px] uppercase tracking-[0.12em] text-[#A8822E]">{children}</thead>
  ),
  th: ({ children }) => <th className="px-4 py-3.5 align-top font-semibold">{children}</th>,
  tr: ({ children }) => (
    <tr className="border-t border-[#e5dcc5] first:border-t-0 transition-colors hover:bg-[#FAF8F3]">{children}</tr>
  ),
  td: ({ children }) => <td className="px-4 py-3.5 align-top text-gray-600">{children}</td>,
};
