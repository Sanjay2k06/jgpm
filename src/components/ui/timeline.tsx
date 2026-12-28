"use client";

import {
  type CSSProperties,
  useLayoutEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

function useGSAP(
  callback: () => void | (() => void),
  options?: {
    dependencies?: unknown[];
    scope?: { current: Element | null } | Element | null;
  }
) {
  const deps = options?.dependencies ?? [];
  const scope = options?.scope;
  const ctxRef = useRef<gsap.Context | null>(null);
  const cleanupRef = useRef<(() => void) | undefined>(undefined);

  useLayoutEffect(() => {
    const el =
      scope && typeof scope === "object" && "current" in scope
        ? scope.current
        : (scope as Element | null);
    ctxRef.current = gsap.context(() => {}, el ?? undefined);
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = undefined;
      ctxRef.current?.revert();
      ctxRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    if (!ctxRef.current) return;
    cleanupRef.current?.();
    const ret = ctxRef.current.add(callback);
    cleanupRef.current = typeof ret === "function" ? ret : undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export type JourneyItem = {
  id: string;
  heading: string;
  content: string;
};

type SplitTextInstance = InstanceType<typeof SplitText>;

export type TimelineProps = {
  title?: string;
  periodLabel?: string;
  items?: Array<{ title: string; description: string }>;
  textColor?: string;
  mutedTextColor?: string;
  activeColor?: string;
  backgroundColor?: string;
  imageUrl?: string;
  imageAlt?: string;
  /** Reveal animation duration, in seconds. */
  duration?: number;
  /** Fallback reveal duration when `duration` is omitted, in seconds. */
  scrollDuration?: number;
};

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mediaQueryList = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQueryList.addEventListener("change", callback);
  return () => mediaQueryList.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.(REDUCED_MOTION_QUERY)?.matches ?? false;
}

function getServerReducedMotionSnapshot() {
  return false;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );
}

const DEFAULT_ITEMS: Array<{ title: string; description: string }> = [
  {
    title: "Christ at the Center",
    description:
      "Following Mary's example in Luke 10:42, we believe sitting at the feet of Jesus and hearing His Word is the one needful priority above all else.",
  },
  {
    title: "The Power of Daily Prayer",
    description:
      "We gather daily in online fellowship, trusting that earnest, united prayer brings comfort, guidance, and transformation.",
  },
  {
    title: "The Living Word of God",
    description:
      "Scripture is our foundation for every message, devotional, and monthly promise shared through Good Part Channel.",
  },
  {
    title: "Accessible Global Fellowship",
    description:
      "From our studio in Chennai, India, we use digital broadcasts and online prayer rooms to reach and care for believers everywhere.",
  },
];

export default function Timeline({
  title = "Core Pillars of Faith & Fellowship",
  periodLabel = "What Guides Us",
  items = DEFAULT_ITEMS,
  textColor = "#0a0a0a",
  mutedTextColor = "#5c574f",
  activeColor = "#0a0a0a",
  backgroundColor = "#fffdf7",
  imageUrl = "/gallery/09.jpg",
  imageAlt = "Jesus Good Part Ministries fellowship",
  duration,
  scrollDuration = 1.2,
}: TimelineProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const wholeSliderRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const animationDuration = duration ?? scrollDuration;
  const normalizedDuration = Math.max(0.2, animationDuration);

  const { topJourneyData, bottomJourneyData, allJourneyItems } = useMemo(() => {
    const mapped: JourneyItem[] = items.map((item, idx) => ({
      id: `pillar-${idx}`,
      heading: item.title,
      content: item.description,
    }));
    return {
      topJourneyData: mapped.filter((_, idx) => idx % 2 === 0),
      bottomJourneyData: mapped.filter((_, idx) => idx % 2 === 1),
      allJourneyItems: mapped,
    };
  }, [items]);

  const sectionStyle: CSSProperties = {
    color: textColor,
    backgroundColor,
  };
  const activeStyle: CSSProperties = {
    backgroundColor: activeColor,
  };
  const mutedTextStyle: CSSProperties = {
    color: mutedTextColor,
  };

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const isMobile = window.innerWidth < 600;
      const slidePercent = isMobile ? -57 : -55;
      const lineWidth = isMobile ? "65%" : "98%";
      const lineStart = isMobile ? "top 30%" : "top 25%";
      const slideEnd = isMobile ? "82% 50%" : "92% bottom";
      const lineEnd = isMobile ? "80% 50%" : "92% bottom";

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: slideEnd,
          scrub: true,
        },
        defaults: {
          ease: "none",
        },
      });

      tl.fromTo(
        wholeSliderRef.current,
        { xPercent: 0 },
        { xPercent: slidePercent }
      );

      if (reducedMotion) {
        gsap.set(".journey-line", { width: lineWidth });
        return;
      }

      gsap.to(".journey-line", {
        width: lineWidth,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: lineStart,
          end: lineEnd,
          scrub: true,
        },
      });
    },
    { dependencies: [reducedMotion, allJourneyItems], scope: sectionRef }
  );

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      if (reducedMotion) {
        allJourneyItems.forEach((item) => {
          gsap.set(`.jl-${item.id}`, { scaleY: 1 });
          gsap.set(`.jd-${item.id}`, { scale: 1 });
          gsap.set(`.title-${item.id}`, { opacity: 1, clearProps: "transform" });
          gsap.set(`.description-${item.id}`, {
            opacity: 1,
            clearProps: "transform",
          });
        });
        return;
      }

      allJourneyItems.forEach((item) => {
        gsap.set(`.jl-${item.id}`, {
          scaleY: 0,
          transformOrigin: "bottom bottom",
        });
        gsap.set(`.jd-${item.id}`, { scale: 0 });
        gsap.set(`.title-${item.id}`, { opacity: 1 });
        gsap.set(`.description-${item.id}`, { opacity: 1 });
      });

      const titleSplits: Partial<Record<string, SplitTextInstance>> = {};
      const descriptionSplits: Partial<Record<string, SplitTextInstance>> = {};

      allJourneyItems.forEach((item) => {
        titleSplits[item.id] = new SplitText(`.title-${item.id}`, {
          type: "words, lines",
          mask: "lines",
        });

        descriptionSplits[item.id] = new SplitText(`.description-${item.id}`, {
          type: "words, lines",
          mask: "lines",
        });
      });

      const createItemTimeline = (
        item: JourneyItem,
        startPos: number,
        endPos: number
      ) => {
        const lineSelector = `.jl-${item.id}`;
        const dotSelector = `.jd-${item.id}`;
        const titleLines = titleSplits[item.id]?.lines || [];
        const descriptionLines = descriptionSplits[item.id]?.lines || [];

        const isTop = topJourneyData.some((topItem) => topItem.id === item.id);
        if (!isTop) {
          gsap.set(lineSelector, { transformOrigin: "top top" });
        }

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: `${startPos}% 30%`,
            end: `${endPos}% 50%`,
            scrub: true,
          },
        });

        timeline
          .to(lineSelector, {
            scaleY: 1,
            duration: normalizedDuration * 0.4,
          })
          .to(
            dotSelector,
            {
              scale: 1,
              duration: normalizedDuration * 0.4,
            },
            "<"
          )
          .fromTo(
            titleLines,
            { y: 100 },
            {
              y: 0,
              delay: -0.8 * normalizedDuration,
              duration: normalizedDuration,
              stagger: 0.02,
              ease: "power2.out",
            }
          )
          .fromTo(
            descriptionLines,
            { y: 100 },
            {
              y: 0,
              duration: normalizedDuration,
              stagger: 0.02,
              ease: "power2.out",
            },
            "<"
          );

        return timeline;
      };

      const total = Math.max(1, allJourneyItems.length);
      allJourneyItems.forEach((item, index) => {
        const startPos =
          window.innerWidth < 600
            ? 18 + Math.round((index / total) * 52)
            : 8 + Math.round((index / total) * 60);
        const endPos = startPos + 18;
        createItemTimeline(item, startPos, endPos);
      });

      const handleResize = () => {
        ScrollTrigger.refresh();
      };

      window.addEventListener("resize", handleResize);

      return () => {
        Object.values(titleSplits).forEach((split) => split?.revert?.());
        Object.values(descriptionSplits).forEach((split) => split?.revert?.());
        window.removeEventListener("resize", handleResize);
      };
    },
    {
      dependencies: [normalizedDuration, reducedMotion, allJourneyItems, topJourneyData],
      scope: sectionRef,
    }
  );

  return (
    <section
      ref={sectionRef}
      id="what-guides-us"
      className="relative h-[180vw] w-full border-y border-[var(--border)] max-[600px]:h-[340vh]"
      style={sectionStyle}
    >
      <div className="sticky top-[0%] h-screen w-screen overflow-hidden pt-[8%] max-[600px]:top-[4%]">
        <div
          ref={wholeSliderRef}
          className="mr-[2vw] flex h-[34vw] w-[220vw] items-center gap-[5vw] px-[5vw] max-[600px]:h-[80vh] max-[600px]:w-[560vw] max-[600px]:px-[7vw]"
        >
          <div className="h-full w-[30vw] overflow-hidden rounded-[1.5vw] border border-[var(--border)] shadow-sm max-[600px]:h-[65vw] max-[600px]:w-[85vw] max-[600px]:rounded-[5vw]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt={imageAlt}
              draggable={false}
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="relative h-full w-full">
            <div className="absolute top-[49%] left-0 flex h-fit w-full -translate-y-1/2 items-center">
              <div
                className="h-[.8vw] w-[.8vw] rounded-full max-[600px]:h-[2vw] max-[600px]:w-[2vw]"
                style={activeStyle}
              />
              <div
                className="journey-line h-px w-[0%] rounded-full"
                style={activeStyle}
              />
              <div
                className="h-[.8vw] w-[.8vw] rounded-full max-[600px]:h-[2vw] max-[600px]:w-[2vw]"
                style={activeStyle}
              />
            </div>

            <div className="flex h-1/2 w-full items-center justify-start gap-[.5vw]">
              <div className="h-full w-[24%] pt-[2vw] max-[600px]:h-fit max-[600px]:pt-[5vw]">
                <h2 className="w-[80%] font-serif text-[2.8vw] font-semibold leading-[0.98] max-[600px]:text-[7.5vw]">
                  {title}
                </h2>
              </div>

              <div className="flex h-full w-full gap-x-[14vw] max-[600px]:gap-x-[35vw]">
                {topJourneyData.map((item) => (
                  <div
                    key={`top-${item.id}`}
                    className="relative h-full w-[32vw] px-[3vw] max-[600px]:flex max-[600px]:w-[75vw] max-[600px]:flex-col max-[600px]:px-[7vw]"
                  >
                    <div className="absolute top-0 bottom-0 left-0 h-full w-full">
                      <div
                        className={`relative aspect-square size-[1vw] -translate-x-1/2 rounded-full max-[600px]:size-[2.5vw] jd-${item.id}`}
                        style={activeStyle}
                      />
                      <div
                        className={`h-[94%] w-px origin-bottom rounded-full jl-${item.id}`}
                        style={activeStyle}
                      />
                    </div>

                    <div className="mt-[-1vw] space-y-[0.8vw] max-[600px]:mt-[-2vw]">
                      <h4
                        className={`title-${item.id} font-serif text-[2.2vw] font-semibold leading-none max-[600px]:text-[6vw]`}
                      >
                        {item.heading}
                      </h4>
                      <p
                        className={`description-${item.id} w-[92%] text-[1.25vw] leading-[1.3] max-[600px]:w-[92%] max-[600px]:text-[4.2vw]`}
                        style={mutedTextStyle}
                      >
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex h-1/2 w-full items-center justify-start">
              <div className="h-full w-[30%] pt-[2vw] max-[600px]:w-[28%] max-[600px]:pt-[5vw]">
                <p
                  className="text-[1.4vw] font-semibold uppercase tracking-[0.18em] leading-none max-[600px]:text-[3.8vw]"
                  style={mutedTextStyle}
                >
                  {periodLabel}
                </p>
              </div>

              <div className="ml-[6vw] flex h-full w-full gap-x-[16vw] max-[600px]:ml-[6vw] max-[600px]:gap-x-[35vw]">
                {bottomJourneyData.map((item) => (
                  <div
                    key={`bottom-${item.id}`}
                    className="relative h-full w-[32vw] px-[3vw] max-[600px]:w-[75vw] max-[600px]:px-[7vw]"
                  >
                    <div className="absolute bottom-[-1%] left-0 h-full w-full">
                      <div
                        className={`h-[94%] w-px origin-top rounded-full max-[600px]:h-full jl-${item.id}`}
                        style={activeStyle}
                      />
                      <div
                        className={`relative aspect-square size-[1vw] w-auto -translate-x-1/2 rounded-full max-[600px]:size-[2.5vw] jd-${item.id}`}
                        style={activeStyle}
                      />
                    </div>

                    <div className="flex h-full w-full flex-col justify-end space-y-[0.8vw]">
                      <h4
                        className={`title-${item.id} font-serif text-[2.2vw] font-semibold leading-none max-[600px]:text-[6vw]`}
                      >
                        {item.heading}
                      </h4>
                      <p
                        className={`description-${item.id} w-[92%] text-[1.25vw] leading-[1.3] max-[600px]:w-[92%] max-[600px]:text-[4.2vw]`}
                        style={mutedTextStyle}
                      >
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
