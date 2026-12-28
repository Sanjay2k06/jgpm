"use client";

import { useState } from "react";
import { BookOpen, ArrowUpRight, PlayCircle } from "lucide-react";
import { FacebookIcon, YoutubeIcon } from "@/components/SocialIcons";
import { MEDIA_ITEMS, MINISTRY_INFO } from "@/data/ministry";
import { useLanguage } from "@/context/LanguageContext";

type CategoryFilter =
  | "all"
  | "prayerWorship"
  | "wordDevotionals"
  | "monthlyPromise"
  | "specialBroadcasts";

const CATEGORY_KEYS: CategoryFilter[] = [
  "all",
  "prayerWorship",
  "wordDevotionals",
  "monthlyPromise",
  "specialBroadcasts",
];

export function MediaCatalog() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");

  const filtered =
    selectedCategory === "all"
      ? t.mediaItems
      : t.mediaItems.filter((item) => item.categoryKey === selectedCategory);

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {CATEGORY_KEYS.map((key) => {
          const active = selectedCategory === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedCategory(key)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? "bg-[var(--navy)] text-white shadow-sm"
                  : "border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--foreground)]"
              }`}
            >
              {t.media.categories[key]}
            </button>
          );
        })}
      </div>

      {/* Cards */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
          const sourceItem = MEDIA_ITEMS.find((m) => m.id === item.id);
          const platformUrl = sourceItem?.platformUrl ?? MINISTRY_INFO.youtubeUrl;
          const isFacebook = platformUrl.includes("facebook.com");

          return (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]/60 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--surface-alt)] px-3 py-1 text-xs font-semibold text-[var(--accent-dark)]">
                    {t.media.categories[item.categoryKey]}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--muted)]">
                    <BookOpen className="h-3.5 w-3.5 text-[var(--accent)]" />
                    {item.scripture}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-semibold text-[var(--foreground)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
                  {item.speaker}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[var(--border)] pt-4">
                <a
                  href={platformUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--navy)] transition-colors group-hover:text-[var(--accent-dark)]"
                >
                  {isFacebook ? (
                    <FacebookIcon className="h-4 w-4 text-[var(--accent)]" />
                  ) : (
                    <PlayCircle className="h-4 w-4 text-[var(--accent)]" />
                  )}
                  <span>{isFacebook ? t.media.viewFacebook : t.media.watchChannel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      {/* Direct Channel Banner */}
      <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/20 bg-[var(--navy)]/92 p-8 text-white shadow-lg backdrop-blur-xl sm:flex-row">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ffeeb3]">
            {t.media.bannerEyebrow}
          </p>
          <h3 className="mt-1 font-serif text-2xl font-semibold">
            {t.media.bannerTitle}
          </h3>
          <p className="mt-1 text-sm text-slate-300">{t.media.bannerDesc}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={MINISTRY_INFO.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-dark)]"
          >
            <YoutubeIcon className="h-4 w-4" />
            {t.media.youtubeBtn}
          </a>
          <a
            href={MINISTRY_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
          >
            <FacebookIcon className="h-4 w-4" />
            {t.media.facebookBtn}
          </a>
        </div>
      </div>
    </div>
  );
}
