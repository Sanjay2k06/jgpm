"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, MapPin } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";

export function AboutView() {
  const { t } = useLanguage();

  return (
    <div>
      {/* Page Header */}
      <PageHero
        eyebrow={t.about.eyebrow}
        title={t.about.title}
        description={t.about.desc}
      />

      {/* Story & Scripture */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <h2 className="font-serif text-3xl font-semibold text-[var(--foreground)]">
              {t.about.storyHeading}
            </h2>
            <p className="text-base leading-relaxed text-[var(--muted)]">
              {t.about.storyP1}
            </p>
            <p className="text-base leading-relaxed text-[var(--muted)]">
              {t.about.storyP2}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--foreground)]">
              <MapPin className="h-4 w-4 text-[var(--accent-dark)]" />
              <span>{t.about.servingBadge}</span>
            </div>
          </div>

          <div className="rounded-3xl border border-white/20 bg-[var(--navy)]/92 p-8 text-white shadow-lg backdrop-blur-xl lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#ffeeb3]">
              <BookOpen className="h-4 w-4" />
              <span>{t.about.anchorLabel}</span>
            </div>
            <blockquote className="mt-4 font-serif text-2xl italic leading-relaxed">
              “{t.ministry.scriptureText}”
            </blockquote>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#ffeeb3]">
              — {t.ministry.scriptureRef}
            </p>
          </div>
        </div>
        </ScrollReveal>
      </section>

      {/* Core Values */}
      <section className="border-y border-white/60 bg-white/45 py-16 backdrop-blur-md sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t.about.beliefsEyebrow}
            title={t.about.beliefsTitle}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {t.beliefs.map((belief, idx) => (
              <ScrollReveal key={belief.title} delay={idx * 90}>
                <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                  <h3 className="font-serif text-2xl font-semibold text-[var(--foreground)]">
                    {belief.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {belief.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.about.leadersEyebrow}
          title={t.about.leadersTitle}
          description={t.about.leadersDesc}
        />
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {t.leaders.map((leader, idx) => {
            const href =
              idx === 0 ? "/about/katherine-philip" : "/about/siebert-philip";
            return (
              <Link
                key={leader.name}
                href={href}
                className="group block rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] hover:shadow-md"
              >
                <span className="rounded-full bg-[var(--surface-alt)] px-3 py-1 text-xs font-semibold text-[var(--accent-dark)]">
                  {leader.role}
                </span>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <h3 className="font-serif text-3xl font-semibold text-[var(--foreground)] group-hover:text-[var(--accent-dark)]">
                    {leader.name}
                  </h3>
                  <ArrowRight className="h-5 w-5 text-[var(--muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent-dark)]" />
                </div>
                <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">
                  {leader.bio}
                </p>
              </Link>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/prayer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--navy)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-dark)]"
          >
            <span>{t.about.joinFellowshipBtn}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
