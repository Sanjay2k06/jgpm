"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronUp, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ScrollReveal";

export interface Feature {
  step: string;
  title?: string;
  content: string;
  image: string;
}

interface FeatureStepsProps {
  features: Feature[];
  className?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  autoPlayInterval?: number;
  imageHeight?: string;
}

export function FeatureSteps({
  features,
  className,
  eyebrow,
  title = "What We Do",
  description,
  autoPlayInterval = 4000,
  imageHeight = "h-[420px]",
}: FeatureStepsProps) {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      if (progress < 100) {
        setProgress((prev) => prev + 100 / (autoPlayInterval / 100));
      } else {
        setCurrentFeature((prev) => (prev + 1) % features.length);
        setProgress(0);
      }
    }, 100);

    return () => clearInterval(timer);
  }, [progress, features.length, autoPlayInterval]);

  const goPrev = () => {
    setCurrentFeature((prev) => (prev - 1 + features.length) % features.length);
    setProgress(0);
  };

  const goNext = () => {
    setCurrentFeature((prev) => (prev + 1) % features.length);
    setProgress(0);
  };

  return (
    <div className={cn("w-full px-4 py-10 sm:px-6 lg:px-10", className)}>
      <div className="mx-auto w-full max-w-[1600px]">
        <ScrollReveal className="mx-auto mb-8 max-w-3xl text-center">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
              {eyebrow}
            </p>
          )}
          <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
            {title}
          </h2>
          {description && (
            <p className="mt-3 text-lg leading-relaxed text-[var(--muted)]">
              {description}
            </p>
          )}
        </ScrollReveal>

        <div className="flex flex-col gap-8 md:grid md:grid-cols-12 md:items-center md:gap-10">
          {/* Left: Step List with Top & Bottom Arrow Controls */}
          <div className="order-2 flex flex-col gap-3 md:order-1 md:col-span-6">
            <div>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous item"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[#fffdf7] text-black shadow-2xs transition-colors hover:bg-black hover:text-[#fffdf7]"
              >
                <ChevronUp className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-5">
              {features.map((feature, index) => (
                <ScrollReveal key={feature.step + index} delay={index * 90}>
                  <motion.button
                    type="button"
                    onClick={() => {
                      setCurrentFeature(index);
                      setProgress(0);
                    }}
                    className="flex w-full cursor-pointer items-start gap-4 text-left md:gap-6"
                    initial={{ opacity: 0.4 }}
                    animate={{ opacity: index === currentFeature ? 1 : 0.45 }}
                    transition={{ duration: 0.4 }}
                  >
                    <motion.div
                      className={cn(
                        "mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold transition-transform md:h-10 md:w-10",
                        index === currentFeature
                          ? "scale-110 border-black bg-black text-[#fffdf7]"
                          : "border-neutral-300 bg-[#f7f4ec] text-neutral-700"
                      )}
                    >
                      {index <= currentFeature ? (
                        <span>✓</span>
                      ) : (
                        <span>{index + 1}</span>
                      )}
                    </motion.div>

                    <div className="flex-1">
                      <h3 className="font-serif text-2xl font-semibold text-[var(--foreground)] md:text-3xl">
                        {feature.title || feature.step}
                      </h3>
                      <p className="mt-1 text-base leading-relaxed text-[var(--muted)] md:text-lg">
                        {feature.content}
                      </p>
                    </div>
                  </motion.button>
                </ScrollReveal>
              ))}
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={goNext}
                aria-label="Next item"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[#fffdf7] text-black shadow-2xs transition-colors hover:bg-black hover:text-[#fffdf7]"
              >
                <ChevronDown className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Right: Clear Full-Clarity Image */}
          <ScrollReveal
            delay={120}
            className={cn(
              "order-1 relative w-full overflow-hidden rounded-3xl border border-[var(--border)] bg-black shadow-md md:order-2 md:col-span-6",
              imageHeight
            )}
          >
            <AnimatePresence mode="wait">
              {features.map(
                (feature, index) =>
                  index === currentFeature && (
                    <motion.div
                      key={index}
                      className="absolute inset-0 overflow-hidden rounded-3xl"
                      initial={{ y: 60, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -60, opacity: 0 }}
                      transition={{ duration: 0.45, ease: "easeInOut" }}
                    >
                      <Image
                        src={feature.image}
                        alt={feature.title || feature.step}
                        className="h-full w-full object-cover"
                        width={1000}
                        height={700}
                      />
                    </motion.div>
                  )
              )}
            </AnimatePresence>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}

export default FeatureSteps;
