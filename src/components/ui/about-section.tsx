"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { TimelineContent } from "@/components/ui/timeline-animation";
import { VerticalCutReveal } from "@/components/ui/vertical-cut-reveal";
import { FacebookIcon, YoutubeIcon } from "@/components/SocialIcons";
import { MINISTRY_INFO } from "@/data/ministry";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutSection3() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  const leader1 = t.leaders[0];
  const leader2 = t.leaders[1];

  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.14,
        duration: 0.5,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: -16,
      opacity: 0,
    },
  };

  const scaleVariants = {
    visible: (i: number) => ({
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.14,
        duration: 0.55,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      opacity: 0,
    },
  };

  return (
    <section
      className="border-b border-[var(--border)] bg-[#fffdf7] px-4 py-12 sm:px-6 lg:px-10"
      ref={heroRef}
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="relative">
          {/* Header with eyebrow & ministry social icons */}
          <div className="mb-4 flex w-full items-center justify-between lg:absolute lg:top-4 lg:left-0 lg:z-10 lg:mb-8 lg:w-[85%]">
            <div className="flex items-center">
              <TimelineContent
                as="span"
                animationNum={0}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="text-sm font-semibold uppercase tracking-[0.22em] text-[#5c574f] sm:text-base"
              >
                {t.home.aboutEyebrow}
              </TimelineContent>
            </div>

            <div className="flex gap-2.5 sm:gap-3.5">
              <TimelineContent
                as="a"
                animationNum={0}
                timelineRef={heroRef}
                customVariants={revealVariants}
                href={MINISTRY_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-white text-[#0a0a0a] transition-colors hover:border-black sm:h-8 sm:w-8"
              >
                <FacebookIcon className="h-4 w-4" />
              </TimelineContent>
              <TimelineContent
                as="a"
                animationNum={1}
                timelineRef={heroRef}
                customVariants={revealVariants}
                href={MINISTRY_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-white text-[#0a0a0a] transition-colors hover:border-black sm:h-8 sm:w-8"
              >
                <YoutubeIcon className="h-4 w-4" />
              </TimelineContent>
              <TimelineContent
                as="a"
                animationNum={2}
                timelineRef={heroRef}
                customVariants={revealVariants}
                href={MINISTRY_INFO.phoneHref}
                aria-label="Phone"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-white text-[#0a0a0a] transition-colors hover:border-black sm:h-8 sm:w-8"
              >
                <Phone className="h-3.5 w-3.5" />
              </TimelineContent>
              <TimelineContent
                as="a"
                animationNum={3}
                timelineRef={heroRef}
                customVariants={revealVariants}
                href={`mailto:${MINISTRY_INFO.email}`}
                aria-label="Email"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-white text-[#0a0a0a] transition-colors hover:border-black sm:h-8 sm:w-8"
              >
                <Mail className="h-3.5 w-3.5" />
              </TimelineContent>
            </div>
          </div>

          <TimelineContent
            as="figure"
            animationNum={4}
            timelineRef={heroRef}
            customVariants={scaleVariants}
            className="group relative"
          >
            <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
              <defs>
                <clipPath id="clip-inverted" clipPathUnits="objectBoundingBox">
                  <path
                    d="M0.0998072 1H0.422076H0.749756C0.767072 1 0.774207 0.961783 0.77561 0.942675V0.807325C0.777053 0.743631 0.791844 0.731953 0.799059 0.734076H0.969813C0.996268 0.730255 1.00088 0.693206 0.999875 0.675159V0.0700637C0.999875 0.0254777 0.985045 0.00477707 0.977629 0H0.902473C0.854975 0 0.890448 0.138535 0.850165 0.138535H0.0204424C0.00408849 0.142357 0 0.180467 0 0.199045V0.410828C0 0.449045 0.0136283 0.46603 0.0204424 0.469745H0.0523086C0.0696245 0.471019 0.0735527 0.497877 0.0733523 0.511146V0.915605C0.0723903 0.983121 0.090588 1 0.0998072 1Z"
                    fill="#D9D9D9"
                  />
                </clipPath>
              </defs>
            </svg>
            <div
              className="aspect-[100/42] w-full overflow-hidden bg-neutral-100"
              style={{ clipPath: "url(#clip-inverted)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/about-ministry.jpg"
                alt={t.ministry.name}
                className="h-full w-full object-cover object-[50%_28%]"
              />
            </div>
          </TimelineContent>

          {/* Stats / Ministry Highlights */}
          <div className="flex flex-wrap items-center justify-between py-4 text-sm lg:justify-start">
            <TimelineContent
              as="div"
              animationNum={5}
              timelineRef={heroRef}
              customVariants={revealVariants}
              className="flex flex-wrap gap-4"
            >
              <div className="mb-2 flex items-center gap-2 text-sm sm:text-lg">
                <span className="font-bold text-[#0a0a0a]">
                  {t.ministry.dailyPrayerTime}
                </span>
                <span className="text-[#5c574f]">
                  {t.ministry.dailyPrayerPlatform}
                </span>
                <span className="text-neutral-300">|</span>
              </div>
              <div className="mb-2 flex items-center gap-2 text-sm sm:text-lg">
                <span className="font-bold text-[#0a0a0a]">
                  {t.ministry.channelName}
                </span>
                <span className="text-[#5c574f]">{t.ministry.location}</span>
              </div>
            </TimelineContent>

            <div className="flex flex-col gap-2 lg:absolute lg:right-0 lg:bottom-16 lg:gap-0">
              <TimelineContent
                as="div"
                animationNum={6}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="mb-2 flex items-center gap-2 text-3xl sm:text-4xl lg:text-5xl"
              >
                <span className="font-serif font-semibold text-[#0a0a0a]">
                  {t.ministry.scriptureRef}
                </span>
              </TimelineContent>
              <TimelineContent
                as="div"
                animationNum={7}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="mb-2 flex items-center gap-2 text-sm sm:text-lg"
              >
                <span className="font-semibold text-[#0a0a0a]">
                  {t.home.prayerCardTitle}
                </span>
                <span className="block text-neutral-300 lg:hidden">|</span>
              </TimelineContent>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="mt-4 grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            <h2 className="mb-6 font-serif text-4xl font-semibold !leading-[1.08] text-[#0a0a0a] sm:text-5xl md:text-6xl">
              <VerticalCutReveal
                splitBy="words"
                staggerDuration={0.08}
                staggerFrom="first"
                reverse={true}
                transition={{
                  type: "spring",
                  stiffness: 250,
                  damping: 30,
                }}
              >
                {t.home.aboutTitle}
              </VerticalCutReveal>
            </h2>

            <TimelineContent
              as="div"
              animationNum={8}
              timelineRef={heroRef}
              customVariants={revealVariants}
              className="grid gap-6 text-[#5c574f] md:grid-cols-2"
            >
              <TimelineContent
                as="div"
                animationNum={9}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="space-y-4 text-base sm:text-lg"
              >
                <p className="leading-relaxed">{t.home.aboutDesc}</p>
                <p className="font-serif text-xl italic leading-relaxed text-[#0a0a0a] sm:text-2xl">
                  “{t.ministry.scriptureText}”
                </p>
              </TimelineContent>

              <TimelineContent
                as="div"
                animationNum={10}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="space-y-4 text-base sm:text-lg"
              >
                <p className="leading-relaxed">
                  {t.home.aboutBodyPrefix}{" "}
                  <strong className="text-[#0a0a0a]">
                    {t.ministry.channelName}
                  </strong>
                  , {t.home.aboutBodySuffix}
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-base font-semibold text-[#0a0a0a] underline decoration-[var(--accent)] decoration-2 underline-offset-4 hover:text-[#5c574f]"
                >
                  <span>{t.home.aboutBtn}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </TimelineContent>
            </TimelineContent>
          </div>

          <div className="md:col-span-1">
            <div className="flex flex-col items-start md:items-end md:text-right">
              <TimelineContent
                as="div"
                animationNum={11}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="mb-1 font-serif text-3xl font-bold text-[#0a0a0a]"
              >
                {t.ministry.name}
              </TimelineContent>
              <TimelineContent
                as="div"
                animationNum={12}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="mb-5 text-base text-[#5c574f]"
              >
                {t.ministry.channelName} • {t.ministry.location}
              </TimelineContent>

              <TimelineContent
                as="div"
                animationNum={13}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="mb-6 flex flex-col gap-2.5 text-base"
              >
                {leader1 && (
                  <Link
                    href="/about/katherine-philip"
                    className="font-semibold text-[#0a0a0a] underline-offset-4 hover:underline"
                  >
                    {leader1.name} —{" "}
                    <span className="font-normal text-[#5c574f]">
                      {leader1.role}
                    </span>
                  </Link>
                )}
                {leader2 && (
                  <Link
                    href="/about/siebert-philip"
                    className="font-semibold text-[#0a0a0a] underline-offset-4 hover:underline"
                  >
                    {leader2.name} —{" "}
                    <span className="font-normal text-[#5c574f]">
                      {leader2.role}
                    </span>
                  </Link>
                )}
              </TimelineContent>

              <TimelineContent
                as="div"
                animationNum={14}
                timelineRef={heroRef}
                customVariants={revealVariants}
              >
                <Link
                  href="/prayer"
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-semibold text-[#fffdf7] shadow-sm transition-all duration-300 hover:gap-3 hover:bg-neutral-800"
                >
                  <span>{t.home.joinPrayerBtn}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </TimelineContent>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
