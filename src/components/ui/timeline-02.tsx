"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Timeline02Item {
  year: string;
  label?: string;
  title: string;
  description: string;
  image: string;
  link?: string;
  linkLabel?: string;
  badge?: string;
}

interface TimelineProps {
  items?: Timeline02Item[];
  className?: string;
}

const defaultItems: Timeline02Item[] = [
  {
    year: "Daily, 11:00 AM – 12:00 PM IST • Google Meet",
    title: "Good Part Prayer Time",
    description:
      "A dedicated daily hour of corporate intercession, thanksgiving, and waiting on the Lord together in unity.",
    image: "/gallery/08.jpg",
    badge: "Daily Online Fellowship",
    link: "/prayer",
    linkLabel: "Join Daily Prayer",
  },
  {
    year: "Weekly & Special Broadcasts • YouTube",
    title: "Good Part Channel",
    description:
      "Streaming Christ-centered sermons, worship series, and motivational devotionals from Chennai to homes worldwide.",
    image: "/gallery/10.jpg",
    badge: "YouTube Broadcasts & Worship",
    link: "/programs",
    linkLabel: "View Programs",
  },
  {
    year: "1st of Every Month • YouTube & Facebook",
    title: "Monthly Promise Word",
    description:
      "Each month opens with a prayerfully sought Word of Promise to anchor believers in faith, peace, and obedience.",
    image: "/gallery/06.jpg",
    badge: "Scriptural Direction & Hope",
    link: "/programs",
    linkLabel: "View Programs",
  },
  {
    year: "Ongoing Fellowship • Facebook & Direct Contact",
    title: "Online Community Care",
    description:
      "Sharing daily encouragement, ministry updates, and personal prayer support for families and individuals.",
    image: "/gallery/09.jpg",
    badge: "Devotionals & Prayer Support",
    link: "/contact",
    linkLabel: "Connect With Us",
  },
];

export const Timeline = ({
  items = defaultItems,
  className,
}: TimelineProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const count = items.length;
  const activeItem = items[activeIndex] ?? items[0];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });
  const horizontalRevealX = useTransform(scrollYProgress, [0, 1], [64, 0]);
  const horizontalRevealOpacity = useTransform(scrollYProgress, [0, 0.6], [0.25, 1]);

  useEffect(() => {
    if (count <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % count);
    }, 5000);
    return () => window.clearInterval(id);
  }, [count]);

  if (!activeItem || count === 0) return null;

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % count);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta > 0) handleNext();
    else handlePrev();
  };

  return (
    <motion.div
      ref={containerRef}
      style={{ x: horizontalRevealX, opacity: horizontalRevealOpacity }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={cn("w-full overflow-x-clip touch-pan-y select-none", className)}
    >
      <div className="w-full overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={`${activeItem.title}-${activeIndex}`}
            custom={direction}
            initial={{ opacity: 0, x: direction * 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -36 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="flex flex-col items-start gap-4 lg:col-span-6">
              {activeItem.badge && (
                <motion.span
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.05 }}
                  className="inline-flex h-7 items-center rounded-full border border-[var(--border)] bg-[#f7f4ec] px-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#5c574f]"
                >
                  {activeItem.badge}
                </motion.span>
              )}

              <motion.h3
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-[#0a0a0a] sm:text-5xl lg:text-6xl"
              >
                {activeItem.title}
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent-dark)]"
              >
                {activeItem.year}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="max-w-xl text-base leading-relaxed text-[#5c574f] sm:text-lg"
              >
                {activeItem.description}
              </motion.p>

              {activeItem.link && (
                <Link
                  href={activeItem.link}
                  className="group mt-1 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#0a0a0a] underline decoration-[var(--accent)] decoration-2 underline-offset-4 transition-colors hover:text-[#5c574f]"
                >
                  <span>{activeItem.linkLabel ?? "Learn More"}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              )}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="w-full lg:col-span-6"
            >
              <div className="aspect-[11/9] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[#f5f2eb] shadow-sm md:aspect-[6/4] lg:aspect-[11/9]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                  draggable={false}
                />
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Arrow Controls & Slide Dots */}
      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous"
          className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[#0a0a0a] text-[#fffdf7] shadow-sm transition-all hover:bg-neutral-800 active:scale-95"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2">
          {items.map((item, idx) => (
            <button
              key={`${item.title}-dot-${idx}`}
              type="button"
              onClick={() => {
                setDirection(idx > activeIndex ? 1 : -1);
                setActiveIndex(idx);
              }}
              aria-label={item.title}
              className={cn(
                "h-2.5 cursor-pointer rounded-full transition-all duration-300",
                idx === activeIndex
                  ? "w-8 bg-[#0a0a0a]"
                  : "w-2.5 bg-neutral-300 hover:bg-neutral-400"
              )}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next"
          className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[#0a0a0a] text-[#fffdf7] shadow-sm transition-all hover:bg-neutral-800 active:scale-95"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </motion.div>
  );
};

export default Timeline;
