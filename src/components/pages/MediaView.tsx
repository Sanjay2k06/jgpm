"use client";

import { PageHero } from "@/components/PageHero";
import { MediaCatalog } from "@/components/MediaCatalog";
import { useLanguage } from "@/context/LanguageContext";

export function MediaView() {
  const { t } = useLanguage();

  return (
    <div>
      <PageHero
        eyebrow={t.media.eyebrow}
        title={t.media.title}
        description={t.media.desc}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <MediaCatalog />
      </section>
    </div>
  );
}
