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
import AboutSection3 from "@/components/ui/about-section";
import Timeline, { type Timeline02Item } from "@/components/ui/timeline-02";
import ConditionGrid from "@/components/ui/conditiongrid";
import { ZoomParallax } from "@/components/ui/zoom-parallax";
import { Hero12 } from "@/components/ui/hero-12";
import { VideoScrollHero } from "@/components/ui/video-scroll-hero";
import { ZOOM_PARALLAX_IMAGES } from "@/data/gallery";
import { useLanguage } from "@/context/LanguageContext";

const PILLAR_IMAGES = [
  "/gallery/08.jpg",
  "/gallery/10.jpg",
  "/gallery/06.jpg",
  "/gallery/09.jpg",
];

export default function HomePage() {
  const { t } = useLanguage();
  const pillarLinks = ["/prayer", "/media", "/programs", "/contact"];
  const whatWeDoItems: Timeline02Item[] = t.pillars.map((pillar, idx) => ({
    year: `${pillar.schedule} • ${pillar.platform}`,
    label: `0${idx + 1}`,
    badge: pillar.subtitle,
    title: pillar.title,
    description: pillar.description,
    image: PILLAR_IMAGES[idx] ?? PILLAR_IMAGES[0],
    link: pillarLinks[idx] ?? "/programs",
    linkLabel: t.home.viewAllPrograms,
  }));

  return (
    <div>
      {/* Hero Section (Hero12) */}
      <Hero12
        title={t.ministry.name}
        established={t.ministry.scriptureRef}
        description={`${t.home.prayerCardTitle} • ${t.ministry.dailyPrayerTime} • ${t.ministry.dailyPrayerPlatform}`}
        useSlideshow
        animation="subtle"
        variant="standard"
        primaryCTA={{
          ctaEnabled: true,
          text: t.home.joinPrayerBtn,
          link: "/prayer",
          size: "default",
        }}
      />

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

      {/* About Section (AboutSection3) */}
      <AboutSection3 />

      {/* What We Do Section (Timeline 02) */}
      <section className="w-full bg-[#fffdf7] pt-14 pb-6">
        <div className="mx-auto mb-10 w-full max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <SectionHeader
            eyebrow={t.home.whatWeDoEyebrow}
            title={t.home.whatWeDoTitle}
            description={t.home.whatWeDoDesc}
          />
        </div>

        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <Timeline items={whatWeDoItems} />
        </div>

        <div className="py-10 text-center">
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

      {/* Gallery Section (ZoomParallax) */}
      <section className="border-t border-[var(--border)] bg-[#fffdf7] pt-16">
        <div className="mx-auto mb-10 w-full max-w-[1600px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <ScrollReveal className="max-w-3xl text-left">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-dark)]">
                {t.nav.gallery}
              </p>
              <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">
                {t.splash["/gallery"].title}
              </h2>
            </ScrollReveal>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-semibold text-[#fffdf7] transition-colors hover:bg-neutral-800"
            >
              <span>{t.nav.gallery}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <ZoomParallax images={ZOOM_PARALLAX_IMAGES} />
      </section>

      {/* Connect CTA — Video Scroll Hero with /gallery/48.jpg */}
      <section className="w-full border-t border-[var(--border)] bg-[#fffdf7]">
        <VideoScrollHero
          posterImage="/gallery/48.jpg"
          eyebrow={t.home.ctaEyebrow}
          title={t.home.ctaTitle}
          description={t.home.ctaDesc}
          startScale={0.42}
        >
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/prayer"
              className="inline-flex items-center gap-2 rounded-full bg-[#fffdf7] px-6 py-3 text-sm font-semibold text-[#0a0a0a] shadow-sm transition-colors hover:bg-[#ffeeb3] sm:px-7 sm:py-3.5"
            >
              <span>{t.home.submitPrayerBtn}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={MINISTRY_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold text-[#fffdf7] backdrop-blur-sm transition-colors hover:bg-white/20 sm:px-7 sm:py-3.5"
            >
              <FacebookIcon className="h-4 w-4 text-[#fffdf7]" />
              <span>{t.home.followFbBtn}</span>
            </a>
          </div>
        </VideoScrollHero>
      </section>
    </div>
  );
}
