"use client";

import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { WindowGrid, type WindowItem } from "@/components/ui/window-grid";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/context/LanguageContext";
import { GALLERY_IMAGES } from "@/data/gallery";

export function GalleryView() {
  const { t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const items: WindowItem[] = useMemo(
    () =>
      GALLERY_IMAGES.map((src) => ({
        src,
        alt: "",
        title: "",
      })),
    []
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

      {/* Lightbox Modal with Close Button (no taglines) */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image preview"
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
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

            <div className="max-h-[78vh] w-full overflow-hidden bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeItem.src}
                alt=""
                className="h-full max-h-[78vh] w-full object-contain"
              />
            </div>

            <div className="flex justify-end p-4 sm:p-5">
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="rounded-full bg-black px-6 py-2 text-sm font-semibold text-[#fffdf7] transition-colors hover:bg-neutral-800"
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
