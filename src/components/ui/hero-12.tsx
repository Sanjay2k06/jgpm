"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import { type CtaProps } from "@/components/ui/hero-12-utils/cta";
import { HeroBackdrop } from "@/components/HeroBackdrop";

export interface Hero12Props {
  title: string;
  established?: string;
  description?: string;
  backgroundImage?: string;
  backgroundAlt?: string;
  useSlideshow?: boolean;
  animation?: "none" | "subtle";
  primaryCTA: CtaProps;
  variant?: "standard" | "compact";
}

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero12({
  title,
  established,
  description,
  backgroundImage,
  backgroundAlt = "",
  useSlideshow = true,
  animation = "subtle",
  primaryCTA,
}: Readonly<Hero12Props>) {
  const reduce = useReducedMotion();
  const animate = animation === "subtle" && !reduce;

  const Wrapper = animate ? motion.div : "div";
  const Item = animate ? motion.div : "div";

  return (
    <section className="w-full bg-[#fffdf7] pt-24 pb-6 sm:pt-28 sm:pb-10">
      <Wrapper
        className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10"
        {...(animate
          ? {
              variants: container,
              initial: "hidden",
              animate: "visible",
            }
          : {})}
      >
        <Item
          className="max-w-4xl"
          {...(animate ? { variants: item } : {})}
        >
          {established && (
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#5c574f]">
              {established}
            </p>
          )}
          <h1 className="font-serif text-4xl font-bold uppercase leading-[0.98] tracking-tight text-[#0a0a0a] [text-wrap:balance] sm:text-6xl lg:text-7xl">
            {title}
          </h1>
        </Item>

        <Item
          className="mt-6 flex flex-col gap-5 sm:mt-8 sm:flex-row sm:items-end sm:justify-between"
          {...(animate ? { variants: item } : {})}
        >
          {description ? (
            <p className="max-w-xl text-sm leading-relaxed text-[#5c574f] sm:text-base">
              {description}
            </p>
          ) : (
            <div />
          )}

          {primaryCTA?.ctaEnabled && primaryCTA.link && (
            <Link
              href={primaryCTA.link}
              className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#0a0a0a] py-2 pr-2 pl-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#fffdf7] shadow-sm transition-colors hover:bg-neutral-800 sm:text-sm"
            >
              <span>{primaryCTA.text}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          )}
        </Item>

        {/* Rounded Full-Width Hero Photo Showcase */}
        <Item
          className="relative mt-8 h-[360px] w-full overflow-hidden rounded-3xl bg-neutral-200 shadow-sm sm:mt-10 sm:h-[500px] lg:h-[620px]"
          {...(animate ? { variants: item } : {})}
        >
          {useSlideshow ? (
            <HeroBackdrop />
          ) : backgroundImage ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={backgroundImage}
              alt={backgroundAlt}
              decoding="async"
              className="h-full w-full object-cover object-[50%_20%]"
            />
          ) : null}
        </Item>
      </Wrapper>
    </section>
  );
}

export default Hero12;
