"use client";

import { PageHero } from "@/components/PageHero";
import { LetsWorkTogether } from "@/components/ui/lets-work-section";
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

      <LetsWorkTogether />
    </div>
  );
}
