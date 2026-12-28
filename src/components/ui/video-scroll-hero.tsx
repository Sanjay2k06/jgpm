"use client";

import React, { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

interface VideoScrollHeroProps {
  videoSrc?: string;
  posterImage?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children?: ReactNode;
  enableAnimations?: boolean;
  className?: string;
  startScale?: number;
}

export function VideoScrollHero({
  videoSrc,
  posterImage = "/gallery/48.jpg",
  eyebrow,
  title,
  description,
  children,
  enableAnimations = true,
  className = "",
  startScale = 0.42,
}: VideoScrollHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const shouldAnimate = enableAnimations && !shouldReduceMotion;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [startScale, 1]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], [24, 0]);

  return (
    <div className={`relative ${className}`}>
      <div ref={containerRef} className="relative h-[180vh] bg-white">
        {/* Sticky Scaling Container */}
        <div className="sticky top-0 z-10 flex h-screen w-full items-center justify-center overflow-hidden">
          <motion.div
            className="relative flex h-full w-full items-center justify-center will-change-transform"
            style={shouldAnimate ? { scale } : undefined}
          >
            <motion.div
              className="relative h-screen w-screen overflow-hidden bg-black shadow-2xl"
              style={shouldAnimate ? { borderRadius } : undefined}
            >
              {videoSrc ? (
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  poster={posterImage}
                  className="h-full w-full object-cover object-center"
                >
                  <source src={videoSrc} type="video/mp4" />
                </video>
              ) : (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={posterImage}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              )}

              {/* Dark Overlay + Ministry Content */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-black/70 via-black/55 to-black/75 p-5 sm:p-10"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15, duration: 0.6 }}
              >
                <div className="mx-auto max-w-3xl text-center text-[#fffdf7]">
                  {eyebrow && (
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ffeeb3] sm:text-xs">
                      {eyebrow}
                    </p>
                  )}
                  {title && (
                    <motion.h2
                      className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-[#fffdf7] sm:text-5xl lg:text-6xl"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.2,
                        duration: 0.6,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {title}
                    </motion.h2>
                  )}
                  {description && (
                    <motion.p
                      className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-lg"
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.28,
                        duration: 0.6,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {description}
                    </motion.p>
                  )}
                  {children && <div className="mt-7">{children}</div>}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default VideoScrollHero;
