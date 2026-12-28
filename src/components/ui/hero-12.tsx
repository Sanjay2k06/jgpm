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
    <section className="w-full bg-white pt-24 sm:pt-28">
      <Wrapper
        className="mx-auto w-full max-w-[1440px] px-4 pb-8 sm:px-6 sm:pb-10 lg:px-10"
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
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0075de]">
              {established}
            </p>
          )}
          <h1 className="font-serif text-4xl font-bold uppercase leading-[0.98] tracking-tight text-[#0d0d0d] [text-wrap:balance] sm:text-6xl lg:text-7xl">
            {title}
          </h1>
        </Item>

        <Item
          className="mt-6 flex flex-col gap-5 sm:mt-8 sm:flex-row sm:items-end sm:justify-between"
          {...(animate ? { variants: item } : {})}
        >
          {description ? (
            <p className="max-w-xl text-sm leading-relaxed text-[#615d59] sm:text-base">
              {description}
            </p>
          ) : (
            <div />
          )}

          {primaryCTA?.ctaEnabled && primaryCTA.link && (
            <Link
              href={primaryCTA.link}
              className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#000000] py-2 pr-2 pl-5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-sm transition-colors hover:bg-black/75 sm:text-sm"
            >
              <span>{primaryCTA.text}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          )}
        </Item>
      </Wrapper>

      {/* Full-Bleed Edge-to-Edge Hero Photo Showcase */}
      <div className="relative h-[380px] w-full overflow-hidden bg-neutral-200 sm:h-[520px] lg:h-[640px]">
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
      </div>
    </section>
  );
}

export default Hero12;
