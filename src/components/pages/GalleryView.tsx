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
    <div className="bg-white text-[#0d0d0d]">
      <PageHero
        eyebrow={t.splash["/gallery"].eyebrow}
        title={t.splash["/gallery"].title}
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
            className="relative flex max-h-[90vh] max-w-[92vw] items-center justify-center"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close image"
              className="fixed top-5 right-5 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/80 text-white shadow-lg transition-colors hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeItem.src}
              alt=""
              className="max-h-[88vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
