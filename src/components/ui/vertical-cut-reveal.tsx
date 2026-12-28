"use client";

import React, { useMemo, useRef } from "react";
import { motion, useInView, type Transition } from "framer-motion";
import { cn } from "@/lib/utils";

interface VerticalCutRevealProps {
  children: React.ReactNode;
  reverse?: boolean;
  transition?: Transition;
  splitBy?: "words" | "characters";
  staggerDuration?: number;
  staggerFrom?: "first" | "last" | "center";
  containerClassName?: string;
  wordLevelClassName?: string;
  elementLevelClassName?: string;
}

export function VerticalCutReveal({
  children,
  reverse = false,
  transition = {
    type: "spring",
    stiffness: 190,
    damping: 22,
  },
  splitBy = "words",
  staggerDuration = 0.08,
  staggerFrom = "first",
  containerClassName,
  wordLevelClassName,
  elementLevelClassName,
}: VerticalCutRevealProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const text = typeof children === "string" ? children : String(children ?? "");

  const items = useMemo(() => {
    if (splitBy === "characters") {
      return text.split("");
    }
    return text.split(/\s+/).filter(Boolean);
  }, [text, splitBy]);

  const getStaggerDelay = (index: number) => {
    const total = items.length;
    if (staggerFrom === "last") {
      return (total - 1 - index) * staggerDuration;
    }
    if (staggerFrom === "center") {
      const center = Math.floor(total / 2);
      return Math.abs(center - index) * staggerDuration;
    }
    return index * staggerDuration;
  };

  return (
    <span
      ref={ref}
      className={cn("inline-flex flex-wrap gap-x-[0.26em] gap-y-1", containerClassName)}
    >
      {items.map((item, index) => (
        <span
          key={`${item}-${index}`}
          className={cn("inline-flex overflow-hidden", wordLevelClassName)}
        >
          <motion.span
            initial={{ y: reverse ? "-100%" : "100%", opacity: 0 }}
            animate={
              isInView
                ? { y: "0%", opacity: 1 }
                : { y: reverse ? "-100%" : "100%", opacity: 0 }
            }
            transition={{
              ...transition,
              delay: getStaggerDelay(index),
            }}
            className={cn("inline-block", elementLevelClassName)}
          >
            {item}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default VerticalCutReveal;
