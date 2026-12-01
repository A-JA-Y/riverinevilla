import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import Reveal from "./Reveal";
import { FaqActionButton } from "./FaqActions";
import { project } from "@/data/project";
import backdrop from "@/assets/riverine-hero.webp";

const MESSAGE =
  "Hi, I am interested in Embassy Riverine villas at Embassy Origins, North Bangalore. Please share the price sheet and availability.";
const waHref = `https://wa.me/${project.whatsapp}?text=${encodeURIComponent(MESSAGE)}`;

/**
 * Full-width site-visit band for the FAQ pages: the site's largest villa photo
 * under a dark wash, with the visit, brochure and WhatsApp actions. The copy
 * makes only the promises the rest of the site makes (seven-day visits, pickup
 * from Hebbal or Yelahanka, the price sheet the same day).
 */
export default function FaqCtaBand() {
  return (
    <section className="relative isolate w-full overflow-hidden px-6 py-20 text-white md:py-28">
      {/* decorative: the copy carries the meaning */}
      <Image src={backdrop} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(11,31,26,0.95)_0%,rgba(11,31,26,0.82)_48%,rgba(11,31,26,0.4)_100%)]"
      />

      <Reveal variant="up" className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#E3C77E]">
            Site visits, seven days a week
          </p>
          <h2 className="text-3xl font-bold leading-tight md:text-[2.5rem]">See Embassy Riverine for yourself</h2>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/80 md:text-base">
            Walk the stream corridor and the villa clusters, and see where your shortlisted villas sit. We
            arrange pickup from Hebbal or Yelahanka and send the price sheet the same day.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <FaqActionButton>Book a Site Visit</FaqActionButton>
            <FaqActionButton variant="light" brochure>
              Download Brochure
            </FaqActionButton>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-2 py-2 text-[13px] font-semibold text-white/90 transition-colors hover:text-[#E3C77E]"
            >
              <FaWhatsapp className="text-lg text-[#25D366]" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
