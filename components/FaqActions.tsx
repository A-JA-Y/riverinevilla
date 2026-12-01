"use client";

import type { ReactNode } from "react";
import { useModal } from "./ModalContext";
import { downloadBrochure, hasLeadCaptured } from "@/utils/downloadBrochure";

const base =
  "inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] px-6 py-3.5 rounded transition-colors cursor-pointer";

const variants = {
  /** Gold, the site's primary CTA. */
  gold: "btn-sheen bg-[#C8A24A] hover:bg-[#A8822E] text-white",
  /** Outline for dark backgrounds (the FAQ hero and the site-visit band). */
  light: "border border-white/45 text-white hover:bg-white hover:text-[#12302a]",
  /** Outline for light backgrounds. */
  outline: "border border-[#C8A24A] text-[#12302a] hover:bg-[#C8A24A] hover:text-white",
} as const;

export type FaqActionVariant = keyof typeof variants;

/**
 * The FAQ pages' form buttons. They open the enquiry form, which records the
 * lead, fires the conversion and downloads the brochure. With `brochure`, a
 * visitor who has already sent the form gets the PDF straight away instead
 * (the same rule as the sticky brochure tab).
 */
export function FaqActionButton({
  children,
  variant = "gold",
  brochure = false,
  className = "",
}: {
  children: ReactNode;
  variant?: FaqActionVariant;
  brochure?: boolean;
  className?: string;
}) {
  const { openModal } = useModal();

  const onClick = () => {
    if (brochure && hasLeadCaptured()) downloadBrochure();
    else openModal();
  };

  return (
    <button type="button" onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      <svg width="12" height="12" viewBox="0 0 11 11" fill="none" aria-hidden="true">
        <path d="M1.5 5.5h8M6 2l3.5 3.5L6 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
