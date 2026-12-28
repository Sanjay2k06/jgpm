import type { ReactNode } from "react";
import { SectionHeader } from "@/components/SectionHeader";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-black py-24 sm:py-32">
      {/* Full-Clarity Background Photo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/ministry-hero.jpg"
        alt="Sis. Katherine Philip and Siebert Philip ministering"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_20%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/25"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 [text-shadow:0_2px_12px_rgba(0,0,0,0.5)]">
        <SectionHeader
          dark
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        {children}
      </div>

      {/* Bottom Curved White Wave Divider */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 h-8 w-full text-[#fffdf7] sm:h-12"
      >
        <path
          fill="currentColor"
          d="M0,36 C360,72 1080,0 1440,36 L1440,72 L0,72 Z"
        />
      </svg>
    </section>
  );
}
