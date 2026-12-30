"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { ScrollReveal } from "@/components/ScrollReveal";
import Timeline from "@/components/ui/timeline";
import { GrainientImagesSection } from "@/components/ui/grainient-images-section";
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

      {/* Story & Image */}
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
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[var(--foreground)]">
              <MapPin className="h-4 w-4 text-[var(--accent-dark)]" />
              <span>{t.about.servingBadge}</span>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-md lg:col-span-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about-ministry.jpg"
              alt={t.ministry.name}
              className="h-72 w-full object-cover object-[50%_25%] sm:h-80 lg:h-96"
            />
          </div>
        </div>
        </ScrollReveal>
      </section>

      {/* Grainient Images 3D Zoom Section */}
      <GrainientImagesSection
        title={t.about.servingBadge}
        titleLine2={t.ministry.name}
        className="w-full"
      />

      {/* Core Values — Horizontal Scroll Timeline */}
      <Timeline
        title={t.about.beliefsTitle}
        periodLabel={t.about.beliefsEyebrow}
        items={t.beliefs}
        imageUrl="/gallery/09.jpg"
        imageAlt={t.ministry.name}
        backgroundColor="#ffffff"
        textColor="#0d0d0d"
        mutedTextColor="#615d59"
        activeColor="#0075de"
      />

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
            const imageSrc =
              idx === 0 ? "/gallery/08.jpg" : "/images/siebert-philip.jpg";
            const imagePos =
              idx === 0 ? "object-top" : "object-[35%_32%]";
            return (
              <Link
                key={leader.name}
                href={href}
                className="group block rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] hover:shadow-md"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div className="h-28 w-28 shrink-0 overflow-hidden rounded-full border-2 border-[var(--border)] bg-[#f9f9f8] transition-colors group-hover:border-[var(--accent)] sm:h-32 sm:w-32">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imageSrc}
                      alt={leader.name}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full object-cover ${imagePos} transition-transform duration-500 group-hover:scale-105`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="rounded-full bg-[var(--surface-alt)] px-3 py-1 text-xs font-semibold text-[var(--accent-dark)]">
                      {leader.role}
                    </span>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <h3 className="font-serif text-3xl font-semibold text-[var(--foreground)] group-hover:text-[var(--accent-dark)]">
                        {leader.name}
                      </h3>
                      <ArrowRight className="h-5 w-5 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent-dark)]" />
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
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
