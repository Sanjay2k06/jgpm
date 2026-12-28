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
    <section className="w-full bg-[#fffdf7] pt-24 pb-6 sm:pt-28 sm:pb-10">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-4xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#5c574f]">
            {eyebrow}
          </p>
          <h1 className="font-serif text-4xl font-bold uppercase leading-[0.98] tracking-tight text-[#0a0a0a] [text-wrap:balance] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
        </div>

        <div className="mt-6 flex flex-col gap-5 sm:mt-8 sm:flex-row sm:items-end sm:justify-between">
          {description ? (
            <p className="max-w-xl text-sm leading-relaxed text-[#5c574f] sm:text-base">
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
              className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#0a0a0a] py-2 pr-2 pl-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#fffdf7] shadow-sm transition-colors hover:bg-neutral-800 sm:text-sm"
            >
              <span>{t.home.joinPrayerBtn}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          )}
        </div>

        {/* Rounded Full-Width Hero Photo Showcase */}
        <div className="relative mt-8 h-[280px] w-full overflow-hidden rounded-3xl bg-neutral-200 shadow-sm sm:mt-10 sm:h-[400px] lg:h-[480px]">
          <HeroBackdrop />
        </div>
      </div>
    </section>
  );
}
