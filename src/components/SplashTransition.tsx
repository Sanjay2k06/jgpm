"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Cross } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface PageMeta {
  eyebrow: string;
  title: string;
  subtitle: string;
}

type Phase =
  | "initial-hold"
  | "initial-push"
  | "idle"
  | "route-enter"
  | "route-hold"
  | "route-exit";

export function SplashTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { t } = useLanguage();
  const hasCompletedInitial = useRef(false);
  const previousPath = useRef(pathname);
  const [phase, setPhase] = useState<Phase>("initial-hold");
  const [activeMeta, setActiveMeta] = useState<PageMeta>(
    t.splash[pathname as keyof typeof t.splash] ?? t.splash["/"]
  );

  // Main initial splash: 2s hold -> smooth left-to-right push into Home
  useEffect(() => {
    if (hasCompletedInitial.current) return;

    const pushTimer = window.setTimeout(() => {
      setPhase("initial-push");
    }, 2000);

    const doneTimer = window.setTimeout(() => {
      hasCompletedInitial.current = true;
      setPhase("idle");
    }, 2700);

    return () => {
      window.clearTimeout(pushTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  // Route navigation splash: fast top-to-bottom sweep for every page
  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;

    const meta = t.splash[pathname as keyof typeof t.splash] ?? {
      eyebrow: t.ministry.name,
      title: t.ministry.channelName,
      subtitle: t.ministry.scriptureRef,
    };
    setActiveMeta(meta);
    setPhase("route-enter");

    const holdTimer = window.setTimeout(() => {
      setPhase("route-hold");
    }, 25);

    const exitTimer = window.setTimeout(() => {
      setPhase("route-exit");
    }, 2000);

    const idleTimer = window.setTimeout(() => {
      setPhase("idle");
    }, 2500);

    return () => {
      window.clearTimeout(holdTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(idleTimer);
    };
  }, [pathname, t]);

  const showInitial = phase === "initial-hold" || phase === "initial-push";
  const showRoute =
    phase === "route-enter" || phase === "route-hold" || phase === "route-exit";

  return (
    <>
      {/* Main Initial Splash: Full-Bleed Splash Image (3s) */}
      {showInitial && (
        <div
          aria-live="polite"
          aria-label={t.ministry.name}
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-black transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            phase === "initial-push" ? "translate-x-full" : "translate-x-0"
          }`}
        >
          {/* Mobile Portrait Splash Image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/splash-mobile.jpg"
            alt={t.ministry.name}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className={`pointer-events-none absolute inset-0 block h-full w-full object-contain object-center transition-transform duration-1000 ease-out md:hidden ${
              phase === "initial-push" ? "scale-105" : "scale-100"
            }`}
          />
          {/* Desktop / Tablet Landscape Splash Image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/splash-hero.jpg"
            alt={t.ministry.name}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className={`pointer-events-none absolute inset-0 hidden h-full w-full object-contain object-center transition-transform duration-1000 ease-out md:block ${
              phase === "initial-push" ? "scale-105" : "scale-100"
            }`}
          />
        </div>
      )}

      {/* Route Navigation Splash (Smooth Top-to-Bottom Sweep with Splash Image) */}
      {showRoute && (
        <div
          aria-live="polite"
          className={`fixed inset-0 z-[95] flex flex-col items-center justify-center overflow-hidden bg-black px-6 text-center italic transition-transform duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            phase === "route-enter"
              ? "-translate-y-full"
              : phase === "route-hold"
                ? "translate-y-0"
                : "translate-y-full"
          }`}
        >
          {/* Mobile Portrait Route Splash Image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/splash-mobile.jpg"
            alt={activeMeta.title}
            className="pointer-events-none absolute inset-0 block h-full w-full object-contain object-center md:hidden"
          />
          {/* Desktop / Tablet Landscape Route Splash Image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/splash-hero.jpg"
            alt={activeMeta.title}
            className="pointer-events-none absolute inset-0 hidden h-full w-full object-contain object-center md:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-black/45"
          />
          <div className="relative z-10 max-w-xl px-4 py-6">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm">
              <Cross className="h-5 w-5" />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-white/85">
              {activeMeta.eyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold italic text-white drop-shadow-md sm:text-5xl">
              {activeMeta.title}
            </h2>
            <p className="mt-2 text-sm font-medium italic text-white/85">
              {activeMeta.subtitle}
            </p>
          </div>
        </div>
      )}

      {/* Main Content wrapper: pushes in left-to-right on initial load, clears transform when idle so sticky works */}
      <div
        className={`flex min-h-full flex-1 flex-col ${
          phase === "initial-hold"
            ? "-translate-x-full opacity-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            : phase === "initial-push"
              ? "translate-x-0 opacity-100 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              : "opacity-100"
        }`}
      >
        {children}
      </div>
    </>
  );
}
