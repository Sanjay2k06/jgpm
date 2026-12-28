"use client";

import React, { useState, useRef, useCallback, type ReactNode } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

export interface ScrollAdventurePage {
  leftBgImage: string | null;
  rightBgImage: string | null;
  leftContent: {
    subtitle?: string;
    heading: string;
    description: ReactNode;
    meta?: string;
  } | null;
  rightContent: {
    subtitle?: string;
    heading: string;
    description: ReactNode;
    meta?: string;
  } | null;
}

interface ScrollAdventureProps {
  pages: ScrollAdventurePage[];
  className?: string;
}

export default function ScrollAdventure({
  pages,
  className = "",
}: ScrollAdventureProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const numOfPages = pages.length;
  const animTime = 900;
  const scrolling = useRef(false);

  const navigateUp = useCallback(() => {
    setCurrentPage((p) => (p > 1 ? p - 1 : p));
  }, []);

  const navigateDown = useCallback(() => {
    setCurrentPage((p) => (p < numOfPages ? p + 1 : p));
  }, [numOfPages]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaY) < 8) return;
    const goingDown = e.deltaY > 0;
    // Allow normal page scrolling when at the first slide (scrolling up) or last slide (scrolling down)
    if ((goingDown && currentPage >= numOfPages) || (!goingDown && currentPage <= 1)) {
      return;
    }
    e.preventDefault();
    if (scrolling.current) return;
    scrolling.current = true;
    if (goingDown) navigateDown();
    else navigateUp();
    window.setTimeout(() => {
      scrolling.current = false;
    }, animTime);
  };

  return (
    <div
      onWheel={handleWheel}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowUp") {
          e.preventDefault();
          navigateUp();
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          navigateDown();
        }
      }}
      className={`relative h-[78vh] min-h-[540px] w-full overflow-hidden bg-[#0a0a0a] outline-none ${className}`}
    >
      {pages.map((page, i) => {
        const idx = i + 1;
        const isActive = currentPage === idx;
        const upOff = "translateY(-100%)";
        const downOff = "translateY(100%)";
        const leftTrans = isActive ? "translateY(0)" : downOff;
        const rightTrans = isActive ? "translateY(0)" : upOff;

        return (
          <div key={idx} className="absolute inset-0">
            {/* Left Half */}
            <div
              className="absolute top-0 left-0 h-full w-1/2 transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: leftTrans }}
            >
              <div
                className="h-full w-full bg-[#0a0a0a] bg-cover bg-[50%_20%] bg-no-repeat"
                style={{
                  backgroundImage: page.leftBgImage
                    ? `url(${page.leftBgImage})`
                    : undefined,
                }}
              >
                {page.leftContent && (
                  <div className="flex h-full flex-col items-center justify-center bg-[#0a0a0a] p-6 text-center text-[#fffdf7] sm:p-12">
                    {page.leftContent.subtitle && (
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/65">
                        {page.leftContent.subtitle}
                      </p>
                    )}
                    <h3 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                      {page.leftContent.heading}
                    </h3>
                    <div className="mt-4 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
                      {page.leftContent.description}
                    </div>
                    {page.leftContent.meta && (
                      <p className="mt-6 rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium text-white/85">
                        {page.leftContent.meta}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right Half */}
            <div
              className="absolute top-0 left-1/2 h-full w-1/2 transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: rightTrans }}
            >
              <div
                className="h-full w-full bg-[#0a0a0a] bg-cover bg-[50%_20%] bg-no-repeat"
                style={{
                  backgroundImage: page.rightBgImage
                    ? `url(${page.rightBgImage})`
                    : undefined,
                }}
              >
                {page.rightContent && (
                  <div className="flex h-full flex-col items-center justify-center bg-[#0a0a0a] p-6 text-center text-[#fffdf7] sm:p-12">
                    {page.rightContent.subtitle && (
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/65">
                        {page.rightContent.subtitle}
                      </p>
                    )}
                    <h3 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                      {page.rightContent.heading}
                    </h3>
                    <div className="mt-4 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
                      {page.rightContent.description}
                    </div>
                    {page.rightContent.meta && (
                      <p className="mt-6 rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium text-white/85">
                        {page.rightContent.meta}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* Up / Down + Slide Indicator Controls */}
      <div className="absolute right-4 bottom-5 z-20 flex items-center gap-2 sm:right-6">
        <button
          type="button"
          onClick={navigateUp}
          disabled={currentPage <= 1}
          aria-label="Previous slide"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black disabled:opacity-35"
        >
          <ChevronUp className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3 py-2 backdrop-blur-md">
          {pages.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrentPage(i + 1)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                currentPage === i + 1 ? "w-5 bg-white" : "w-2 bg-white/40"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={navigateDown}
          disabled={currentPage >= numOfPages}
          aria-label="Next slide"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black disabled:opacity-35"
        >
          <ChevronDown className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
