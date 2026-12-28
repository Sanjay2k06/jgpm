"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, Mail } from "lucide-react";
import { MINISTRY_INFO } from "@/data/ministry";
import { useLanguage } from "@/context/LanguageContext";

export function ContactForm() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const effectiveSubject = subject || t.contact.defaultSubject;

  const mailtoHref = `mailto:${MINISTRY_INFO.email}?subject=${encodeURIComponent(
    `${effectiveSubject}${name ? ` — ${name}` : ""}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nReply Email: ${email || "Not provided"}\n\nMessage:\n${message}`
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
          {t.contact.readyTitle}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--muted)]">
          {t.contact.readyDesc}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-dark)]"
          >
            <Mail className="h-4 w-4" />
            {t.contact.openEmailBtn}
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setMessage("");
            }}
            className="rounded-full border border-[var(--border)] px-5 py-2.5 text-sm font-semibold text-[var(--foreground)]"
          >
            {t.contact.editBtn}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8"
    >
      <h3 className="font-serif text-2xl font-semibold text-[var(--foreground)]">
        {t.contact.formTitle}
      </h3>
      <p className="mt-1 text-sm text-[var(--muted)]">{t.contact.formSub}</p>

      <div className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              {t.contact.nameLabel}
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.contact.namePlaceholder}
              className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-white/80 px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              {t.contact.emailInputLabel}
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-white/80 px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
            {t.contact.subjectLabel}
          </label>
          <input
            id="contact-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={t.contact.defaultSubject}
            className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-white/80 px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
            {t.contact.messageLabel}
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t.contact.messagePlaceholder}
            className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-white/80 px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--navy)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-dark)] sm:w-auto"
        >
          <Send className="h-4 w-4" />
          {t.contact.submitBtn}
        </button>
      </div>
    </form>
  );
}
