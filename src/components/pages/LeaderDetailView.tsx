"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Clock, Radio } from "lucide-react";
import { YoutubeIcon } from "@/components/SocialIcons";
import { ScrollReveal } from "@/components/ScrollReveal";
import { MINISTRY_INFO } from "@/data/ministry";
import { useLanguage } from "@/context/LanguageContext";

export function LeaderDetailView({ leaderIndex }: { leaderIndex: 0 | 1 }) {
  const { t, lang } = useLanguage();
  const leader = t.leaders[leaderIndex];
  const otherLeaderIndex = leaderIndex === 0 ? 1 : 0;
  const otherLeader = t.leaders[otherLeaderIndex];
  const otherHref =
    otherLeaderIndex === 0 ? "/about/katherine-philip" : "/about/siebert-philip";

  const backLabel =
    lang === "ta"
      ? "எங்களைப் பற்றி பக்கத்திற்குத் திரும்பு"
      : lang === "hi"
        ? "हमारे बारे में पृष्ठ पर वापस जाएँ"
        : "Back to About Ministry";

  const focusTitle =
    lang === "ta"
      ? "ஊழியப் பொறுப்புகள்"
      : lang === "hi"
        ? "सेवकाई के कार्य"
        : "Ministry Focus";

  const focusItems =
    leaderIndex === 0
      ? lang === "ta"
        ? [
            "தினசரி நல்ல பங்கு ஜெபக் கூட்டங்களை வழிநடத்துதல்",
            "மாதாந்திர வாக்குத்தத்த வார்த்தைகளைப் பகிர்தல்",
            "நல்ல பங்கு சேனல் வழியாக வேதாகம செய்திகளை வழங்குதல்",
          ]
        : lang === "hi"
          ? [
              "दैनिक गुड पार्ट प्रार्थना सभाओं का नेतृत्व करना",
              "मासिक प्रतिज्ञा वचन और आशीष साझा करना",
              "गुड पार्ट चैनल पर प्रोत्साहित करने वाले बाइबल संदेश देना",
            ]
          : [
              "Leading daily Good Part Prayer Time gatherings",
              "Sharing Monthly Promise Words and scriptural encouragement",
              "Ministering biblical messages through Good Part Channel",
            ]
      : lang === "ta"
        ? [
            "சகோ. காத்தரின் பிலிப் உடன் ஆராதனை மற்றும் ஜெபங்களை நடத்துதல்",
            "நல்ல பங்கு சேனல் ஒளிபரப்புகளை ஒருங்கிணைத்தல்",
            "சென்னையிலிருந்து ஆன்லைன் ஐக்கிய ஊழியங்களை வழிநடத்துதல்",
          ]
        : lang === "hi"
          ? [
              "बहन कैथरीन फिलिप के साथ आराधना और प्रार्थना का नेतृत्व करना",
              "गुड पार्ट चैनल के प्रसारण का समन्वय करना",
              "चेन्नई से ऑनलाइन संगति और सेवकाई को आगे बढ़ाना",
            ]
          : [
              "Serving alongside Sis. Katherine Philip in leading worship",
              "Coordinating prayer broadcasts and livestreams",
              "Supporting online fellowship outreach from Chennai",
            ];

  return (
    <div>
      <section className="relative overflow-hidden bg-black py-24 sm:py-28">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/ministry-hero.jpg"
          alt="Sis. Katherine Philip and Siebert Philip ministering"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_20%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/25"
        />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 [text-shadow:0_2px_12px_rgba(0,0,0,0.5)]">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/85 hover:text-white hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{backLabel}</span>
          </Link>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
            {leader.role}
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {leader.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/90">
            {leader.bio}
          </p>
        </div>

        {/* Bottom Curved White Wave Divider */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 h-8 w-full text-[#fffdf7] sm:h-12"
        >
          <path
            fill="currentColor"
            d="M0,36 C360,72 1080,0 1440,36 L1440,72 L0,72 Z"
          />
        </svg>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <ScrollReveal className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-sm lg:col-span-7">
            <h2 className="font-serif text-2xl font-semibold text-[var(--foreground)]">
              {focusTitle}
            </h2>
            <ul className="mt-5 space-y-4">
              {focusItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-base text-[var(--muted)]"
                >
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--surface-alt)] text-[var(--accent-dark)]">
                    <Radio className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--border)] pt-6">
              <Link
                href="/prayer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--navy)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-dark)]"
              >
                <Clock className="h-4 w-4 text-[#ffeeb3]" />
                <span>{t.nav.joinPrayer}</span>
              </Link>
              <a
                href={MINISTRY_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/80 px-5 py-2.5 text-sm font-semibold text-[var(--navy)] hover:border-[var(--accent)]"
              >
                <YoutubeIcon className="h-4 w-4 text-[var(--accent-dark)]" />
                <span>{t.home.visitChannelBtn}</span>
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={120} className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-white/20 bg-[var(--navy)]/92 p-7 text-white shadow-lg backdrop-blur-xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#ffeeb3]">
                <BookOpen className="h-4 w-4" />
                <span>{t.about.anchorLabel}</span>
              </div>
              <blockquote className="mt-4 font-serif text-xl italic leading-relaxed">
                “{t.ministry.scriptureText}”
              </blockquote>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#ffeeb3]">
                — {t.ministry.scriptureRef}
              </p>
            </div>

            <Link
              href={otherHref}
              className="block rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm transition-colors hover:border-[var(--accent)]"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-dark)]">
                {otherLeader.role}
              </p>
              <div className="mt-1 flex items-center justify-between">
                <h3 className="font-serif text-2xl font-semibold text-[var(--foreground)]">
                  {otherLeader.name}
                </h3>
                <ArrowRight className="h-4 w-4 text-[var(--navy)]" />
              </div>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
