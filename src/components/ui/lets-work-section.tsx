"use client";

import type React from "react";
import { useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { MINISTRY_INFO } from "@/data/ministry";
import { useLanguage } from "@/context/LanguageContext";

const WHATSAPP_URL =
  "https://wa.me/919790933878?text=" +
  encodeURIComponent(
    "Hello Jesus Good Part Ministries, I would like to inquire about verified ministry support and giving details."
  );

export function LetsWorkTogether() {
  const { t, lang } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isButtonHovered, setIsButtonHovered] = useState(false);

  const copy =
    lang === "ta"
      ? {
          badge: "ஊழிய ஆதரவு & ஐக்கியம்",
          line1: "மனமகிழ்ச்சியுடன்",
          line2: "கொடுங்கள்",
          readyEyebrow: `“${t.donation.scripture}” — ${t.donation.scriptureRef}`,
          readyTitle: "தொடர்பு கொள்வோம்",
          ctaBtn: "WhatsApp வழியாக தொடர்பு கொள்ள",
          subNote: "+91 9790933878 • நேரடி ஊழிய விவரங்கள்",
        }
      : lang === "hi"
        ? {
            badge: "सेवकाई सहायता और संगति",
            line1: "प्रसन्न मन से",
            line2: "सहयोग करें",
            readyEyebrow: `“${t.donation.scripture}” — ${t.donation.scriptureRef}`,
            readyTitle: "आइए जुड़ें",
            ctaBtn: "WhatsApp पर जुड़ें",
            subNote: "+91 9790933878 • सेवकाई सहायता विवरण",
          }
        : {
            badge: "Ministry Support & Fellowship",
            line1: "Give",
            line2: "Cheerfully",
            readyEyebrow: `“${t.donation.scripture}” — ${t.donation.scriptureRef}`,
            readyTitle: "Let's connect",
            ctaBtn: "Connect on WhatsApp",
            subNote: "+91 9790933878 • Direct ministry support",
          };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsClicked(true);

    setTimeout(() => {
      setShowSuccess(true);
    }, 500);
  };

  const handleOpenWhatsApp = () => {
    window.open(WHATSAPP_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-white px-6 py-16">
      <div className="relative flex flex-col items-center gap-12">
        {/* Revealed State */}
        <div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-8 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            opacity: showSuccess ? 1 : 0,
            transform: showSuccess
              ? "translateY(0) scale(1)"
              : "translateY(20px) scale(0.95)",
            pointerEvents: showSuccess ? "auto" : "none",
          }}
        >
          <div className="flex flex-col items-center gap-3 text-center">
            <p
              className="max-w-lg font-serif text-lg font-bold italic leading-relaxed text-[#0d0d0d] transition-all duration-500 sm:text-xl"
              style={{
                transform: showSuccess ? "translateY(0)" : "translateY(10px)",
                opacity: showSuccess ? 1 : 0,
                transitionDelay: "100ms",
              }}
            >
              {copy.readyEyebrow}
            </p>
            <h3
              className="font-serif text-4xl font-semibold tracking-tight text-[#0d0d0d] transition-all duration-500 sm:text-5xl"
              style={{
                transform: showSuccess ? "translateY(0)" : "translateY(10px)",
                opacity: showSuccess ? 1 : 0,
                transitionDelay: "200ms",
              }}
            >
              {copy.readyTitle}
            </h3>
          </div>

          <button
            type="button"
            onClick={handleOpenWhatsApp}
            onMouseEnter={() => setIsButtonHovered(true)}
            onMouseLeave={() => setIsButtonHovered(false)}
            className="group relative flex cursor-pointer items-center gap-4 transition-all duration-500"
            style={{
              transform: showSuccess
                ? isButtonHovered
                  ? "translateY(0) scale(1.02)"
                  : "translateY(0) scale(1)"
                : "translateY(15px) scale(1)",
              opacity: showSuccess ? 1 : 0,
              transitionDelay: "150ms",
            }}
          >
            <div
              className="h-px w-8 bg-[var(--border)] transition-all duration-500 sm:w-12"
              style={{
                transform: isButtonHovered ? "scaleX(0)" : "scaleX(1)",
                opacity: isButtonHovered ? 0 : 0.6,
              }}
            />

            <div
              className="relative flex items-center gap-3 overflow-hidden rounded-full border px-6 py-3 transition-all duration-500 sm:px-8 sm:py-4"
              style={{
                borderColor: isButtonHovered ? "#000000" : "var(--border)",
                backgroundColor: isButtonHovered ? "#000000" : "transparent",
                boxShadow: isButtonHovered
                  ? "0 0 30px rgba(0,0,0,0.1), 0 10px 40px rgba(0,0,0,0.08)"
                  : "none",
              }}
            >
              <MessageCircle
                className="size-4 transition-all duration-500 sm:size-5"
                strokeWidth={1.5}
                style={{
                  color: isButtonHovered ? "#ffffff" : "#0d0d0d",
                }}
              />
              <span
                className="text-sm font-medium tracking-wide transition-all duration-500 sm:text-base"
                style={{
                  color: isButtonHovered ? "#ffffff" : "#0d0d0d",
                }}
              >
                {copy.ctaBtn}
              </span>
              <ArrowUpRight
                className="size-4 transition-all duration-500 sm:size-5"
                strokeWidth={1.5}
                style={{
                  color: isButtonHovered ? "#ffffff" : "#0d0d0d",
                  transform: isButtonHovered
                    ? "translate(3px, -3px) scale(1.1)"
                    : "translate(0, 0) scale(1)",
                }}
              />
            </div>

            <div
              className="h-px w-8 bg-[var(--border)] transition-all duration-500 sm:w-12"
              style={{
                transform: isButtonHovered ? "scaleX(0)" : "scaleX(1)",
                opacity: isButtonHovered ? 0 : 0.6,
              }}
            />
          </button>

          <span
            className="text-xs uppercase tracking-widest text-[#615d59] transition-all duration-500"
            style={{
              transform: showSuccess ? "translateY(0)" : "translateY(10px)",
              opacity: showSuccess ? 1 : 0,
              transitionDelay: "450ms",
            }}
          >
            {copy.subNote}
          </span>
        </div>

        {/* Initial State */}
        <div
          className="flex items-center gap-3 transition-all duration-500"
          style={{
            opacity: isClicked ? 0 : 1,
            transform: isClicked ? "translateY(-20px)" : "translateY(0)",
            pointerEvents: isClicked ? "none" : "auto",
          }}
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-sm font-medium uppercase tracking-widest text-[#615d59]">
            {copy.badge}
          </span>
        </div>

        <div
          className="group relative cursor-pointer"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={handleClick}
          style={{
            pointerEvents: isClicked ? "none" : "auto",
          }}
        >
          <div className="flex flex-col items-center gap-6">
            <h2
              className="relative text-center font-serif text-5xl font-semibold tracking-tight text-[#0d0d0d] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:text-6xl md:text-7xl lg:text-8xl"
              style={{
                opacity: isClicked ? 0 : 1,
                transform: isClicked
                  ? "translateY(-40px) scale(0.95)"
                  : "translateY(0) scale(1)",
              }}
            >
              <span className="block overflow-hidden">
                <span
                  className="block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    transform:
                      isHovered && !isClicked
                        ? "translateY(-8%)"
                        : "translateY(0)",
                  }}
                >
                  {copy.line1}
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  className="block transition-transform duration-700 delay-75 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    transform:
                      isHovered && !isClicked
                        ? "translateY(-8%)"
                        : "translateY(0)",
                  }}
                >
                  <span className="text-[#615d59]/70">{copy.line2}</span>
                </span>
              </span>
            </h2>

            <div className="relative mt-4 flex size-16 items-center justify-center sm:size-20">
              <div
                className="pointer-events-none absolute inset-0 rounded-full border transition-all ease-out"
                style={{
                  borderColor: isClicked
                    ? "#000000"
                    : isHovered
                      ? "#000000"
                      : "var(--border)",
                  backgroundColor: isClicked
                    ? "transparent"
                    : isHovered
                      ? "#000000"
                      : "transparent",
                  transform: isClicked
                    ? "scale(3)"
                    : isHovered
                      ? "scale(1.1)"
                      : "scale(1)",
                  opacity: isClicked ? 0 : 1,
                  transitionDuration: isClicked ? "700ms" : "500ms",
                }}
              />
              <ArrowUpRight
                className="size-6 transition-all ease-[cubic-bezier(0.16,1,0.3,1)] sm:size-7"
                style={{
                  transform: isClicked
                    ? "translate(100px, -100px) scale(0.5)"
                    : isHovered
                      ? "translate(2px, -2px)"
                      : "translate(0, 0)",
                  opacity: isClicked ? 0 : 1,
                  color: isHovered && !isClicked ? "#ffffff" : "#0d0d0d",
                  transitionDuration: isClicked ? "600ms" : "500ms",
                }}
              />
            </div>
          </div>

          <div className="absolute top-1/2 -left-8 -translate-y-1/2 sm:-left-16">
            <div
              className="h-px w-8 bg-[var(--border)] transition-all duration-500 sm:w-12"
              style={{
                transform: isClicked
                  ? "scaleX(0) translateX(-20px)"
                  : isHovered
                    ? "scaleX(1.5)"
                    : "scaleX(1)",
                opacity: isClicked ? 0 : isHovered ? 1 : 0.5,
              }}
            />
          </div>
          <div className="absolute top-1/2 -right-8 -translate-y-1/2 sm:-right-16">
            <div
              className="h-px w-8 bg-[var(--border)] transition-all duration-500 sm:w-12"
              style={{
                transform: isClicked
                  ? "scaleX(0) translateX(20px)"
                  : isHovered
                    ? "scaleX(1.5)"
                    : "scaleX(1)",
                opacity: isClicked ? 0 : isHovered ? 1 : 0.5,
              }}
            />
          </div>
        </div>

        <div
          className="mt-8 flex flex-col items-center gap-4 text-center transition-all delay-100 duration-500"
          style={{
            opacity: isClicked ? 0 : 1,
            transform: isClicked ? "translateY(20px)" : "translateY(0)",
            pointerEvents: isClicked ? "none" : "auto",
          }}
        >
          <p className="max-w-md text-sm leading-relaxed text-[#615d59]">
            {t.donation.cardDesc}
          </p>
          <span className="text-xs uppercase tracking-widest text-[#615d59]/75">
            {MINISTRY_INFO.email}
          </span>
        </div>
      </div>
    </section>
  );
}

export default LetsWorkTogether;
