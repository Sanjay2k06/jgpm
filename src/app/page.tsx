"use client";

import Link from "next/link";
import {
  ArrowRight,
  Clock,
  MapPin,
  Phone,
  BookOpen,
  PlayCircle,
  Cross,
} from "lucide-react";
import { FacebookIcon, YoutubeIcon } from "@/components/SocialIcons";
import { MINISTRY_INFO } from "@/data/ministry";
import { SectionHeader } from "@/components/SectionHeader";
import { ScrollReveal } from "@/components/ScrollReveal";
import { AboutBento } from "@/components/ui/about-bento";
import { FeatureSteps } from "@/components/ui/feature-section";
import ConditionGrid from "@/components/ui/conditiongrid";
import { FlipGallery, type FlipItem } from "@/components/ui/flip-gallery";
import { useLanguage } from "@/context/LanguageContext";

const PILLAR_IMAGES = [
  "https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80",
];

const FLIP_GALLERY_SRCS = [
  "https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=80",
];

export default function HomePage() {
  const { t } = useLanguage();
  const features = t.pillars.map((pillar, idx) => ({
    step: pillar.subtitle,
    title: pillar.title,
    content: `${pillar.description} (${pillar.schedule} • ${pillar.platform})`,
    image: PILLAR_IMAGES[idx] ?? PILLAR_IMAGES[0],
  }));

  const flipItems: FlipItem[] = FLIP_GALLERY_SRCS.map((src, idx) => ({
    src,
    alt: t.gallery.photos[idx]?.title ?? "Ministry moment",
    title: t.gallery.photos[idx]?.title ?? "Ministry Fellowship",
    note: t.gallery.photos[idx]?.caption,
  }));

  return (
    <div>
      {/* Hero Section (Reference Layout: Full-bleed Photo + Left Content + Curved Wave) */}
      <section className="relative flex min-h-[82vh] items-center overflow-hidden bg-black text-white">
        {/* Full-Clarity Background Photo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/ministry-hero.jpg"
          alt="Sis. Katherine Philip and Siebert Philip leading worship"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_20%]"
        />
        {/* Left-to-right dark gradient scrim so text is crisp while photo stays clear */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/15"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 py-24 sm:px-6 lg:px-10">
          <div className="max-w-2xl [text-shadow:0_2px_14px_rgba(0,0,0,0.55)]">
            <h1 className="font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-6xl">
              {t.ministry.name}
            </h1>

            <p className="mt-4 font-serif text-xl italic leading-snug text-white/95 sm:text-2xl">
              “{t.ministry.scriptureText}”
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              {t.home.heroDesc}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/programs"
                className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3.5 text-sm font-semibold text-white shadow-md ring-1 ring-white/25 transition-colors hover:bg-neutral-800"
              >
                <span>{t.nav.programs}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/prayer"
                className="inline-flex items-center gap-2 rounded-full bg-[#fffdf7] px-6 py-3.5 text-sm font-semibold text-black shadow-md transition-colors hover:bg-neutral-100"
              >
                <Clock className="h-4 w-4" />
                <span>{t.home.joinPrayerBtn}</span>
              </Link>
            </div>

            <div className="mt-10 space-y-1 text-xs text-white/80 sm:text-sm">
              <p className="font-medium text-white">
                {t.home.prayerCardTitle} • {t.ministry.scriptureRef}
              </p>
              <p>
                {t.ministry.dailyPrayerTime} | {t.ministry.dailyPrayerPlatform}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Curved White Wave Divider */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 h-10 w-full text-[#fffdf7] sm:h-14"
        >
          <path
            fill="currentColor"
            d="M0,36 C360,72 1080,0 1440,36 L1440,72 L0,72 Z"
          />
        </svg>
      </section>

      {/* Quick Info Strip */}
      <section className="border-y border-white/60 bg-white/60 backdrop-blur-md">
        <div className="mx-auto grid w-full max-w-[1600px] divide-y divide-[var(--border)] px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-10">
          <div className="flex items-center gap-4 py-5 md:pr-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-alt)] text-[var(--accent-dark)]">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                {t.home.quickDailyLabel}
              </p>
              <p className="text-sm font-semibold text-[var(--foreground)]">
                {t.home.quickDailyValue}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 py-5 md:px-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-alt)] text-[var(--accent-dark)]">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                {t.home.quickBaseLabel}
              </p>
              <p className="text-sm font-semibold text-[var(--foreground)]">
                {t.home.quickBaseValue}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 py-5 md:pl-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-alt)] text-[var(--accent-dark)]">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                {t.home.quickPhoneLabel}
              </p>
              <p className="text-sm font-semibold text-[var(--foreground)]">
                <a href={MINISTRY_INFO.phoneHref} className="hover:text-[var(--accent-dark)]">
                  {MINISTRY_INFO.phone}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section (AboutBento) */}
      <AboutBento />

      {/* What We Do Section (FeatureSteps) */}
      <section className="w-full py-4">
        <FeatureSteps
          features={features}
          eyebrow={t.home.whatWeDoEyebrow}
          title={t.home.whatWeDoTitle}
          description={t.home.whatWeDoDesc}
          autoPlayInterval={4000}
          imageHeight="h-[380px] md:h-[480px]"
        />
        <div className="pb-10 text-center">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2.5 text-lg font-semibold text-[var(--navy)] underline decoration-[var(--accent)] decoration-2 underline-offset-6 hover:text-[var(--accent-dark)] sm:text-xl"
          >
            <span>{t.home.viewAllPrograms}</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Featured Media / Broadcasts (ConditionGrid) */}
      <section className="border-t border-[var(--border)] bg-[#fffdf7] pt-14">
        <div className="mx-auto mb-10 w-full max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <SectionHeader
            eyebrow={t.home.mediaEyebrow}
            title={t.home.mediaTitle}
            description={t.home.mediaDesc}
          />
        </div>

        <ConditionGrid />

        <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center justify-center gap-4 px-4 py-10 sm:px-6 lg:px-10">
          <Link
            href="/media"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-black"
          >
            <span>{t.home.browseMediaBtn}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={MINISTRY_INFO.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-semibold text-[#fffdf7] transition-colors hover:bg-neutral-800"
          >
            <YoutubeIcon className="h-4 w-4 text-[#fffdf7]" />
            <span>{t.home.visitChannelBtn}</span>
          </a>
        </div>
      </section>

      {/* Gallery Preview Section (FlipGallery - 3s Auto-Advance) */}
      <section className="border-t border-[var(--border)] bg-[#fffdf7] py-16">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHeader
              align="left"
              eyebrow={t.nav.gallery}
              title={t.splash["/gallery"].title}
            />
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-semibold text-[#fffdf7] transition-colors hover:bg-neutral-800"
            >
              <span>{t.nav.gallery}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <FlipGallery items={flipItems} interval={3} duration={0.85} />
        </div>
      </section>

      {/* Connect CTA */}
      <section className="mx-auto w-full max-w-[1600px] px-4 pb-20 sm:px-6 lg:px-10">
        <ScrollReveal>
          <div className="rounded-3xl border border-white/20 bg-[var(--navy)]/92 px-6 py-12 text-white shadow-lg backdrop-blur-xl sm:px-12 lg:flex lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffeeb3]">
              {t.home.ctaEyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
              {t.home.ctaTitle}
            </h2>
            <p className="mt-3 text-base text-slate-300">{t.home.ctaDesc}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
            <Link
              href="/prayer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-dark)]"
            >
              <span>{t.home.submitPrayerBtn}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={MINISTRY_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              <FacebookIcon className="h-4 w-4 text-[#ffeeb3]" />
              <span>{t.home.followFbBtn}</span>
            </a>
          </div>
        </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
