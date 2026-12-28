"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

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
    year: "01",
    label: "Daily Prayer",
    title: "Good Part Prayer Time",
    description:
      "A dedicated daily hour of corporate intercession, thanksgiving, and waiting on the Lord together in unity. (Daily, 11:00 AM – 12:00 PM IST • Google Meet)",
    image: "/gallery/08.jpg",
    badge: "Daily Online Fellowship",
    link: "/prayer",
    linkLabel: "Join Daily Prayer",
  },
  {
    year: "02",
    label: "YouTube",
    title: "Good Part Channel",
    description:
      "Streaming Christ-centered sermons, worship series, and motivational devotionals from Chennai to homes worldwide. (Weekly & Special Broadcasts • YouTube)",
    image: "/gallery/10.jpg",
    badge: "YouTube Broadcasts & Worship",
    link: "/media",
    linkLabel: "Browse Media",
  },
  {
    year: "03",
    label: "Monthly",
    title: "Monthly Promise Word",
    description:
      "Each month opens with a prayerfully sought Word of Promise to anchor believers in faith, peace, and obedience. (1st of Every Month • YouTube & Facebook)",
    image: "/gallery/06.jpg",
    badge: "Scriptural Direction & Hope",
    link: "/programs",
    linkLabel: "View Programs",
  },
  {
    year: "04",
    label: "Fellowship",
    title: "Online Community Care",
    description:
      "Sharing daily encouragement, ministry updates, and personal prayer support for families and individuals. (Ongoing Fellowship • Facebook & Direct Contact)",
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
  const activeItem = items[activeIndex] ?? items[0];
  const listRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hasInteracted = useRef(false);

  useEffect(() => {
    if (!hasInteracted.current) return;
    const container = listRef.current;
    const activeBtn = buttonRefs.current[activeIndex];
    if (!container || !activeBtn) return;

    const top =
      activeBtn.offsetTop -
      container.clientHeight / 2 +
      activeBtn.clientHeight / 2;
    const left =
      activeBtn.offsetLeft -
      container.clientWidth / 2 +
      activeBtn.clientWidth / 2;

    container.scrollTo({
      top: Math.max(0, top),
      left: Math.max(0, left),
      behavior: "smooth",
    });
  }, [activeIndex]);

  if (!activeItem) return null;

  return (
    <div className={cn("w-full", className)}>
      <div className="grid grid-cols-12 gap-6 lg:gap-8">
        <div className="relative col-span-12 flex w-full shrink-0 flex-col items-center lg:col-span-2 lg:w-auto">
          <div
            ref={listRef}
            className="no-scrollbar flex w-full snap-x flex-row gap-3 overflow-auto px-2 py-2 lg:h-[420px] lg:snap-y lg:flex-col lg:gap-4 lg:px-0 lg:py-24"
          >
            {items.map((item, index) => {
              const isActive = activeIndex === index;
              return (
                <Button
                  variant={isActive ? "default" : "outline"}
                  key={`${item.year}-${index}`}
                  ref={(el) => {
                    buttonRefs.current[index] = el;
                  }}
                  onClick={() => {
                    hasInteracted.current = true;
                    setActiveIndex(index);
                  }}
                  className={cn(
                    "shrink-0 snap-center rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300",
                    isActive
                      ? "bg-[#0a0a0a] text-[#fffdf7] hover:bg-neutral-800"
                      : "border-[var(--border)] bg-white text-[#0a0a0a] hover:border-black"
                  )}
                >
                  <span className="tracking-tight">
                    {item.label ?? item.year}
                  </span>
                </Button>
              );
            })}
          </div>

          {/* Gradient Overlays */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-20 bg-gradient-to-b from-[#fffdf7] to-transparent lg:block" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden h-20 bg-gradient-to-t from-[#fffdf7] to-transparent lg:block" />
        </div>

        <div className="col-span-12 flex w-full flex-1 flex-col items-center gap-10 overflow-hidden lg:col-span-10 lg:flex-row lg:gap-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeItem.year}-${activeIndex}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="grid w-full flex-1 grid-cols-1 items-center gap-8 lg:grid-cols-11"
            >
              <div className="flex flex-1 flex-col items-start gap-3 lg:col-span-6 lg:pe-6">
                {activeItem.badge && (
                  <span className="inline-flex h-7 items-center rounded-full border border-[var(--border)] bg-[#f7f4ec] px-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#5c574f]">
                    {activeItem.badge}
                  </span>
                )}
                <h3 className="font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-[#0a0a0a] sm:text-5xl lg:text-6xl">
                  {activeItem.title}
                </h3>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent-dark)]">
                  {activeItem.year}
                </p>
                <p className="max-w-xl text-base leading-relaxed text-[#5c574f] sm:text-lg">
                  {activeItem.description}
                </p>
              </div>

              <div className="flex w-full flex-col gap-4 lg:col-span-5">
                <div className="aspect-[11/9] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[#f5f2eb] shadow-sm md:aspect-[6/4] lg:aspect-[11/9]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeItem.image}
                    alt={activeItem.title}
                    className="h-full w-full object-cover object-[50%_25%]"
                  />
                </div>

                {activeItem.link && (
                  <Link
                    href={activeItem.link}
                    className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#0a0a0a] transition-colors hover:text-[#5c574f]"
                  >
                    <span>{activeItem.linkLabel ?? "Learn More"}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
