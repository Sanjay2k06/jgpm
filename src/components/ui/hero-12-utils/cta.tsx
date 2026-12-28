"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CtaProps {
  ctaEnabled?: boolean;
  text: string;
  link?: string;
  size?: "default" | "sm" | "lg";
}

export function Cta({
  cta,
  invert = false,
  className,
}: {
  cta: CtaProps;
  invert?: boolean;
  className?: string;
}) {
  if (!cta?.ctaEnabled) return null;

  const sizeClasses =
    cta.size === "sm"
      ? "px-4 py-2 text-xs"
      : cta.size === "lg"
        ? "px-7 py-3.5 text-base"
        : "px-6 py-3 text-sm";

  const colorClasses = invert
    ? "bg-[#fffdf7] text-[#0a0a0a] hover:bg-neutral-200"
    : "bg-[#0a0a0a] text-[#fffdf7] hover:bg-neutral-800";

  const href = cta.link || "/prayer";
  const isExternal = href.startsWith("http");

  const classes = cn(
    "inline-flex items-center gap-2 rounded-full font-semibold shadow-md transition-colors",
    sizeClasses,
    colorClasses,
    className
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        <span>{cta.text}</span>
        <ArrowRight className="h-4 w-4" />
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      <span>{cta.text}</span>
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}
