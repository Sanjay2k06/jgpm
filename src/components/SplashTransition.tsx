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

  // Main initial splash: full ministry name -> fast left-to-right push into Home
  useEffect(() => {
    if (hasCompletedInitial.current) return;

    const pushTimer = window.setTimeout(() => {
      setPhase("initial-push");
    }, 750);

    const doneTimer = window.setTimeout(() => {
      hasCompletedInitial.current = true;
      setPhase("idle");
    }, 1450);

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
    }, 480);

    const idleTimer = window.setTimeout(() => {
      setPhase("idle");
    }, 980);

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
      {/* Main Initial Splash (Smooth Left-to-Right Push) */}
      {showInitial && (
        <div
          aria-live="polite"
          className={`bloom-field-gradient fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 text-center italic transition-transform duration-650 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            phase === "initial-push" ? "translate-x-full" : "translate-x-0"
          }`}
        >
          <div className="max-w-3xl px-4 py-6">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-black text-white">
              <Cross className="h-6 w-6" />
            </div>
            <h1 className="mt-6 font-serif text-4xl font-semibold italic tracking-tight text-[var(--navy)] sm:text-6xl">
              {t.ministry.name}
            </h1>
            <p className="mt-4 font-serif text-xl italic text-[var(--muted)] sm:text-2xl">
              “{t.ministry.scriptureText}”
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-dark)]">
              {t.ministry.scriptureRef}
            </p>
          </div>
        </div>
      )}

      {/* Route Navigation Splash (Smooth Top-to-Bottom Sweep) */}
      {showRoute && (
        <div
          aria-live="polite"
          className={`bloom-field-gradient fixed inset-0 z-[95] flex flex-col items-center justify-center px-6 text-center italic transition-transform duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            phase === "route-enter"
              ? "-translate-y-full"
              : phase === "route-hold"
                ? "translate-y-0"
                : "translate-y-full"
          }`}
        >
          <div className="max-w-xl px-4 py-6">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-black text-white">
              <Cross className="h-5 w-5" />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-dark)]">
              {activeMeta.eyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold italic text-[var(--navy)] sm:text-5xl">
              {activeMeta.title}
            </h2>
            <p className="mt-2 text-sm font-medium italic text-[var(--muted)]">
              {activeMeta.subtitle}
            </p>
          </div>
        </div>
      )}

      {/* Main Content wrapper: pushes in left-to-right on initial load, clears transform when idle so sticky works */}
      <div
        className={`flex min-h-full flex-1 flex-col ${
          phase === "initial-hold"
            ? "-translate-x-full opacity-0 transition-all duration-650 ease-[cubic-bezier(0.22,1,0.36,1)]"
            : phase === "initial-push"
              ? "translate-x-0 opacity-100 transition-all duration-650 ease-[cubic-bezier(0.22,1,0.36,1)]"
              : "opacity-100"
        }`}
      >
        {children}
      </div>
    </>
  );
}
