"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, Mail, Phone } from "lucide-react";
import { MINISTRY_INFO } from "@/data/ministry";
import { useLanguage } from "@/context/LanguageContext";

export function PrayerRequestForm() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [topicIndex, setTopicIndex] = useState(0);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const topic = t.prayer.focusOptions[topicIndex] ?? t.prayer.focusOptions[0];

  const mailtoHref = `mailto:${MINISTRY_INFO.email}?subject=${encodeURIComponent(
    `Prayer Request: ${topic}${name ? ` from ${name}` : ""}`
  )}&body=${encodeURIComponent(
    `Name: ${name || "Anonymous"}\nContact: ${contact || "Not provided"}\nCategory: ${topic}\n\nPrayer Request:\n${message}`
  )}`;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-serif text-2xl font-semibold text-[var(--foreground)]">
          {t.prayer.preparedTitle}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--muted)]">
          {t.prayer.preparedDesc}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-dark)]"
          >
            <Mail className="h-4 w-4" />
            {t.prayer.sendEmailBtn}
          </a>
          <a
            href={MINISTRY_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-5 py-2.5 text-sm font-semibold text-[var(--foreground)]"
          >
            <Phone className="h-4 w-4 text-[var(--accent-dark)]" />
            {t.prayer.callBtn} {MINISTRY_INFO.phone}
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setMessage("");
          }}
          className="mt-5 text-xs font-semibold text-[var(--accent-dark)] underline underline-offset-4"
        >
          {t.prayer.anotherBtn}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8"
    >
      <h3 className="font-serif text-2xl font-semibold text-[var(--foreground)]">
        {t.prayer.formTitle}
      </h3>
      <p className="mt-1 text-sm text-[var(--muted)]">{t.prayer.formSub}</p>

      <div className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="prayer-name" className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              {t.prayer.nameLabel}
            </label>
            <input
              id="prayer-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.prayer.namePlaceholder}
              className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-white/80 px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
            />
          </div>
          <div>
            <label htmlFor="prayer-contact" className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              {t.prayer.contactLabel}
            </label>
            <input
              id="prayer-contact"
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder={t.prayer.contactPlaceholder}
              className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-white/80 px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="prayer-topic" className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
            {t.prayer.focusLabel}
          </label>
          <select
            id="prayer-topic"
            value={topicIndex}
            onChange={(e) => setTopicIndex(Number(e.target.value))}
            className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-white/80 px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
          >
            {t.prayer.focusOptions.map((option, idx) => (
              <option key={option} value={idx}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="prayer-message" className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
            {t.prayer.messageLabel}
          </label>
          <textarea
            id="prayer-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t.prayer.messagePlaceholder}
            className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-white/80 px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--navy)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-dark)] sm:w-auto"
        >
          <Send className="h-4 w-4" />
          {t.prayer.submitBtn}
        </button>
      </div>
    </form>
  );
}
