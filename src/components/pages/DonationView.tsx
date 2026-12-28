"use client";

import Link from "next/link";
import { HeartHandshake, Phone, Mail, BookOpen, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ScrollReveal } from "@/components/ScrollReveal";
import { MINISTRY_INFO } from "@/data/ministry";
import { useLanguage } from "@/context/LanguageContext";

export function DonationView() {
  const { t } = useLanguage();

  return (
    <div>
      <PageHero
        eyebrow={t.donation.eyebrow}
        title={t.donation.title}
        description={t.donation.desc}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Main Giving Info */}
          <ScrollReveal className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-sm lg:col-span-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-alt)] text-[var(--accent-dark)]">
              <HeartHandshake className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-serif text-3xl font-semibold text-[var(--foreground)]">
              {t.donation.cardTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">
              {t.donation.cardDesc}
            </p>

            <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-dark)]">
              {t.donation.waysTitle}
            </h3>
            <div className="mt-4 space-y-4">
              {t.donation.ways.map((way) => (
                <div
                  key={way.title}
                  className="rounded-2xl border border-[var(--border)] bg-white/75 p-4"
                >
                  <p className="font-semibold text-[var(--foreground)]">
                    {way.title}
                  </p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{way.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={MINISTRY_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--navy)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-dark)]"
              >
                <Phone className="h-4 w-4 text-[#ffeeb3]" />
                <span>{MINISTRY_INFO.phone}</span>
              </a>
              <a
                href={MINISTRY_INFO.emailHref}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/80 px-5 py-2.5 text-sm font-semibold text-[var(--navy)] hover:border-[var(--accent)]"
              >
                <Mail className="h-4 w-4 text-[var(--accent-dark)]" />
                <span>{MINISTRY_INFO.email}</span>
              </a>
            </div>
          </ScrollReveal>

          {/* Scripture & Contact Link */}
          <ScrollReveal delay={120} className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-white/20 bg-[var(--navy)]/92 p-8 text-white shadow-lg backdrop-blur-xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#ffeeb3]">
                <BookOpen className="h-4 w-4" />
                <span>{t.donation.scriptureRef}</span>
              </div>
              <blockquote className="mt-4 font-serif text-2xl italic leading-relaxed">
                “{t.donation.scripture}”
              </blockquote>
            </div>

            <Link
              href="/contact"
              className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 font-semibold text-[var(--navy)] shadow-sm transition-colors hover:border-[var(--accent)]"
            >
              <span>{t.donation.contactBtn}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
