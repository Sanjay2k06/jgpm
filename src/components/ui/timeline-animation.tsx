"use client";

import React, { type ComponentPropsWithoutRef, type ElementType, type RefObject } from "react";
import { motion, useInView, type Variants } from "framer-motion";

type TimelineContentProps<T extends ElementType = "div"> = {
  children?: React.ReactNode;
  animationNum: number;
  className?: string;
  timelineRef: RefObject<HTMLElement | null>;
  as?: T;
  customVariants?: Variants;
  once?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export function TimelineContent<T extends ElementType = "div">({
  children,
  animationNum,
  timelineRef,
  className,
  as,
  customVariants,
  once = true,
  ...props
}: TimelineContentProps<T>) {
  const defaultSequenceVariants: Variants = {
    visible: (i: number) => ({
      filter: "blur(0px)",
      y: 0,
      opacity: 1,
      transition: {
        delay: i * 0.25,
        duration: 0.5,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: 0,
      opacity: 0,
    },
  };

  const sequenceVariants = customVariants || defaultSequenceVariants;
  const isInView = useInView(timelineRef, { once, amount: 0.15 });
  const MotionComponent = motion.create((as || "div") as ElementType);

  return (
    <MotionComponent
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      custom={animationNum}
      variants={sequenceVariants}
      className={className}
      {...(props as Record<string, unknown>)}
    >
      {children}
    </MotionComponent>
  );
}
