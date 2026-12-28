"use client";

import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { WindowGrid, type WindowItem } from "@/components/ui/window-grid";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/context/LanguageContext";

const PHOTO_SOURCES = [
  {
    src: "https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1200&q=80",
    alt: "Open Bible in warm morning light",
  },
  {
    src: "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?auto=format&fit=crop&w=1200&q=80",
    alt: "Person standing in warm golden sunlight with arms raised",
  },
  {
    src: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1200&q=80",
    alt: "Sunlight streaming into a quiet sanctuary",
  },
  {
    src: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1200&q=80",
    alt: "Hands resting on an open scripture page",
  },
  {
    src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=80",
    alt: "Golden sunrise over calm hills",
  },
  {
    src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80",
    alt: "Believers gathered in warm fellowship",
  },
  {
    src: "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?auto=format&fit=crop&w=1200&q=80",
    alt: "Open pages of scripture under soft light",
  },
  {
    src: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=1200&q=80",
    alt: "Warm golden horizon over still water",
  },
];

export function GalleryView() {
  const { t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const items: WindowItem[] = useMemo(
    () =>
      PHOTO_SOURCES.map((photo, idx) => ({
        ...photo,
        title: t.gallery.photos[idx]?.title ?? "Ministry Moment",
      })),
    [t]
  );

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;
  const activeCaption =
    selectedIndex !== null ? t.gallery.photos[selectedIndex]?.caption : "";

  return (
    <div className="bg-[#fffdf7] text-[#0a0a0a]">
      <PageHero
        eyebrow={t.splash["/gallery"].eyebrow}
        title={t.splash["/gallery"].title}
        description={t.splash["/gallery"].subtitle}
      />

      <main className="mx-auto w-full max-w-[1600px] px-[2vw] py-16 pb-28">
        <WindowGrid
          items={items}
          start={0.26}
          duration={1.4}
          onItemClick={(_, idx) => setSelectedIndex(idx)}
        />
      </main>

      {/* Lightbox Modal with Close Button */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-[#fffdf7] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close image"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black text-[#fffdf7] shadow-md transition-colors hover:bg-neutral-800"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="max-h-[72vh] w-full overflow-hidden bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="h-full max-h-[72vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 p-6">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#0a0a0a] sm:text-3xl">
                  {activeItem.title}
                </h3>
                {activeCaption && (
                  <p className="mt-1 text-sm text-[#525252] sm:text-base">
                    {activeCaption}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="rounded-full bg-black px-5 py-2 text-sm font-semibold text-[#fffdf7] transition-colors hover:bg-neutral-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
