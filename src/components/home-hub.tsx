import { useEffect, useState } from "react";
import { ArrowUpRight, BadgePercent, Gift, Mail, Save, Search, UserRound } from "lucide-react";
import { AVATAR_URL, FREE_URL, normalizeMailbox, TITLE_URL, tools, type ToolId, type ToolStatus } from "@/lib/hub-copy";
import { LegalNav } from "@/components/legal-nav";
import { ThemeMenu } from "@/components/theme-menu";
import { listInbox, readMail, type MailHeader } from "@/lib/mail";
import { copy, detectLang, isLang, languageOptions, RTL, type Lang } from "@/lib/messages";

type Filter = "all" | "live" | "soon";
type Session = { email: string; password: string };

const GLOWS = [
  "glow-bloom",
  "glow-sweep",
  "glow-ring",
  "glow-spark",
  "glow-twin",
  "glow-jewel",
  "glow-rise",
  "glow-trace",
  "glow-heart",
  "glow-dust",
];

function armGlow(event: { currentTarget: HTMLElement }) {
  const el = event.currentTarget;
  const name = GLOWS[Math.floor(Math.random() * GLOWS.length)] ?? GLOWS[0];
  el.style.setProperty("--glow", name);
  el.classList.remove("lit");
  void el.offsetWidth;
  el.classList.add("lit");
}

const toolIcon = {
  avatar: UserRound,
  titles: Search,
  free: Gift,
  saves: Save,
  pricing: BadgePercent,
} as const;

const toolArt = {
  avatar: "/tools/avatar.png",
  titles: "/tools/titles.png",
  free: "/tools/free.png",
  saves: "/tools/saves.png",
  pricing: "/tools/pricing.png",
} as const;

function toolName(lang: Lang, id: ToolId) {
  const t = copy[lang];
  if (id === "avatar") return t.avatarName;
  if (id === "titles") return t.titlesName;
  if (id === "free") return t.freeName;
  if (id === "pricing") return t.pricingName;
  return t.savesName;
}

function toolBody(lang: Lang, id: ToolId) {
  const t = copy[lang];
  if (id === "avatar") return t.avatarBody;
  if (id === "titles") return t.titlesBody;
  if (id === "free") return t.freeBody;
  if (id === "pricing") return t.pricingBody;
  return t.savesBody;
}

function toolUrl(id: ToolId) {
  if (id === "titles") return TITLE_URL;
  if (id === "free") return FREE_URL;
  return AVATAR_URL;
}

function openLabel(lang: Lang, id: ToolId) {
  const t = copy[lang];
  if (id === "titles") return t.titlesOpen;
  if (id === "free") return t.freeOpen;
  return t.openTool;
}

function applyLang(next: Lang) {
  document.documentElement.lang = next;
  document.documentElement.dir = RTL.has(next) ? "rtl" : "ltr";
  localStorage.setItem("consolecheat-lang", next);
}

export function HomeHub() {
  const [lang, setLang] = useState<Lang>("de");
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<ToolId>("avatar");
  const [session, setSession] = useState<Session | null>(null);
  const [messages, setMessages] = useState<MailHeader[]>([]);
  const [mailError, setMailError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [openUid, setOpenUid] = useState<number | null>(null);
  const [body, setBody] = useState("");
  const [bodyHtml, setBodyHtml] = useState("");
  const [bodyBusy, setBodyBusy] = useState(false);
  const [mailOpen, setMailOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("consolecheat-lang");
    const next = isLang(stored) ? stored : detectLang(navigator.languages);
    setLang(next);
    applyLang(next);
  }, []);

  useEffect(() => {
    if (!mailOpen) return;
    const node = document.getElementById(session ? "mail-dialog" : "mail-email");
    node?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMailOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [mailOpen, session]);

  const t = copy[lang];
  const visible = tools.filter((tool) => filter === "all" || tool.status === filter);
  const active = visible.find((tool) => tool.id === selected) ?? visible[0] ?? null;

  function chooseLang(next: Lang) {
    setLang(next);
    applyLang(next);
  }

  async function signIn(email: string, password: string) {
    setBusy(true);
    setMailError(null);
    try {
      const result = await listInbox(email, password);
      if (!result.ok) {
        setMailError(result.error === "auth" ? t.mailBad : result.error === "domain" ? t.mailInvalid : t.mailDown);
        return;
      }
      setSession({ email, password });
      setMessages(result.messages);
      setOpenUid(null);
      setBody("");
      setBodyHtml("");
    } catch {
      setMailError(t.mailDown);
    } finally {
      setBusy(false);
    }
  }

  async function openMessage(uid: number) {
    if (!session) return;
    setOpenUid(uid);
    setBody("");
    setBodyHtml("");
    setBodyBusy(true);
    try {
      const result = await readMail(session.email, session.password, uid);
      if (!result.ok) {
        setMailError(result.error === "auth" ? t.mailBad : t.mailDown);
        return;
      }
      setBody(result.text);
      setBodyHtml(result.html || "");
    } catch {
      setMailError(t.mailDown);
    } finally {
      setBodyBusy(false);
    }
  }

  async function refreshInbox() {
    if (!session) return;
    setBusy(true);
    setMailError(null);
    try {
      const result = await listInbox(session.email, session.password);
      if (!result.ok) {
        setMailError(result.error === "auth" ? t.mailBad : t.mailDown);
        return;
      }
      setMessages(result.messages);
    } catch {
      setMailError(t.mailDown);
    } finally {
      setBusy(false);
    }
  }

  function signOut() {
    setSession(null);
    setMessages([]);
    setOpenUid(null);
    setBody("");
    setBodyHtml("");
    setMailError(null);
  }

  return (
    <div className="night relative min-h-screen">
      <div className="night-sky" aria-hidden="true">
        <span className="lamp" />
      </div>
      {mailOpen ? (
        <div
          className="fixed inset-0 z-40 flex items-start justify-center overflow-y-auto bg-black/55 px-4 py-16 backdrop-blur-sm sm:py-20"
          onMouseDown={() => setMailOpen(false)}
        >
          <div
            id="mail-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={t.mailKicker}
            tabIndex={-1}
            onMouseDown={(event) => event.stopPropagation()}
            className="panel w-full max-w-3xl rounded-xl outline-none"
          >
            <MailBar
              lang={lang}
              error={mailError}
              busy={busy}
              session={session}
              messages={messages}
              openUid={openUid}
              body={body}
              bodyHtml={bodyHtml}
              bodyBusy={bodyBusy}
              onSignIn={signIn}
              onSignOut={signOut}
              onRefresh={refreshInbox}
              onOpen={openMessage}
              onClose={() => {
                setOpenUid(null);
                setBody("");
                setBodyHtml("");
              }}
              onDismiss={() => setMailOpen(false)}
            />
          </div>
        </div>
      ) : null}
      <div className="relative z-10">
      <header className="sticky top-0 z-30 border-b border-line bg-bg/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#tools" className="flex min-w-0 items-center gap-3">
            <Mark />
            <span className="truncate font-display text-lg font-semibold tracking-tight">{t.brand}</span>
          </a>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMailOpen(true)}
              onPointerEnter={armGlow}
              className="opt inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-sm font-medium text-fg"
            >
              <Mail className="size-4 text-steel" />
              {t.mailKicker}
            </button>
            <label className="sr-only" htmlFor="lang">
              {t.language}
            </label>
            <select
              id="lang"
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

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="hero relative">
          <div className="hero-copy">
            <p className="arrive eyebrow text-xs font-medium uppercase text-steel">{t.eyebrow}</p>
            <h1 className="arrive display-title mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-6xl" style={{ animationDelay: "80ms" }}>
              {t.title}
            </h1>
            <p className="arrive mt-5 max-w-2xl text-lg leading-relaxed text-muted" style={{ animationDelay: "160ms" }}>{t.lede}</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <p className="claim panel rounded-xl px-4 py-4 ps-6 text-base font-medium leading-relaxed text-fg">{t.freeClaim}</p>
              <p className="claim panel rounded-xl px-4 py-4 ps-6 text-base font-medium leading-relaxed text-fg">{t.privacyClaim}</p>
            </div>
            <p className="mt-4 text-sm text-subtle">{t.unofficial}</p>
          </div>
        </div>

        <section id="tools" className="mt-14 scroll-mt-28">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-2xl font-semibold tracking-tight">{t.toolsHeading}</h2>
            <div className="flex flex-wrap gap-1 rounded-xl border border-line bg-surface p-1" role="group" aria-label={t.toolsHeading}>
              {(
                [
                  ["all", t.filterAll],
                  ["live", t.filterLive],
                  ["soon", t.filterSoon],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={filter === id}
                  onClick={() => setFilter(id)}
                  onPointerEnter={armGlow}
                  className={
                    "opt h-10 rounded-lg px-4 text-sm font-medium " +
                    (filter === id ? "bg-accent text-accent-fg" : "text-fg")
                  }
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {active ? (
            <ToolDetail lang={lang} id={active.id} status={active.status} />
          ) : (
            <p className="panel mt-4 rounded-xl px-5 py-8 text-muted">{t.empty}</p>
          )}

          <ul className="tool-grid mt-4 grid gap-3">
            {visible.map((tool) => {
              const Icon = toolIcon[tool.id];
              const on = active?.id === tool.id;
              const name = toolName(lang, tool.id);
              const body = toolBody(lang, tool.id);
              const pill = () => (
                <StatusPill status={tool.status} label={tool.status === "live" ? t.live : t.soon} />
              );
              return (
                <li key={tool.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(tool.id)}
                    onPointerEnter={armGlow}
                    aria-pressed={on}
                    className="tool-card opt panel flex h-full w-full rounded-xl p-4 text-left"
                  >
                    <span className="plain-tool flex w-full flex-col items-start gap-3">
                      <span className="flex w-full items-center justify-between gap-3">
                        <span className="inline-flex size-11 items-center justify-center rounded-lg bg-raised text-steel">
                          <Icon className="size-5" />
                        </span>
                        {pill()}
                      </span>
                      <span className="font-display text-lg font-semibold tracking-tight">{name}</span>
                      <span className="text-sm leading-snug text-muted">{body}</span>
                    </span>
                    <span className="blue-tool w-full items-center gap-4">
                      <img src={toolArt[tool.id]} alt="" className="tool-art" draggable={false} />
                      <span className="flex min-w-0 flex-1 flex-col items-start gap-1.5">
                        <span className="flex w-full items-start justify-between gap-2">
                          <span className="font-display text-lg font-semibold tracking-tight">{name}</span>
                          {pill()}
                        </span>
                        <span className="text-sm leading-snug text-muted">{body}</span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <nav className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm" aria-label={t.toolsHeading}>
            <a href={AVATAR_URL} className="text-steel underline-offset-4 hover:underline">
              {t.avatarName}
            </a>
            <a href={FREE_URL} className="text-steel underline-offset-4 hover:underline">
              {t.freeName}
            </a>
            <a href={TITLE_URL} className="text-steel underline-offset-4 hover:underline">
              {t.titlesName}
            </a>
          </nav>
          <p className="mt-4 text-sm text-subtle">{t.moreSoon}</p>
        </section>
      </main>

      <footer className="mt-8 border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm leading-relaxed text-subtle sm:flex-row sm:items-end sm:justify-between sm:px-6">
          <div className="flex max-w-2xl flex-col gap-2">
            <p className="font-display text-base font-semibold text-fg">{t.brand}</p>
            <p className="text-fg">{t.freeClaim}</p>
            <p>{t.privacyClaim}</p>
            <p>{t.footerNote}</p>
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
    </div>
  );
}

function Mark() {
  return <img src="/logo.png" alt="" className="size-10 shrink-0 rounded-lg object-cover" />;
}

function StatusPill({ status, label }: { status: ToolStatus; label: string }) {
  return (
    <span
      className={
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium " +
        (status === "live" ? "bg-raised text-ok" : "bg-raised text-warn")
      }
    >
      <span className={"size-1.5 rounded-full " + (status === "live" ? "status-live bg-ok" : "bg-warn")} />
      {label}
    </span>
  );
}

function ToolDetail({ lang, id, status }: { lang: Lang; id: ToolId; status: ToolStatus }) {
  const t = copy[lang];
  const Icon = toolIcon[id];
  const pill = () => <StatusPill status={status} label={status === "live" ? t.live : t.soon} />;
  const action = () =>
    status === "live" ? (
      <a
        href={toolUrl(id)}
        onPointerEnter={armGlow}
        className="cta opt mt-5 inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-4 font-medium text-accent-fg"
      >
        {openLabel(lang, id)}
        <ArrowUpRight className="size-4" />
      </a>
    ) : (
      <p className="mt-5 text-sm text-subtle">
        {t.notYet}{" "}
        <a href={AVATAR_URL} className="text-steel underline-offset-4 hover:underline">
          {t.useAvatar}
        </a>
      </p>
    );
  return (
    <article className="panel mt-4 rounded-xl p-5 sm:p-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 flex-1">
          <div className="plain-tool max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-11 items-center justify-center rounded-lg bg-raised text-steel">
                <Icon className="size-5" />
              </span>
              {pill()}
            </div>
            <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight">{toolName(lang, id)}</h3>
            <p className="mt-2 leading-relaxed text-muted">{toolBody(lang, id)}</p>
            {action()}
          </div>
          <div className="blue-tool items-start gap-4 sm:gap-6">
            <img src={toolArt[id]} alt="" className="tool-art tool-art-lg" draggable={false} />
            <div className="min-w-0">
              {pill()}
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">{toolName(lang, id)}</h3>
              <p className="mt-2 leading-relaxed text-muted">{toolBody(lang, id)}</p>
              {action()}
            </div>
          </div>
        </div>
        {id === "avatar" ? (
          <ul className="grid w-full gap-2 sm:grid-cols-3 lg:max-w-md lg:grid-cols-1">
            {[t.regions, t.freeRun, t.priceFirst].map((item) => (
              <li key={item} onPointerEnter={armGlow} className="opt rounded-lg bg-raised px-3 py-3 text-sm leading-snug text-fg">
                {item}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}

function mailDocument(html: string) {
  const extra =
    '<meta name="viewport" content="width=device-width,initial-scale=1"><base target="_blank"><style>img,video{max-width:100%;height:auto}body{overflow-wrap:anywhere}</style>';
  if (/<html[\s>]/i.test(html)) {
    if (/<head[\s>]/i.test(html)) return html.replace(/<head([^>]*)>/i, `<head$1>${extra}`);
    return html.replace(/<html([^>]*)>/i, `<html$1><head>${extra}</head>`);
  }
  return `<!doctype html><html><head><meta charset="utf-8">${extra}<style>html,body{margin:0;background:#fff;color:#1a1714;font:16px/1.45 sans-serif}</style></head><body>${html}</body></html>`;
}

function MailBar({
  lang,
  error,
  busy,
  session,
  messages,
  openUid,
  body,
  bodyHtml,
  bodyBusy,
  onSignIn,
  onSignOut,
  onRefresh,
  onOpen,
  onClose,
  onDismiss,
}: {
  lang: Lang;
  error: string | null;
  busy: boolean;
  session: Session | null;
  messages: MailHeader[];
  openUid: number | null;
  body: string;
  bodyHtml: string;
  bodyBusy: boolean;
  onSignIn: (email: string, password: string) => void;
  onSignOut: () => void;
  onRefresh: () => void;
  onOpen: (uid: number) => void;
  onClose: () => void;
  onDismiss: () => void;
}) {
  const t = copy[lang];
  const [localError, setLocalError] = useState<string | null>(null);
  const shown = localError ?? error;

  return (
    <div className="flex max-h-[min(40rem,calc(100vh-8rem))] flex-col gap-3 overflow-auto px-4 py-4 sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="eyebrow text-xs font-medium uppercase text-subtle">
          {t.mailKicker}
          <span className="text-line"> · </span>
          <span className="text-steel">Purelymail</span>
        </p>
        <div className="flex items-center gap-1">
          {session ? (
            <>
              <button type="button" onClick={onRefresh} disabled={busy} className="h-11 px-2 text-sm text-muted disabled:opacity-60">
                {busy ? "…" : t.refresh}
              </button>
              <button type="button" onClick={onSignOut} className="h-11 px-2 text-sm text-muted">
                {t.logout}
              </button>
            </>
          ) : null}
          <button type="button" onClick={onDismiss} className="h-11 rounded-lg px-3 text-sm text-muted">
            {t.close}
          </button>
        </div>
      </div>
      <p className="text-sm font-medium leading-relaxed text-fg">{t.freeClaim}</p>
      <p className="text-sm leading-relaxed text-muted">{t.privacyClaim}</p>
        {session ? (
          <p className="text-sm text-fg">{session.email}</p>
        ) : (
          <form
            className="flex flex-col gap-2 sm:flex-row"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              const form = event.currentTarget;
              const address = form.elements.namedItem("email");
              const password = form.elements.namedItem("password");
              const emailValue = address instanceof HTMLInputElement ? address.value : "";
              const passValue = password instanceof HTMLInputElement ? password.value : "";
              const mailbox = normalizeMailbox(emailValue);
              if (!mailbox) {
                setLocalError(t.mailInvalid);
                return;
              }
              if (!passValue) return;
              if (address instanceof HTMLInputElement) address.value = mailbox;
              setLocalError(null);
              onSignIn(mailbox, passValue);
            }}
          >
            <label className="sr-only" htmlFor="mail-email">
              {t.mailLabel}
            </label>
            <input
              id="mail-email"
              name="email"
              type="email"
              autoComplete="username"
              inputMode="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              required
              placeholder={t.mailPlaceholder}
              onChange={() => setLocalError(null)}
              className="h-11 min-w-0 flex-1 rounded-lg border border-line bg-bg px-3 text-fg outline-none placeholder:text-subtle"
            />
            <label className="sr-only" htmlFor="mail-pass">
              {t.passLabel}
            </label>
            <input
              id="mail-pass"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              placeholder={t.passPlaceholder}
              className="h-11 min-w-0 flex-1 rounded-lg border border-line bg-bg px-3 text-fg outline-none placeholder:text-subtle"
            />
            <button
              type="submit"
              disabled={busy}
              className="h-11 shrink-0 rounded-lg bg-accent px-4 font-medium text-accent-fg disabled:opacity-60 sm:min-w-32"
            >
              {busy ? t.signingIn : t.signIn}
            </button>
          </form>
        )}
        <p className={shown ? "text-sm text-bad" : "text-sm text-subtle"} role={shown ? "alert" : undefined}>
          {shown ?? t.mailHint}
        </p>
        {session ? (
          <section aria-label={t.inbox} className="flex flex-col gap-2">
            <h2 className="font-display text-lg font-semibold tracking-tight">{t.inbox}</h2>
            {messages.length === 0 ? <p className="text-sm text-muted">{t.emptyInbox}</p> : null}
            <ul className="flex max-h-80 flex-col gap-2 overflow-auto">
              {messages.map((message) => {
                const open = openUid === message.uid;
                const when = message.date
                  ? new Intl.DateTimeFormat(lang, { dateStyle: "medium", timeStyle: "short" }).format(new Date(message.date))
                  : "";
                return (
                  <li key={message.uid} className="rounded-lg bg-raised">
                    <button type="button" onClick={() => (open ? onClose() : onOpen(message.uid))} className="flex w-full flex-col gap-1 px-3 py-3 text-left">
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="truncate font-medium">{message.from || "—"}</span>
                        <span className="shrink-0 text-xs text-subtle">{when}</span>
                      </span>
                      <span className="truncate text-sm text-muted">{message.subject || "—"}</span>
                    </button>
                    {open ? (
                      <div className="border-t border-line px-3 py-3">
                        {bodyBusy ? (
                          <p className="text-sm text-muted">…</p>
                        ) : bodyHtml ? (
                          <iframe
                            title={message.subject || "Mail"}
                            sandbox="allow-popups allow-popups-to-escape-sandbox"
                            srcDoc={mailDocument(bodyHtml)}
                            className="h-[28rem] w-full rounded-lg border border-line bg-white"
                          />
                        ) : (
                          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-fg">{body}</pre>
                        )}
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}
    </div>
  );
}
