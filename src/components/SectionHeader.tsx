import { ScrollReveal } from "@/components/ScrollReveal";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
}: SectionHeaderProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";
  return (
    <ScrollReveal className={`max-w-2xl ${alignment}`}>
      <p
        className={`text-xs font-semibold uppercase tracking-[0.2em] ${
          dark ? "text-white/80" : "text-[var(--accent-dark)]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl ${
          dark ? "text-white" : "text-[var(--foreground)]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 text-base leading-relaxed ${
            dark ? "text-slate-200" : "text-[var(--muted)]"
          }`}
        >
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}
