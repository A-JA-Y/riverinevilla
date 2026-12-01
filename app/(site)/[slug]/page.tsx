import type { Metadata } from "next";
import type { MDXContent } from "mdx/types";
import { notFound } from "next/navigation";
import FaqLayout from "@/components/FaqLayout";
import { faqMdxComponents } from "@/components/FaqContent";
import { faqEntries, faqHref, findFaqEntry } from "@/data/faqs";
import { FAQ_PUBLISHED, getFaqPage } from "@/data/faqPages";

/**
 * The FAQ pages, one per question in data/faqs.ts, at the site root like the
 * guides (/where-is-embassy-riverine-located, /embassy-riverine-rera-number…).
 *
 * Only the listed slugs are built. The site's other root pages (/price,
 * /floor-plans…) are static routes, which Next always matches first, and any
 * other single-segment URL is a 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return faqEntries.map(({ slug }) => ({ slug }));
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const entry = findFaqEntry(slug);
  if (!entry) return {};
  const page = getFaqPage(slug);
  const path = faqHref(slug);
  const image = {
    url: page.hero.src.src,
    width: page.hero.src.width,
    height: page.hero.src.height,
    alt: page.hero.alt,
  };

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: page.keywords,
    alternates: { canonical: path },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: path,
      siteName: "Embassy Riverine",
      type: "article",
      publishedTime: FAQ_PUBLISHED,
      locale: "en_IN",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
      images: [image.url],
    },
  };
}

export default async function FaqQuestionPage({ params }: { params: Params }) {
  const { slug } = await params;
  const entry = findFaqEntry(slug);
  if (!entry) notFound();
  const page = getFaqPage(slug);
  const { default: Body }: { default: MDXContent } = await import(`@/content/faqs/${slug}.mdx`);

  return (
    <FaqLayout entry={entry} page={page}>
      <Body components={faqMdxComponents} />
    </FaqLayout>
  );
}
