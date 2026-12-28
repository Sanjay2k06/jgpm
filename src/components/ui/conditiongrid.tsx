"use client";

import { MoveUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";
import { MINISTRY_INFO } from "@/data/ministry";
import { useLanguage } from "@/context/LanguageContext";

const YOUTUBE_VIDEOS = [
  {
    id: "Mm163baHMPo",
    url: "https://www.youtube.com/watch?v=Mm163baHMPo",
    thumb: "https://i.ytimg.com/vi/Mm163baHMPo/hqdefault.jpg",
  },
  {
    id: "LITwS9Hwauw",
    url: "https://www.youtube.com/watch?v=LITwS9Hwauw",
    thumb: "https://i.ytimg.com/vi/LITwS9Hwauw/hqdefault.jpg",
  },
  {
    id: "XdLx2u45QV4",
    url: "https://www.youtube.com/watch?v=XdLx2u45QV4",
    thumb: "https://i.ytimg.com/vi/XdLx2u45QV4/hqdefault.jpg",
  },
  {
    id: "ghq-wq8_hOk",
    url: "https://www.youtube.com/watch?v=ghq-wq8_hOk",
    thumb: "https://i.ytimg.com/vi/ghq-wq8_hOk/hqdefault.jpg",
  },
];

export default function ConditionGrid() {
  const { t } = useLanguage();
  const items = t.mediaItems.slice(0, 4);

  return (
    <div className="mx-auto grid w-full max-w-[1600px] grid-cols-12 gap-4 overflow-hidden px-4 pb-6 sm:px-6 lg:px-10">
      {items.map((item, index) => {
        let colSpanClass = "col-span-12 sm:col-span-6";
        if (index === 0) {
          colSpanClass = "col-span-12 sm:col-span-5";
        } else if (index === 1) {
          colSpanClass = "col-span-12 sm:col-span-7";
        } else if (index === items.length - 2) {
          colSpanClass = "col-span-12 sm:col-span-7";
        } else if (index === items.length - 1) {
          colSpanClass = "col-span-12 sm:col-span-5";
        }

        const video = YOUTUBE_VIDEOS[index] ?? YOUTUBE_VIDEOS[0];

        return (
          <motion.article
            key={item.id}
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            className={`group relative h-[280px] overflow-hidden rounded-2xl border border-[var(--border)] sm:h-[340px] lg:h-[380px] ${colSpanClass}`}
          >
            <a
              href={video?.url ?? MINISTRY_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch ${item.title} on YouTube`}
              className="block h-full w-full"
            >
              <div className="h-full w-full">
                <Image
                  src={video.thumb}
                  alt={item.title}
                  height={600}
                  width={1200}
                  className="h-full w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/55 via-black/15 to-transparent p-4 lg:p-5">
                <div className="rounded-xl bg-black px-4 py-2.5 text-[#fffdf7] shadow-md">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/75">
                    {t.media.categories[item.categoryKey]} • {item.scripture}
                  </p>
                  <h3 className="mt-0.5 font-serif text-base font-semibold lg:text-xl">
                    {item.title}
                  </h3>
                </div>
                <div className="grid h-10 w-10 shrink-0 place-content-center rounded-full bg-black text-[#fffdf7] shadow-md transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 lg:h-12 lg:w-12">
                  <MoveUpRight className="h-5 w-5" />
                </div>
              </div>
            </a>
          </motion.article>
        );
      })}
    </div>
  );
}
