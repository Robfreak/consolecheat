import { useEffect, useState } from "react";
import { LegalNav } from "@/components/legal-nav";
import { ThemeMenu } from "@/components/theme-menu";
import { copy, detectLang, isLang, languageOptions, RTL, type Lang } from "@/lib/messages";
import type { TosDoc } from "@/lib/tos-copy";

function applyLang(next: Lang) {
  document.documentElement.lang = next;
  document.documentElement.dir = RTL.has(next) ? "rtl" : "ltr";
  localStorage.setItem("consolecheat-lang", next);
}

function Mark() {
  return <img src="/logo.png" alt="" className="size-10 shrink-0 rounded-lg object-cover" />;
}

function MailText({ text }: { text: string }) {
  const email = "support@consolecheat.com";
  const parts = text.split(email);
  if (parts.length === 1) return text;
  return parts.map((part, index) => (
    <span key={index}>
      {part}
      {index < parts.length - 1 ? (
        <a href={`mailto:${email}`} className="text-steel underline-offset-4 hover:underline">
          {email}
        </a>
      ) : null}
    </span>
  ));
}

function ParagraphText({ text }: { text: string }) {
  const key = "consolecheat-psn-free-v1";
  const parts = text.split(key);
  if (parts.length === 1) return <MailText text={text} />;
  return parts.map((part, index) => (
    <span key={index}>
      <MailText text={part} />
      {index < parts.length - 1 ? <code className="break-all font-mono text-sm text-fg">{key}</code> : null}
    </span>
  ));
}

export function LegalPage({ docs }: { docs: Record<Lang, TosDoc> }) {
  const [lang, setLang] = useState<Lang>("de");

  useEffect(() => {
    const stored = localStorage.getItem("consolecheat-lang");
    const next = isLang(stored) ? stored : detectLang(navigator.languages);
    setLang(next);
    applyLang(next);
  }, []);

  const t = copy[lang];
  const doc = docs[lang];

  useEffect(() => {
    document.title = `${doc.title} · consolecheat`;
  }, [doc.title]);

  function chooseLang(next: Lang) {
    setLang(next);
    applyLang(next);
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="/" className="flex min-w-0 items-center gap-3">
            <Mark />
            <span className="truncate font-display text-lg font-semibold tracking-tight">{t.brand}</span>
          </a>
          <div className="flex items-center gap-2">
            <label className="sr-only" htmlFor="legal-lang">
              {t.language}
            </label>
            <select
              id="legal-lang"
              value={lang}
              onChange={(event) => {
                if (isLang(event.target.value)) chooseLang(event.target.value);
              }}
              className="h-11 w-28 rounded-lg border border-line bg-surface px-2 text-sm text-fg sm:w-36"
            >
              {languageOptions.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
            <ThemeMenu labels={{ dark: t.themeDark, light: t.themeLight, blue: t.themeBlue }} />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="eyebrow text-xs font-medium uppercase text-steel">{doc.kicker}</p>
        <h1 className="display-title mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{doc.title}</h1>
        <a href="/" className="mt-4 inline-block text-sm text-steel underline-offset-4 hover:underline">
          {doc.back}
        </a>
        <div className="mt-8 flex flex-col gap-8">
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-semibold tracking-tight">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 leading-relaxed text-muted">
                  <ParagraphText text={paragraph} />
                </p>
              ))}
            </section>
          ))}
        </div>
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm leading-relaxed text-subtle sm:flex-row sm:items-end sm:justify-between sm:px-6">
          <div className="flex max-w-2xl flex-col gap-2">
            <p className="text-fg">{t.brand}</p>
            <p>
              <a href="mailto:support@consolecheat.com" className="text-steel underline-offset-4 hover:underline">
                {t.supportLabel}: support@consolecheat.com
              </a>
            </p>
          </div>
          <LegalNav t={t} />
        </div>
      </footer>
    </div>
  );
}
