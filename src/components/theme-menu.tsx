import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { BlueCat } from "@/components/blue-cat";
import { applyTheme, isTheme, type Theme } from "@/lib/theme";

const ORDER: Theme[] = ["dark", "light", "blue"];

const IDLE = [
  "hair",
  "ears",
  "ears2",
  "tail",
  "paw",
  "blink",
  "whisker",
  "yawn",
  "ribbon",
  "dust",
  "heart",
  "curl",
  "stretch",
  "wiggle",
  "purr",
  "fall",
  "reach",
  "star",
  "eyes",
  "flick",
  "comb",
  "boop",
  "bow",
  "zzz",
  "lock",
] as const;

export function ThemeMenu({ labels }: { labels: Record<Theme, string> }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const onImpressum = useRouterState({
    select: (state) => /\/impressum\/?$/.test(state.location.pathname),
  });

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    if (isTheme(current)) setTheme(current);
  }, []);

  useEffect(() => {
    function onPointer(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const list = [theme, ...ORDER.filter((item) => item !== theme)];

  function choose(next: Theme) {
    setTheme(next);
    applyTheme(next);
    setOpen(false);
  }

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-sm font-medium text-fg"
      >
        <Swatch theme={theme} />
        {labels[theme]}
      </button>
      {open ? (
        <div role="menu" className="panel absolute end-0 z-50 mt-2 min-w-40 rounded-xl p-1">
          {list.map((item) => (
            <button
              key={item}
              type="button"
              role="menuitemradio"
              aria-checked={item === theme}
              onClick={() => choose(item)}
              className={
                "flex h-10 w-full items-center gap-2 rounded-lg px-3 text-start text-sm " +
                (item === theme ? "bg-raised text-fg" : "text-muted")
              }
            >
              <Swatch theme={item} />
              {labels[item]}
            </button>
          ))}
        </div>
      ) : null}
      <BlueIdle on={theme === "blue"} />
      <BlueCat active={theme === "blue" && onImpressum} />
    </div>
  );
}

function Swatch({ theme }: { theme: Theme }) {
  const color = theme === "light" ? "#f4f1eb" : theme === "blue" ? "#3ee0ff" : "#121826";
  return <span className="size-3.5 shrink-0 rounded-full border border-line" style={{ background: color }} />;
}

function BlueIdle({ on }: { on: boolean }) {
  const [name, setName] = useState<string | null>(null);
  const [spot, setSpot] = useState(0);
  const [play, setPlay] = useState(0);

  useEffect(() => {
    if (!on) return;
    let idle = false;
    let wait = 0;
    let gap = 0;
    let hide = 0;
    const clear = () => {
      window.clearTimeout(wait);
      window.clearTimeout(gap);
      window.clearTimeout(hide);
    };
    const next = () => {
      if (!idle) return;
      const pick = IDLE[Math.floor(Math.random() * IDLE.length)] ?? "hair";
      setName(pick);
      setSpot(Math.floor(Math.random() * 6));
      setPlay((value) => value + 1);
      hide = window.setTimeout(() => setName(null), 7600);
      gap = window.setTimeout(next, 20000 + Math.random() * 25000);
    };
    const wake = () => {
      const was = idle;
      idle = false;
      clear();
      if (was) setName(null);
      wait = window.setTimeout(() => {
        idle = true;
        next();
      }, 180000);
    };
    wake();
    const opts = { passive: true } as const;
    window.addEventListener("pointermove", wake, opts);
    window.addEventListener("pointerdown", wake, opts);
    window.addEventListener("keydown", wake);
    window.addEventListener("wheel", wake, opts);
    return () => {
      clear();
      window.removeEventListener("pointermove", wake);
      window.removeEventListener("pointerdown", wake);
      window.removeEventListener("keydown", wake);
      window.removeEventListener("wheel", wake);
    };
  }, [on]);

  if (!on || !name) return null;
  return (
    <div className={"idle-stage spot-" + spot} aria-hidden="true">
      <div key={play} className={"idle idle-" + name} />
    </div>
  );
}
