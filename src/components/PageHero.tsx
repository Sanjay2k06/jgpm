"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { useLanguage } from "@/context/LanguageContext";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: PageHeroProps) {
  const { t } = useLanguage();

  return (
    <section className="w-full bg-white pt-24 sm:pt-28">
      <div className="mx-auto w-full max-w-[1440px] px-4 pb-8 sm:px-6 sm:pb-10 lg:px-10">
        <div className="max-w-4xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0075de]">
            {eyebrow}
          </p>
          <h1 className="font-serif text-4xl font-bold uppercase leading-[0.98] tracking-tight text-[#0d0d0d] [text-wrap:balance] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
        </div>

        <div className="mt-6 flex flex-col gap-5 sm:mt-8 sm:flex-row sm:items-end sm:justify-between">
          {description ? (
            <p className="max-w-xl text-sm leading-relaxed text-[#615d59] sm:text-base">
              {description}
            </p>
          ) : (
            <div />
          )}

          {children ? (
            <div className="shrink-0">{children}</div>
          ) : (
            <Link
              href="/prayer"
              className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#000000] py-2 pr-2 pl-5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-sm transition-colors hover:bg-black/75 sm:text-sm"
            >
              <span>{t.home.joinPrayerBtn}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          )}
        </div>
      </div>

      {/* Full-Bleed Edge-to-Edge Hero Photo Showcase */}
      <div className="relative h-[300px] w-full overflow-hidden bg-neutral-200 sm:h-[420px] lg:h-[500px]">
        <HeroBackdrop />
      </div>
    </section>
  );
}
