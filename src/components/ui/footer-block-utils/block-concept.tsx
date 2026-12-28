import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "./cn";

export type BlockAction = {
  label: string;
  href: string;
};

export function BlockRoot({
  as: Tag = "section",
  tone = "default",
  className,
  innerClassName,
  children,
}: {
  as?: "section" | "footer" | "div";
  tone?: "default" | "sunken";
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}) {
  return (
    <Tag
      className={cn(
        "@container w-full border-t border-[var(--k-line)]",
        tone === "sunken"
          ? "bg-[var(--navy)]/95 text-[#fff8de] backdrop-blur-xl"
          : "bg-[var(--surface)] text-[var(--foreground)]",
        className
      )}
    >
      <div
        className={cn(
          "mx-auto max-w-7xl px-4 py-[clamp(48px,7cqi,80px)] sm:px-6 lg:px-8",
          innerClassName
        )}
      >
        {children}
      </div>
    </Tag>
  );
}

export function BlockTitle({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "font-serif text-[clamp(1.85rem,3.6cqi,3rem)] font-semibold leading-[1.08] tracking-tight text-white",
        className
      )}
    >
      {children}
    </h2>
  );
}

export function BlockActions({ primary }: { primary: BlockAction }) {
  const isExternal = primary.href.startsWith("http");
  if (isExternal) {
    return (
      <a
        href={primary.href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-[#ffeeb3] px-6 py-3 text-sm font-semibold text-[var(--navy)] shadow-sm transition-colors hover:bg-white"
      >
        <span>{primary.label}</span>
        <ArrowRight className="h-4 w-4" />
      </a>
    );
  }
  return (
    <Link
      href={primary.href}
      className="inline-flex items-center gap-2 rounded-full bg-[#ffeeb3] px-6 py-3 text-sm font-semibold text-[var(--navy)] shadow-sm transition-colors hover:bg-white"
    >
      <span>{primary.label}</span>
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}
