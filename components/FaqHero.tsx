import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { FaqActionButton } from "./FaqActions";
import { project, priceStrip, rera } from "@/data/project";
import type { FaqHero as FaqHeroImage } from "@/data/faqPages";

export type FaqCrumb = { label: string; href?: string };

const MESSAGE =
  "Hi, I am interested in Embassy Riverine villas at Embassy Origins, North Bangalore. Please share the price sheet and availability.";
const waHref = `https://wa.me/${project.whatsapp}?text=${encodeURIComponent(MESSAGE)}`;

/** Three project facts under the CTAs, from data/project.ts. */
const facts = [
  { value: "217 villas", label: "4, 4.5 and 5 BHK" },
  { value: priceStrip[0].price.replace(" onwards", ""), label: "onwards, 4 BHK" },
  { value: rera.completion.replace(/^(\d+) (\w{3})\w* (\d{4})$/, "$2 $3"), label: "RERA completion" },
];

/**
 * The FAQ pages' opening: the title, breadcrumb and CTAs on the dark green
 * panel, and the photo beside it at its own resolution (it is never stretched
 * across the full width). On phones the photo comes first.
 *
 * Representative and schematic images say so in the corner, as the site's
 * imagery note requires; photos of real places name what they show instead.
 */
export default function FaqHero({
  image,
  eyebrow,
  title,
  intro,
  crumbs,
  meta,
}: {
  image: FaqHeroImage;
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  crumbs: FaqCrumb[];
  meta?: ReactNode;
}) {
  const contain = image.fit === "contain";
  const tag = image.credit ? image.label : contain ? "Schematic illustration" : "Representative image";

  return (
    <section className="relative w-full overflow-hidden bg-[#0b1f1a] text-white">
      <div className="grid lg:grid-cols-2">
        <div
          className={`relative h-[250px] sm:h-[340px] lg:h-auto lg:min-h-[580px] lg:order-last ${
            contain ? "bg-[#F6F2E8]" : ""
          }`}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={contain ? "object-contain p-5 sm:p-8 lg:p-12" : "object-cover"}
          />
          {/* fades the photo into the text panel on desktop */}
          {!contain ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-28 bg-linear-to-r from-[#0b1f1a] to-transparent lg:block"
            />
          ) : null}
          <span className="absolute right-3 top-3 max-w-[70%] truncate rounded bg-black/55 px-2 py-1 text-[10px] font-medium tracking-wide text-white/90 backdrop-blur-sm">
            {tag}
          </span>
        </div>

        <div className="relative flex items-center px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
          <div className="w-full max-w-[38rem] lg:ml-auto">
            <nav aria-label="Breadcrumb" className="hero-rise mb-6">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-white/60">
                {crumbs.map((c, i) => (
                  <li key={c.label} className="flex items-center gap-2">
                    {i > 0 ? (
                      <span aria-hidden="true" className="text-[#C8A24A]">
                        /
                      </span>
                    ) : null}
                    {c.href ? (
                      <Link href={c.href} className="transition-colors hover:text-[#E3C77E]">
                        {c.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="text-white/85">
                        {c.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>

            <p
              className="hero-rise mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E3C77E]"
              style={{ "--d": "60ms" } as CSSProperties}
            >
              {eyebrow}
            </p>
            <h1
              className="hero-rise text-[1.85rem] font-bold leading-[1.15] sm:text-4xl lg:text-[2.6rem]"
              style={{ "--d": "120ms" } as CSSProperties}
            >
              {title}
            </h1>
            <span
              aria-hidden="true"
              className="hero-rise mt-6 block h-[2px] w-16 bg-[#C8A24A]"
              style={{ "--d": "180ms" } as CSSProperties}
            />
            {intro ? (
              <p
                className="hero-rise mt-5 text-[15px] leading-relaxed text-white/80 md:text-base"
                style={{ "--d": "220ms" } as CSSProperties}
              >
                {intro}
              </p>
            ) : null}

            <div
              className="hero-rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
              style={{ "--d": "260ms" } as CSSProperties}
            >
              <FaqActionButton>Get Price &amp; Floor Plans</FaqActionButton>
              <FaqActionButton variant="light">Book a Site Visit</FaqActionButton>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-2 py-2 text-[13px] font-semibold text-white/90 transition-colors hover:text-[#E3C77E]"
              >
                <FaWhatsapp className="text-lg text-[#25D366]" aria-hidden="true" />
                WhatsApp {project.phone}
              </a>
            </div>

            <dl
              className="hero-rise mt-9 grid grid-cols-3 gap-4 border-t border-white/10 pt-6"
              style={{ "--d": "320ms" } as CSSProperties}
            >
              {facts.map((f) => (
                // value shown above its label; dt still comes first for screen readers
                <div key={f.label} className="flex flex-col-reverse">
                  <dt className="mt-0.5 text-[11px] leading-snug text-white/55">{f.label}</dt>
                  <dd className="text-[15px] font-bold text-white sm:text-lg">{f.value}</dd>
                </div>
              ))}
            </dl>

            {meta ? <p className="mt-6 text-[12px] text-white/45">{meta}</p> : null}
          </div>
        </div>
      </div>

      {/* gold accent, as under the header */}
      <div
        aria-hidden="true"
        className="h-[2px]"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(200,162,74,0.4) 20%, #C8A24A 50%, rgba(200,162,74,0.4) 80%, transparent)",
        }}
      />
    </section>
  );
}
