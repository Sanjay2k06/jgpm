"use client";

import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { FacebookIcon, YoutubeIcon } from "@/components/SocialIcons";
import { MINISTRY_INFO } from "@/data/ministry";
import { PageHero } from "@/components/PageHero";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ContactForm } from "@/components/ContactForm";
import { useLanguage } from "@/context/LanguageContext";

export function ContactView() {
  const { t } = useLanguage();

  return (
    <div>
      <PageHero
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        description={t.contact.desc}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Details */}
          <ScrollReveal className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold text-[var(--foreground)]">
                {t.contact.directHeading}
              </h2>
              <div className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--surface-alt)] text-[var(--accent-dark)]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                      {t.contact.phoneLabel}
                    </p>
                    <a
                      href={MINISTRY_INFO.phoneHref}
                      className="mt-0.5 block font-semibold text-[var(--foreground)] hover:text-[var(--accent-dark)]"
                    >
                      {MINISTRY_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--surface-alt)] text-[var(--accent-dark)]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                      {t.contact.emailLabel}
                    </p>
                    <a
                      href={MINISTRY_INFO.emailHref}
                      className="mt-0.5 block font-semibold text-[var(--foreground)] hover:text-[var(--accent-dark)]"
                    >
                      {MINISTRY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--surface-alt)] text-[var(--accent-dark)]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                      {t.contact.locationLabel}
                    </p>
                    <p className="mt-0.5 font-semibold text-[var(--foreground)]">
                      {t.ministry.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--surface-alt)] text-[var(--accent-dark)]">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                      {t.contact.hoursLabel}
                    </p>
                    <p className="mt-0.5 font-semibold text-[var(--foreground)]">
                      {t.ministry.dailyPrayerTime}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/20 bg-[var(--navy)]/92 p-6 text-white shadow-lg backdrop-blur-xl">
              <h3 className="font-serif text-2xl font-semibold">
                {t.contact.followHeading}
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                {t.contact.followDesc}
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={MINISTRY_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <FacebookIcon className="h-4 w-4 text-[#ffeeb3]" />
                    {t.contact.fbLabel}
                  </span>
                  <span className="text-xs text-[#ffeeb3]">
                    {t.contact.visitLabel} →
                  </span>
                </a>
                <a
                  href={MINISTRY_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <YoutubeIcon className="h-4 w-4 text-[#ffeeb3]" />
                    {t.contact.ytLabel}
                  </span>
                  <span className="text-xs text-[#ffeeb3]">
                    {t.contact.visitLabel} →
                  </span>
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Contact Form */}
          <ScrollReveal delay={120} className="lg:col-span-7">
            <ContactForm />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
