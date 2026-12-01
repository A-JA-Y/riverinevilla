"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

const OVERLAY_QUERY = "(min-width: 640px)";

/**
 * The footer's FAQ links: one dropdown per topic, so the 32 questions do not
 * crowd the footer. Each topic is a native <details>, so every link is in the
 * HTML for crawlers and the menu works before (or without) JavaScript.
 *
 * From the sm breakpoint the open list floats over the footer like a dropdown,
 * and a click outside or Escape closes it; on phones it opens in place, as an
 * accordion, so scrolling past it never closes it. One topic is open at a
 * time (the shared `name`, with onToggle for browsers without it).
 */
export default function FooterFaqMenu({ group }) {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const overlay = window.matchMedia(OVERLAY_QUERY);

    const onPointerDown = (e) => {
      if (!overlay.matches || root.contains(e.target)) return;
      root.querySelectorAll("details[open]").forEach((d) => (d.open = false));
    };
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      const open = root.querySelector("details[open]");
      if (!open) return;
      open.open = false;
      open.querySelector("summary")?.focus();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const onToggle = (e) => {
    if (!e.currentTarget.open) return;
    ref.current?.querySelectorAll("details[open]").forEach((d) => {
      if (d !== e.currentTarget) d.open = false;
    });
  };

  return (
    <nav ref={ref} aria-label="Embassy Riverine FAQs" className="mb-8 border-t border-[#C8A24A]/20 pt-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 mb-3">
        <p className="text-[#C8A24A] text-[11px] font-semibold tracking-[0.2em] uppercase">Embassy Riverine FAQs</p>
        <Link
          href={group.all.href}
          className="inline-flex items-center gap-1.5 text-white/70 text-xs hover:text-[#C8A24A] transition-colors"
        >
          {group.all.label}
          <svg width="10" height="10" viewBox="0 0 11 11" fill="none" aria-hidden="true">
            <path d="M1.5 5.5h8M6 2l3.5 3.5L6 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
        {group.sections.map((section) => (
          <details
            key={section.id}
            name="footer-faqs"
            onToggle={onToggle}
            className="group relative border-b border-white/10 open:z-30"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3 text-xs font-semibold text-white/80 transition-colors hover:text-[#C8A24A] group-open:text-[#C8A24A] [&::-webkit-details-marker]:hidden">
              <span>
                {section.label}
                <span className="ml-1.5 font-normal text-white/40">{section.items.length}</span>
              </span>
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                aria-hidden="true"
                className="flex-shrink-0 text-[#C8A24A] transition-transform duration-200 group-open:rotate-180"
              >
                <path d="M2 3.5 5 6.5l3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <ul
              className="flex flex-col gap-2 pb-4
                         sm:absolute sm:inset-x-0 sm:top-full sm:mt-1 sm:gap-0 sm:rounded-lg sm:border sm:border-[#C8A24A]/25
                         sm:bg-[#12302a] sm:p-2 sm:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.75)]"
            >
              {section.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/60 text-xs transition-colors hover:text-[#C8A24A]
                               sm:block sm:rounded sm:px-3 sm:py-2 sm:text-white/75 sm:hover:bg-white/5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </nav>
  );
}
