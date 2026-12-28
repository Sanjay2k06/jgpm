"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return prefersReducedMotion;
}

const DESKTOP_WIDTH = 1200;
const TABLET_MIN_WIDTH = 768;

const DEPTH_MIN = -1;
const DEPTH_MAX = 1;
const Z_INDEX_MIN = 1;

gsap.registerPlugin(ScrollTrigger);

const defaultItems: CircularSplitRollItem[] = [
  {
    id: 0,
    title: "Good Part Prayer Time",
    subtitle: "Daily • 11:00 AM – 12:00 PM IST",
    image: "/gallery/08.jpg",
    alt: "Good Part Prayer Time",
  },
  {
    id: 1,
    title: "Good Part Channel",
    subtitle: "YouTube Broadcasts & Worship",
    image: "/gallery/10.jpg",
    alt: "Good Part Channel",
  },
  {
    id: 2,
    title: "Monthly Promise Word",
    subtitle: "1st of Every Month",
    image: "/gallery/06.jpg",
    alt: "Monthly Promise Word",
  },
  {
    id: 3,
    title: "Online Community Care",
    subtitle: "Ongoing Fellowship",
    image: "/gallery/09.jpg",
    alt: "Online Community Care",
  },
];

function wrapProgress(value: number) {
  let wrappedValue = value % 1;

  if (wrappedValue < 0) {
    wrappedValue += 1;
  }

  return wrappedValue;
}

function getCircularPosition(
  progress: number,
  radiusX: number,
  radiusY: number,
  angleOffset = 0
) {
  const angle = progress * Math.PI * 2 + angleOffset;

  return {
    angle,
    x: Math.sin(angle) * radiusX,
    y: Math.cos(angle) * radiusY,
    verticalDepth: Math.cos(angle),
    horizontalDepth: Math.sin(angle),
  };
}

function getStrength(value: number) {
  return gsap.utils.clamp(
    0,
    1,
    gsap.utils.mapRange(DEPTH_MIN, DEPTH_MAX, 0, 1, value)
  );
}

function shapeFocus(strength: number, start = 0.42, power = 2.8) {
  const normalized = gsap.utils.clamp(0, 1, (strength - start) / (1 - start));
  return Math.pow(normalized, power);
}

export interface CircularSplitRollItem {
  id?: string | number;
  title?: string;
  subtitle?: string;
  image?: string;
  alt?: string;
}

interface CircularSplitRollCompProps {
  items?: CircularSplitRollItem[];
  className?: string;
  background?: string;
  titleColor?: string;
  sectionHeight?: number;
  leftRadiusX?: number;
  leftRadiusY?: number;
  rightRadiusX?: number;
  rightRadiusY?: number;
  imageCardWidth?: number;
  imageCardHeight?: number;
  titleSize?: string;
  pinSpacing?: boolean;
  scrub?: number;
  textCenterScale?: number;
  textSideScale?: number;
  textCenterOpacity?: number;
  textSideOpacity?: number;
  imageCenterScale?: number;
  imageSideScale?: number;
  imageCenterOpacity?: number;
  imageSideOpacity?: number;
  textFocusStart?: number;
  textFocusPower?: number;
  imageFocusStart?: number;
  imageFocusPower?: number;
  leftAngleOffset?: number;
  rightAngleOffset?: number;
  focusPhase?: number;
  leftDepthMax?: number;
  rightDepthMax?: number;
  columnSpreadVw?: number;
  columnOffsetPx?: number;
  gridImageClassName?: string;
  gridCardClassName?: string;
  gridTitleClassName?: string;
}

function CircularSplitRollComp({
  items = defaultItems,
  className = "",
  background = "#fffdf7",
  titleColor = "#0a0a0a",
  sectionHeight = 75,

  leftRadiusX = 240,
  leftRadiusY = 240,
  rightRadiusX = 240,
  rightRadiusY = 240,

  imageCardWidth = 340,
  imageCardHeight = 360,
  titleSize = "clamp(24px, 3.8vw, 62px)",

  pinSpacing = true,
  scrub = 1.2,

  textCenterScale = 1,
  textSideScale = 0.68,
  textCenterOpacity = 1,
  textSideOpacity = 0.18,

  imageCenterScale = 1,
  imageSideScale = 0.58,
  imageCenterOpacity = 1,
  imageSideOpacity = 0.14,

  textFocusStart = 0.42,
  textFocusPower = 2.6,
  imageFocusStart = 0.45,
  imageFocusPower = 3.2,

  leftAngleOffset = Math.PI / 2,
  rightAngleOffset = -Math.PI / 2,
  focusPhase = 0,
  leftDepthMax = 30,
  rightDepthMax = 40,
  columnSpreadVw = 0,
  columnOffsetPx = 240,

  gridImageClassName = "",
  gridCardClassName = "",
  gridTitleClassName = "",
}: CircularSplitRollCompProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const leftColRef = useRef<HTMLDivElement | null>(null);
  const rightColRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef(0);
  const reducedMotion = usePrefersReducedMotion();

  const safeItems = useMemo(() => {
    return items.map((item, index) => ({
      id: item.id ?? index,
      title: item.title ?? `Item ${index + 1}`,
      subtitle: item.subtitle,
      image: item.image ?? "",
      alt: item.alt ?? item.title ?? `Item ${index + 1}`,
    }));
  }, [items]);

  useEffect(() => {
    if (!rootRef.current || !stickyRef.current || reducedMotion) return;

    const ctx = gsap.context(() => {
      const leftNodes = gsap.utils.toArray(
        ".circular-scroll-showcase__left-item"
      ) as HTMLElement[];
      const rightNodes = gsap.utils.toArray(
        ".circular-scroll-showcase__right-item"
      ) as HTMLElement[];

      const total = safeItems.length;
      if (!total) return;

      gsap.set([...leftNodes, ...rightNodes], { opacity: 1 });

      const render = (scrollProgress: number) => {
        progressRef.current = scrollProgress;

        const width =
          typeof window !== "undefined" ? window.innerWidth : DESKTOP_WIDTH;
        const isMobile = width < TABLET_MIN_WIDTH;

        const factor = isMobile
          ? Math.max(0.45, width / 900)
          : width < DESKTOP_WIDTH
            ? width / DESKTOP_WIDTH
            : 1;

        const leftRadiusScaledX = leftRadiusX * factor;
        const leftRadiusScaledY = (isMobile ? leftRadiusY * 0.55 : leftRadiusY) * factor;
        const rightRadiusScaledX = rightRadiusX * factor;
        const rightRadiusScaledY = (isMobile ? rightRadiusY * 0.55 : rightRadiusY) * factor;

        const cardW = isMobile
          ? Math.min(240, Math.round(width * 0.58))
          : Math.round(imageCardWidth * factor);
        const cardH = isMobile
          ? Math.min(240, Math.round(width * 0.58))
          : Math.round(imageCardHeight * factor);

        if (rootRef.current) {
          rootRef.current.style.setProperty("--css-card-width", `${cardW}px`);
          rootRef.current.style.setProperty("--css-card-height", `${cardH}px`);
        }

        if (leftColRef.current) {
          leftColRef.current.style.transform = `translateX(calc(${columnSpreadVw}vw - ${
            columnOffsetPx * factor
          }px))`;
        }
        if (rightColRef.current) {
          rightColRef.current.style.transform = `translateX(calc(${
            columnOffsetPx * factor
          }px - ${columnSpreadVw}vw))`;
        }

        leftNodes.forEach((node, index) => {
          const localProgress = wrapProgress(
            index / total - scrollProgress + focusPhase / total
          );

          const position = getCircularPosition(
            localProgress,
            leftRadiusScaledX,
            leftRadiusScaledY,
            leftAngleOffset
          );

          const rawStrength = getStrength(position.horizontalDepth);
          const focusStrength = shapeFocus(
            rawStrength,
            textFocusStart,
            textFocusPower
          );

          const scale = gsap.utils.interpolate(
            textSideScale,
            textCenterScale,
            focusStrength
          );

          const opacity = gsap.utils.interpolate(
            textSideOpacity,
            textCenterOpacity,
            focusStrength
          );

          const zIndex = Math.round(
            gsap.utils.interpolate(Z_INDEX_MIN, leftDepthMax, focusStrength)
          );

          gsap.set(node, {
            x: position.x,
            y: position.y,
            scale,
            opacity,
            zIndex,
            transformOrigin: "50% 50%",
          });
        });

        rightNodes.forEach((node, index) => {
          const localProgress = wrapProgress(
            index / total - scrollProgress + focusPhase / total
          );

          const position = getCircularPosition(
            localProgress,
            rightRadiusScaledX,
            rightRadiusScaledY,
            rightAngleOffset
          );

          const rawStrength = getStrength(-position.horizontalDepth);
          const focusStrength = shapeFocus(
            rawStrength,
            imageFocusStart,
            imageFocusPower
          );

          const scale = gsap.utils.interpolate(
            imageSideScale,
            imageCenterScale,
            focusStrength
          );

          const opacity = gsap.utils.interpolate(
            imageSideOpacity,
            imageCenterOpacity,
            focusStrength
          );

          const zIndex = Math.round(
            gsap.utils.interpolate(Z_INDEX_MIN, rightDepthMax, focusStrength)
          );

          gsap.set(node, {
            x: position.x,
            y: position.y,
            scale,
            opacity,
            zIndex,
            transformOrigin: "50% 50%",
          });
        });
      };

      render(0);

      const scrollTrigger = ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top top",
        end: `+=${sectionHeight * safeItems.length}%`,
        pin: stickyRef.current,
        scrub,
        pinSpacing,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          render(self.progress);
        },
      });

      const onResize = () => {
        render(progressRef.current);
        scrollTrigger.refresh();
      };

      window.addEventListener("resize", onResize);

      return () => {
        window.removeEventListener("resize", onResize);
        scrollTrigger.kill();
      };
    }, rootRef);

    return () => ctx.revert();
  }, [
    reducedMotion,
    safeItems,
    scrub,
    pinSpacing,
    sectionHeight,
    leftRadiusX,
    leftRadiusY,
    rightRadiusX,
    rightRadiusY,
    imageCardWidth,
    imageCardHeight,
    textCenterScale,
    textSideScale,
    textCenterOpacity,
    textSideOpacity,
    imageCenterScale,
    imageSideScale,
    imageCenterOpacity,
    imageSideOpacity,
    textFocusStart,
    textFocusPower,
    imageFocusStart,
    imageFocusPower,
    leftAngleOffset,
    rightAngleOffset,
    focusPhase,
    leftDepthMax,
    rightDepthMax,
    columnSpreadVw,
    columnOffsetPx,
  ]);

  return (
    <section
      ref={rootRef}
      className={`relative min-h-screen w-full overflow-clip ${background ? "" : "bg-background"} ${titleColor ? "" : "text-foreground"} ${className}`}
      style={
        {
          "--css-title-size": titleSize,
          "--css-card-width": `${imageCardWidth}px`,
          "--css-card-height": `${imageCardHeight}px`,
          ...(background ? { background } : null),
          ...(titleColor ? { color: titleColor } : null),
        } as React.CSSProperties & Record<string, string | number>
      }
    >
      <div
        ref={stickyRef}
        aria-hidden="true"
        className={`relative h-screen w-full overflow-hidden ${reducedMotion ? "hidden" : "block"}`}
      >
        <div className="relative mx-auto flex h-full w-full flex-col md:flex-row">
          <div
            ref={leftColRef}
            className="relative flex h-[40vh] w-full items-center justify-center md:h-full md:w-[50vw]"
          >
            <div className="relative h-full w-full md:h-[78vh]">
              {safeItems.map((item) => (
                <div
                  key={item.id}
                  className="circular-scroll-showcase__left-item pointer-events-none absolute left-1/2 top-1/2 w-[82vw] max-w-[540px] -translate-x-1/2 -translate-y-1/2 origin-center text-center font-serif text-(length:--css-title-size,clamp(24px,3.8vw,62px)) font-semibold leading-[1.05] tracking-[-0.02em] opacity-0 will-change-[transform,opacity] md:w-[40vw]"
                >
                  <div>{item.title}</div>
                  {item.subtitle && (
                    <div className="mt-2 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5c574f] sm:mt-3 sm:text-sm">
                      {item.subtitle}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div
            ref={rightColRef}
            className="relative flex h-[54vh] w-full items-center justify-center md:h-full md:w-[50vw]"
          >
            <div className="relative h-full w-full md:h-[78vh]">
              {safeItems.map((item) => (
                <div
                  key={item.id}
                  className="circular-scroll-showcase__right-item absolute left-1/2 top-1/2 ml-[calc(var(--css-card-width,210px)*-0.5)] mt-[calc(var(--css-card-height,210px)*-0.5)] h-(--css-card-height,210px) w-(--css-card-width,210px) origin-center opacity-0 will-change-[transform,opacity]"
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[18px] bg-[#f5f2eb] shadow-[0_30px_60px_rgba(0,0,0,0.22),0_8px_20px_rgba(0,0,0,0.12)]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="pointer-events-none absolute inset-0 block h-full w-full select-none object-cover"
                      draggable="false"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {reducedMotion && (
        <div className="w-full px-5 py-10 max-md:px-4 max-md:py-8">
          <div className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-5 max-md:grid-cols-1 max-md:gap-4">
            {safeItems.map((item) => (
              <article key={item.id} className={`w-full ${gridCardClassName}`}>
                <div
                  className={`relative aspect-square w-full overflow-hidden rounded-[18px] bg-[#f5f2eb] shadow-[0_18px_38px_rgba(0,0,0,0.18)] max-md:rounded-[14px] ${gridImageClassName}`}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="absolute inset-0 block h-full w-full object-cover"
                    draggable="false"
                  />
                </div>

                <h3
                  className={`mt-3 text-center font-serif text-[clamp(20px,4vw,30px)] font-semibold leading-none tracking-[-0.02em] text-[#0a0a0a] max-md:mt-2 ${gridTitleClassName}`}
                >
                  {item.title}
                </h3>
                {item.subtitle && (
                  <p className="mt-1.5 text-center text-xs font-medium uppercase tracking-[0.16em] text-[#5c574f]">
                    {item.subtitle}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export interface CircularSplitRollProps
  extends Omit<
    CircularSplitRollCompProps,
    | "leftRadiusX"
    | "leftRadiusY"
    | "rightRadiusX"
    | "rightRadiusY"
    | "imageCardWidth"
    | "imageCardHeight"
  > {
  /** Sets all four arc radii at once (leftRadiusX/Y, rightRadiusX/Y). */
  radius?: number;
  /** Sets both card dimensions at once (imageCardWidth/Height). */
  cardSize?: number;
  leftRadiusX?: number;
  leftRadiusY?: number;
  rightRadiusX?: number;
  rightRadiusY?: number;
  imageCardWidth?: number;
  imageCardHeight?: number;
}

export default function CircularSplitRoll({
  items = defaultItems,
  radius = 240,
  cardSize = 340,
  sectionHeight = 75,
  leftRadiusX,
  leftRadiusY,
  rightRadiusX,
  rightRadiusY,
  imageCardWidth,
  imageCardHeight,
  ...rest
}: CircularSplitRollProps) {
  return (
    <CircularSplitRollComp
      items={items}
      sectionHeight={sectionHeight}
      leftRadiusX={leftRadiusX ?? radius}
      leftRadiusY={leftRadiusY ?? radius}
      rightRadiusX={rightRadiusX ?? radius}
      rightRadiusY={rightRadiusY ?? radius}
      imageCardWidth={imageCardWidth ?? cardSize}
      imageCardHeight={imageCardHeight ?? cardSize}
      {...rest}
    />
  );
}
