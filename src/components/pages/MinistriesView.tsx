"use client";

import { FacebookIcon, YoutubeIcon } from "@/components/SocialIcons";
import { MINISTRY_INFO } from "@/data/ministry";
import { PageHero } from "@/components/PageHero";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  SelectedWorkScroll,
  type SelectedWorkProject,
} from "@/components/ui/selected-work-scroll";
import { useLanguage } from "@/context/LanguageContext";

const PROGRAM_IMAGES = [
  "https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1400&q=80",
];

const PROGRAM_HREFS = [
  "/prayer",
  MINISTRY_INFO.youtubeUrl,
  "/programs",
  "/contact",
];

export function MinistriesView() {
  const { t } = useLanguage();

  const projects: SelectedWorkProject[] = t.pillars.map((pillar, idx) => ({
    title: pillar.title,
    year: pillar.schedule,
    role: `${pillar.subtitle} • ${pillar.platform}`,
    description: pillar.description,
    image: PROGRAM_IMAGES[idx] ?? PROGRAM_IMAGES[0],
    alt: pillar.title,
    href: PROGRAM_HREFS[idx] ?? "/prayer",
  }));

  return (
    <div>
      <PageHero
        eyebrow={t.ministries.eyebrow}
        title={t.ministries.title}
        description={t.ministries.desc}
      />

      <SelectedWorkScroll
        projects={projects}
        kicker={t.ministries.eyebrow}
        heading={t.nav.programs}
        ctaLabel={t.nav.prayerRequest}
        ctaHref="/prayer"
        showIndex={false}
        textWidth={38}
        minScale={0.45}
        fillAt={32}
        aspect={1.55}
        radius={16}
        backgroundColor="#ffffff"
        inkColor="#0d0d0d"
        accentColor="#0075de"
        titleFont="Cormorant Garamond"
        titleWeight={700}
      />

      {/* Outreach Channels */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="rounded-3xl border border-white/20 bg-[#0a0a0a] p-8 text-[#fffdf7] shadow-lg sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
                  {t.ministries.outreachEyebrow}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-white">
                  {t.ministries.outreachTitle}
                </h2>
                <p className="mt-2 text-base text-white/80">
                  {t.ministries.outreachDesc}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <a
                  href={MINISTRY_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#fffdf7] px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-neutral-200"
                >
                  <YoutubeIcon className="h-4 w-4" />
                  {t.ministries.youtubeBtn}
                </a>
                <a
                  href={MINISTRY_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <FacebookIcon className="h-4 w-4" />
                  {t.ministries.facebookBtn}
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
