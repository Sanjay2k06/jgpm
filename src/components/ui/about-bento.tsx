"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Cross } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";

export function AboutBento() {
  const { t } = useLanguage();
  const leader1 = t.leaders[0];
  const leader2 = t.leaders[1];

  return (
    <section className="border-b border-[var(--border)] bg-[#f7f4ec]/55 px-4 py-16 sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-[1600px]">
        <ScrollReveal className="mb-14 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
            {t.home.aboutEyebrow}
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
            {t.home.aboutTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {t.home.aboutDesc}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          {/* Large 2x2 Story Card */}
          <ScrollReveal delay={60} className="md:col-span-2 md:row-span-2">
            <Card className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[#fffdf7] p-8 sm:p-10">
              <Cross
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-10 h-64 w-64 text-neutral-200/70 transition-transform duration-1000 group-hover:rotate-12"
              />
              <div className="relative z-10 space-y-5">
                <div className="inline-flex rounded-full bg-black px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-[#fffdf7]">
                  {t.ministry.scriptureRef}
                </div>
                <h3 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl">
                  “{t.ministry.scriptureText}”
                </h3>
              </div>
              <div className="relative z-10 mt-10 space-y-5">
                <p className="max-w-md text-base leading-relaxed text-[var(--muted)]">
                  {t.home.aboutBodyPrefix}{" "}
                  <strong className="text-[var(--foreground)]">
                    {t.ministry.channelName}
                  </strong>
                  , {t.home.aboutBodySuffix}
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-[#fffdf7] transition-colors hover:bg-neutral-800"
                >
                  <span>{t.home.aboutBtn}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Card>
          </ScrollReveal>

          {/* Leader 1 Card */}
          <ScrollReveal delay={150}>
            <Link href="/about/katherine-philip" className="block h-full">
              <Card className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[#fffdf7] p-7 transition-all hover:-translate-y-0.5 hover:border-black">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[var(--muted)]">
                  {leader1?.role}
                </span>
                <div className="mt-6">
                  <h4 className="font-serif text-2xl font-semibold text-[var(--foreground)] group-hover:underline">
                    {leader1?.name}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {leader1?.bio}
                  </p>
                </div>
              </Card>
            </Link>
          </ScrollReveal>

          {/* Leader 2 Card */}
          <ScrollReveal delay={240}>
            <Link href="/about/siebert-philip" className="block h-full">
              <Card className="group flex h-full flex-col justify-between rounded-2xl border-none bg-[#0a0a0a] p-7 text-[#fffdf7] transition-all hover:-translate-y-0.5 hover:bg-neutral-900">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-white/70">
                  {leader2?.role}
                </span>
                <div className="mt-6">
                  <h4 className="font-serif text-2xl font-semibold text-white group-hover:underline">
                    {leader2?.name}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {leader2?.bio}
                  </p>
                </div>
              </Card>
            </Link>
          </ScrollReveal>

          {/* Join Daily Prayer Wide Card */}
          <ScrollReveal delay={320} className="md:col-span-2">
            <Link href="/prayer" className="block h-full">
              <Card className="group flex h-full flex-row items-center justify-between gap-4 overflow-hidden rounded-2xl border-none bg-[#0a0a0a] p-7 text-[#fffdf7] transition-colors hover:bg-neutral-900">
                <div className="space-y-1.5">
                  <h4 className="font-serif text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {t.home.prayerCardTitle}
                  </h4>
                  <p className="text-sm text-white/80">
                    {t.ministry.dailyPrayerTime} • {t.ministry.dailyPrayerPlatform}
                  </p>
                </div>
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#fffdf7] text-2xl text-black transition-transform group-hover:translate-x-1">
                  <ArrowRight className="h-5 w-5" />
                </div>
              </Card>
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default AboutBento;
