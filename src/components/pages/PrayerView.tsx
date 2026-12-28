"use client";

import { Clock, Video, Phone, Mail } from "lucide-react";
import { MINISTRY_INFO } from "@/data/ministry";
import { PageHero } from "@/components/PageHero";
import { ScrollReveal } from "@/components/ScrollReveal";
import { PrayerRequestForm } from "@/components/PrayerRequestForm";
import { useLanguage } from "@/context/LanguageContext";

export function PrayerView() {
  const { t } = useLanguage();

  return (
    <div>
      <PageHero
        eyebrow={t.prayer.eyebrow}
        title={t.prayer.title}
        description={t.prayer.desc}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Highlight Banner */}
        <ScrollReveal>
          <div className="rounded-3xl border border-white/20 bg-[var(--navy)]/92 p-8 text-white shadow-lg backdrop-blur-xl sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#ffeeb3]/40 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#ffeeb3]">
                <Clock className="h-3.5 w-3.5" />
                {t.prayer.dailyBadge}
              </span>
              <h2 className="mt-4 font-serif text-3xl font-semibold sm:text-4xl">
                {t.ministry.dailyPrayerTime}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {t.prayer.dailyDesc}
              </p>
            </div>
            <div className="space-y-3 rounded-2xl border border-white/15 bg-white/5 p-6 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#ffeeb3]">
                {t.prayer.requestLinkLabel}
              </p>
              <a
                href={MINISTRY_INFO.phoneHref}
                className="flex items-center gap-3 text-sm font-medium text-white hover:text-[#ffeeb3]"
              >
                <Phone className="h-4 w-4 text-[#ffeeb3]" />
                <span>{MINISTRY_INFO.phone}</span>
              </a>
              <a
                href={MINISTRY_INFO.emailHref}
                className="flex items-center gap-3 text-sm font-medium text-white hover:text-[#ffeeb3]"
              >
                <Mail className="h-4 w-4 text-[#ffeeb3]" />
                <span>{MINISTRY_INFO.email}</span>
              </a>
              <div className="flex items-center gap-3 pt-1 text-xs text-slate-300">
                <Video className="h-4 w-4 text-[#ffeeb3]" />
                <span>{t.ministry.dailyPrayerPlatform}</span>
              </div>
            </div>
          </div>
        </div>
        </ScrollReveal>

        {/* Schedule + Form */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-5">
            <h3 className="font-serif text-2xl font-semibold text-[var(--foreground)]">
              {t.prayer.scheduleHeading}
            </h3>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {t.prayer.scheduleSub}
            </p>
            <div className="mt-6 space-y-4">
              {t.scheduleItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-dark)]">
                      {item.day}
                    </span>
                    <span className="rounded-full bg-[var(--surface-alt)] px-2.5 py-0.5 text-xs font-medium text-[var(--foreground)]">
                      {item.channel}
                    </span>
                  </div>
                  <h4 className="mt-2 font-serif text-xl font-semibold text-[var(--foreground)]">
                    {item.title}
                  </h4>
                  <p className="text-sm font-medium text-[var(--navy)]">
                    {item.time}
                  </p>
                  <p className="mt-2 text-sm text-[var(--muted)]">
                    {item.notes}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={120} className="lg:col-span-7">
            <PrayerRequestForm />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
