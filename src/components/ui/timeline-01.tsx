"use client";

import { motion } from "framer-motion";
import { Calendar, Radio } from "lucide-react";

export interface TimelineItem {
  title: string;
  description: string;
  date: string;
  channel?: string;
  time?: string;
  image?: string;
}

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="relative pl-6 sm:pl-8">
      {/* Vertical timeline spine */}
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-2 w-px bg-[var(--border)] sm:left-3"
      />

      <div className="space-y-8">
        {items.map((item, idx) => (
          <motion.article
            key={`${item.title}-${idx}`}
            initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.55,
              delay: idx * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative rounded-2xl border border-[var(--border)] bg-[#fffdf7] p-5 shadow-sm sm:p-6"
          >
            {/* Timeline dot */}
            <span
              aria-hidden="true"
              className="absolute top-7 -left-[22px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#fffdf7] bg-[#0a0a0a] shadow-sm sm:-left-[27px]"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-dark)]">
                <Calendar className="h-3.5 w-3.5" />
                {item.date}
              </span>
              {item.channel && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[#f7f4ec] px-3 py-0.5 text-xs font-medium text-[#0a0a0a]">
                  <Radio className="h-3 w-3" />
                  {item.channel}
                </span>
              )}
            </div>

            <h4 className="mt-2.5 font-serif text-2xl font-semibold text-[#0a0a0a]">
              {item.title}
            </h4>
            {item.time && (
              <p className="mt-0.5 text-sm font-semibold text-[#5c574f]">
                {item.time}
              </p>
            )}
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              {item.description}
            </p>

            {item.image && (
              <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border)] bg-neutral-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-44 w-full object-cover object-[50%_25%] transition-transform duration-700 hover:scale-105"
                />
              </div>
            )}
          </motion.article>
        ))}
      </div>
    </div>
  );
}

export default Timeline;
