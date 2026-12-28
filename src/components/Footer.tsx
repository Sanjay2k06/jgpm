"use client";

import FooterBlock from "@/components/ui/footer-block";
import { MINISTRY_INFO } from "@/data/ministry";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t, lang } = useLanguage();

  const newsletterLabel =
    lang === "ta"
      ? "மாதாந்திர வாக்குத்தத்தம் & ஜெப அறிவிப்புகள்"
      : lang === "hi"
        ? "मासिक प्रतिज्ञा वचन और प्रार्थना अपडेट"
        : "Receive monthly promise words & prayer updates";

  const newsletterNote =
    lang === "ta"
      ? "மாதம் ஒருமுறை. எப்போது வேண்டுமானாலும் நிறுத்தலாம்."
      : lang === "hi"
        ? "महीने में एक बार। कभी भी अनसब्सक्राइब करें।"
        : "Monthly scripture encouragement. Unsubscribe anytime.";

  const statusLabel =
    lang === "ta"
      ? "தினசரி ஜெபம் • காலை 11:00 – 12:00 IST"
      : lang === "hi"
        ? "दैनिक प्रार्थना • सुबह 11:00 – 12:00 IST"
        : "Daily Prayer Live • 11:00 AM – 12:00 PM IST";

  const leadershipColTitle =
    lang === "ta"
      ? "தலைமை & தொடர்பு"
      : lang === "hi"
        ? "नेतृत्व और संपर्क"
        : "Leadership & Connect";

  return (
    <FooterBlock
      className="italic"
      brand={t.ministry.name}
      tagline={`“${t.ministry.scriptureText}” — ${t.ministry.scriptureRef}`}
      statement={t.home.ctaTitle}
      action={{ label: t.nav.joinPrayer, href: "/prayer" }}
      columns={[
        {
          title: t.footer.navHeading,
          links: [
            { label: t.nav.home, href: "/" },
            { label: t.nav.programs, href: "/programs" },
            { label: t.nav.gallery, href: "/gallery" },
            { label: t.nav.prayerRequest, href: "/prayer" },
            { label: t.nav.donation, href: "/donation" },
            { label: t.nav.contact, href: "/contact" },
          ],
        },
        {
          title: t.footer.fellowshipHeading,
          links: [
            { label: t.ministry.name, href: "/about" },
            { label: "YouTube — Good Part Channel", href: MINISTRY_INFO.youtubeUrl },
            { label: "Facebook — JGPM", href: MINISTRY_INFO.facebookUrl },
          ],
        },
        {
          title: leadershipColTitle,
          links: [
            { label: t.leaders[0]?.name ?? "Sis. Katherine Philip", href: "/about/katherine-philip" },
            { label: t.leaders[1]?.name ?? "Siebert Philip", href: "/about/siebert-philip" },
            { label: MINISTRY_INFO.phone, href: MINISTRY_INFO.phoneHref },
            { label: MINISTRY_INFO.email, href: MINISTRY_INFO.emailHref },
          ],
        },
      ]}
      newsletter={{
        label: newsletterLabel,
        note: newsletterNote,
      }}
      legal={
        <span>
          © 2026 {t.ministry.name} ({t.ministry.channelName}) · {t.ministry.location} ·{" "}
          {t.footer.rights}
        </span>
      }
      status={{ label: statusLabel, href: "/prayer" }}
      wordmark
    />
  );
}
