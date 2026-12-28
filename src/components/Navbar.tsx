"use client";

import StaggeredMenu, {
  type StaggeredMenuItem,
  type StaggeredMenuSocialItem,
} from "@/components/ui/StaggeredMenu";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";
import { MINISTRY_INFO } from "@/data/ministry";

export function Navbar() {
  const { t } = useLanguage();

  const menuItems: StaggeredMenuItem[] = [
    { label: t.nav.home, ariaLabel: t.nav.home, link: "/" },
    {
      label: t.nav.about,
      ariaLabel: t.nav.about,
      link: "/about",
      isDropdownOnly: true,
      subItems: [
        {
          label: t.ministry.name,
          link: "/about",
        },
        {
          label: t.leaders[0]?.name ?? "Sis. Katherine Philip",
          link: "/about/katherine-philip",
        },
        {
          label: t.leaders[1]?.name ?? "Siebert Philip",
          link: "/about/siebert-philip",
        },
      ],
    },
    { label: t.nav.programs, ariaLabel: t.nav.programs, link: "/programs" },
    { label: t.nav.gallery, ariaLabel: t.nav.gallery, link: "/gallery" },
    { label: t.nav.prayerRequest, ariaLabel: t.nav.prayerRequest, link: "/prayer" },
    { label: t.nav.donation, ariaLabel: t.nav.donation, link: "/donation" },
    { label: t.nav.contact, ariaLabel: t.nav.contact, link: "/contact" },
  ];

  const socialItems: StaggeredMenuSocialItem[] = [
    { label: "YouTube", link: MINISTRY_INFO.youtubeUrl },
    { label: "Facebook", link: MINISTRY_INFO.facebookUrl },
    { label: "Email", link: MINISTRY_INFO.emailHref },
    { label: "Phone", link: MINISTRY_INFO.phoneHref },
  ];

  return (
    <>
      <StaggeredMenu
        isFixed
        position="right"
        items={menuItems}
        socialItems={socialItems}
        displaySocials
        displayItemNumbering={false}
        headerExtras={<LanguageSwitcher />}
        menuButtonColor="#0a0a0a"
        openMenuButtonColor="#0a0a0a"
        changeMenuColorOnOpen
        colors={["#f4f4f5", "#111111"]}
        accentColor="#0a0a0a"
      />
      <div aria-hidden="true" className="h-0" />
    </>
  );
}
