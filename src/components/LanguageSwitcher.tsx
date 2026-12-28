"use client";

import { useEffect, useRef, useState } from "react";
import { Globe, ChevronDown, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { Language } from "@/data/translations";

const OPTIONS: Array<{ code: Language; short: string; label: string }> = [
  { code: "en", short: "EN", label: "English" },
  { code: "ta", short: "TA", label: "தமிழ்" },
  { code: "hi", short: "HI", label: "हिन्दी" },
];

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const current = OPTIONS.find((o) => o.code === lang) ?? OPTIONS[0];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select language"
        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#e3d7b8] bg-white px-3.5 py-2 text-xs font-semibold text-[#231d14] shadow-2xs transition-colors hover:border-[#a67414]"
      >
        <Globe className="h-3.5 w-3.5 text-[#5c4f3a]" />
        <span>{current.short}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#5c4f3a] transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Languages"
          className="absolute right-0 z-50 mt-2 w-36 overflow-hidden rounded-2xl border border-[#e3d7b8] bg-[#fffdf7] p-1.5 shadow-lg backdrop-blur-xl"
        >
          {OPTIONS.map((opt) => {
            const active = lang === opt.code;
            return (
              <li key={opt.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    setLang(opt.code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors ${
                    active
                      ? "bg-[#ffeeb3] font-semibold text-[#231d14]"
                      : "text-[#5c4f3a] hover:bg-[#fff8de] hover:text-[#231d14]"
                  }`}
                >
                  <span>{opt.label}</span>
                  {active && <Check className="h-3.5 w-3.5 text-[#9e680f]" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
