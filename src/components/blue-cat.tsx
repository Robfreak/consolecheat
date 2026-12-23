import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const TRICKS = [
  "is-lick",
  "is-stretch",
  "is-bat",
  "is-tilt",
  "is-pounce",
  "is-yawn",
  "is-roll",
  "is-look",
  "is-loaf",
  "is-knead",
  "is-sniff",
  "is-scratch",
  "is-curl",
  "is-shake",
  "is-slowblink",
  "is-chase",
  "is-wave",
  "is-perk",
  "is-giggle",
];
const CLICKS = ["is-chirp", "is-hop", "is-bump", "is-wink", "is-gift"];

function isTrick(name: string) {
  return TRICKS.includes(name);
}

export function BlueCat({ active }: { active: boolean }) {
  const node = useRef<HTMLDivElement>(null);
  const sprite = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  const api = useRef({ arm: () => {}, away: () => {} });
  const poke = useRef(() => {});
  const [mounted, setMounted] = useState(false);
  const [cls, setCls] = useState("is-hide");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const root = node.current;
    const body = sprite.current;
    if (!root || !body) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pos = { x: -220, y: 180 };
    const lag = { x: 0, y: 0 };
    const mouse = { x: window.innerWidth * 0.55, y: window.innerHeight * 0.62 };
    let born = false;
    let fleeing = false;
    let entering = false;
    let entry = { x: 120, y: 180 };
    let fleeTo = { x: -220, y: 180 };
    let face = 1;
    let wait = 0;
    let trickUntil = 0;
    let nextTrickAt = 0;
    let arrivedAt = 0;
    let clickUntil = 0;
    let mode = "is-hide";
    let last = performance.now();
    let raf = 0;

    const setMode = (name: string) => {
      if (mode === name) return;
      mode = name;
      setCls(name);
    };

    const onMove = (event: PointerEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };

    const spawn = () => {
      if (!activeRef.current || born) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const edge = Math.floor(Math.random() * 4);
      if (edge === 0) {
        pos.x = -180;
        pos.y = h * (0.22 + Math.random() * 0.5);
      } else if (edge === 1) {
        pos.x = w + 30;
        pos.y = h * (0.22 + Math.random() * 0.5);
      } else if (edge === 2) {
        pos.x = w * (0.15 + Math.random() * 0.7);
        pos.y = -160;
      } else {
        pos.x = w * (0.15 + Math.random() * 0.7);
        pos.y = h + 20;
      }
      entry = {
        x: Math.min(w - 120, Math.max(24, pos.x < 0 ? 90 : pos.x > w ? w - 200 : pos.x)),
        y: Math.min(h - 110, Math.max(70, pos.y < 0 ? 140 : pos.y > h ? h - 150 : pos.y)),
      };
      lag.x = mouse.x;
      lag.y = mouse.y;
      born = true;
      entering = true;
      fleeing = false;
      arrivedAt = 0;
      root.hidden = false;
      setMode("is-walk");
    };

    const arm = () => {
      window.clearTimeout(wait);
      if (!born) wait = window.setTimeout(spawn, 10000);
    };

    const away = () => {
      window.clearTimeout(wait);
      if (!born) return;
      fleeing = true;
      entering = false;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const spots = [
        { x: -200, y: pos.y },
        { x: w + 40, y: pos.y },
        { x: pos.x, y: -180 },
        { x: pos.x, y: h + 30 },
      ];
      fleeTo = spots.reduce((best, spot) =>
        Math.hypot(spot.x - pos.x, spot.y - pos.y) < Math.hypot(best.x - pos.x, best.y - pos.y) ? spot : best,
      );
      setMode("is-flee");
    };

    api.current.arm = arm;
    api.current.away = away;
    poke.current = () => {
      if (!born || fleeing || entering) return;
      const pick = CLICKS[Math.floor(Math.random() * CLICKS.length)] ?? "is-chirp";
      setMode(pick);
      clickUntil = performance.now() + 1500;
      arrivedAt = 0;
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!born) return;

      const w = window.innerWidth;
      const h = window.innerHeight;
      const aimX = mouse.x + (face > 0 ? -70 : 70);
      const aimY = Math.min(h - 30, Math.max(8, mouse.y + 28));
      const follow = 1 - Math.exp(-dt * 2.1);
      lag.x += (aimX - lag.x) * follow;
      lag.y += (aimY - lag.y) * follow;

      let tx = lag.x;
      let ty = lag.y;
      let speed = 112 + Math.sin(now / 160) * 26;
      if (entering) {
        tx = entry.x;
        ty = entry.y;
        speed = 156;
      }
      if (fleeing) {
        tx = fleeTo.x;
        ty = fleeTo.y;
        speed = 780;
      }

      const dx = tx - pos.x;
      const dy = ty - pos.y;
      const dist = Math.hypot(dx, dy) || 0.0001;
      const near =
        !fleeing &&
        !entering &&
        Math.hypot(mouse.x - (pos.x + 140), mouse.y - (pos.y + 70)) < 78;

      if (!near) {
        const step = Math.min(dist, speed * dt);
        pos.x += (dx / dist) * step;
        pos.y += (dy / dist) * step;
        if (Math.abs(dx) > 8) face = dx > 0 ? 1 : -1;
      }

      if (fleeing) {
        setMode("is-flee");
        if (pos.x < -190 || pos.x > w + 30 || pos.y < -170 || pos.y > h + 20) {
          born = false;
          fleeing = false;
          setMode("is-hide");
        }
      } else if (entering) {
        setMode("is-walk");
        if (dist < 18) entering = false;
      } else if (now < clickUntil) {
        // a click owns the cat for a moment
      } else if (near) {
        setMode("is-pet");
        arrivedAt = 0;
      } else if (dist > (mode === "is-walk" ? 22 : 52)) {
        setMode("is-walk");
        arrivedAt = 0;
      } else if (!arrivedAt) {
        arrivedAt = now;
        setMode("is-sit");
      } else if (isTrick(mode) && now < trickUntil) {
        // keep the little game going
      } else if (now - arrivedAt > 900 && now >= nextTrickAt) {
        const pick = TRICKS[Math.floor(Math.random() * TRICKS.length)] ?? "is-lick";
        setMode(pick);
        trickUntil = now + 1300 + Math.random() * 1100;
        nextTrickAt = trickUntil + 1600 + Math.random() * 3200;
      } else {
        setMode("is-sit");
      }

      const lean = fleeing ? (face > 0 ? -6 : 6) : Math.max(-7, Math.min(7, dy / 28));
      root.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      body.style.transform = `scaleX(${face}) rotate(${lean}deg)`;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    if (activeRef.current) arm();

    return () => {
      window.clearTimeout(wait);
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      api.current.arm = () => {};
      api.current.away = () => {};
      poke.current = () => {};
    };
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;
    if (active) api.current.arm();
    else api.current.away();
  }, [active, mounted]);

  if (!mounted) return null;

  return createPortal(
    <div
      ref={node}
      className={"ccat " + cls}
      onPointerDown={(event) => {
        event.preventDefault();
        poke.current();
      }}
    >
      <div ref={sprite} className="ccat-sprite">
        <svg className="ccat-svg" viewBox="0 0 210 156">
          <ellipse className="shade" cx="112" cy="148" rx="40" ry="5" />
          <g className="tail">
            <path fill="#2eb6ea" d="M70 112 C34 118 12 96 18 72 C22 56 40 52 46 68 C52 86 34 98 62 106 C70 110 74 114 70 112 Z" />
            <g className="tail-tip">
              <ellipse cx="28" cy="64" rx="9" ry="7" fill="#8ae7ff" />
            </g>
          </g>
          <g className="leg back-a">
            <path fill="#2aa8dc" d="M78 114 c-1 12 -2 18 0 24 c2 5 9 5 11 0 c2 -6 1 -16 0 -24 z" />
            <ellipse cx="84" cy="140" rx="7" ry="3.2" fill="#1c86c0" />
          </g>
          <g className="leg back-b">
            <path fill="#3ec4f2" d="M96 116 c0 12 1 18 4 24 c2 4 8 4 10 -1 c1 -6 -1 -16 -2 -23 z" />
            <ellipse cx="104" cy="142" rx="7" ry="3.2" fill="#1c86c0" />
          </g>
          <g className="body">
            <g className="torso">
              <ellipse cx="108" cy="108" rx="36" ry="26" fill="#4fd4fb" />
              <ellipse cx="112" cy="116" rx="20" ry="14" fill="#f7fdff" />
              <ellipse cx="98" cy="100" rx="12" ry="7" fill="#9aebff" opacity="0.55" />
            </g>
          </g>
          <g className="leg front-a">
            <path fill="#2aa8dc" d="M124 116 c0 12 0 18 2 24 c2 4 8 4 10 0 c1 -6 0 -16 -1 -24 z" />
            <ellipse cx="132" cy="142" rx="7" ry="3.2" fill="#1c86c0" />
          </g>
          <g className="leg front-b">
            <path fill="#5ad8fc" d="M142 114 c2 12 4 18 8 24 c2 4 8 3 9 -2 c0 -6 -3 -16 -5 -22 z" />
            <ellipse cx="154" cy="140" rx="8" ry="3.4" fill="#1c86c0" />
            <ellipse cx="150" cy="140" rx="1.6" ry="1.1" fill="#f7c2d4" />
            <ellipse cx="154" cy="141" rx="1.6" ry="1.1" fill="#f7c2d4" />
            <ellipse cx="158" cy="140" rx="1.6" ry="1.1" fill="#f7c2d4" />
          </g>
          <g className="head">
            <g className="ear ear-a">
              <path fill="#3ec6f4" d="M108 48 L116 16 C120 28 126 40 132 50 Z" />
              <path fill="#f7a8c8" d="M114 44 L118 26 C120 34 124 42 126 46 Z" />
            </g>
            <g className="ear ear-b">
              <path fill="#5ad8fc" d="M140 46 L154 12 C160 26 166 40 168 50 Z" />
              <path fill="#ffb7d4" d="M148 42 L154 24 C158 32 162 40 164 44 Z" />
            </g>
            <ellipse className="face" cx="140" cy="68" rx="38" ry="34" fill="#4fd4fb" />
            <ellipse cx="132" cy="78" rx="16" ry="10" fill="#eefbff" />
            <ellipse className="blush" cx="112" cy="78" rx="7" ry="4" fill="#ffb0d0" />
            <ellipse className="blush" cx="164" cy="76" rx="7" ry="4" fill="#ffb0d0" />
            <g className="eyes">
              <ellipse className="eye eye-a" cx="124" cy="64" rx="9" ry="11" fill="#fff" />
              <ellipse className="eye eye-b" cx="152" cy="62" rx="10" ry="12" fill="#fff" />
              <g className="pupils">
                <ellipse className="pupil" cx="126" cy="66" rx="3.4" ry="4.8" />
                <ellipse className="pupil" cx="154" cy="64" rx="3.6" ry="5.2" />
                <circle className="glint" cx="123" cy="61" r="2.2" />
                <circle className="glint" cx="151" cy="59" r="2.4" />
                <circle cx="128" cy="69" r="0.9" fill="#bfefff" />
                <circle cx="156" cy="67" r="1" fill="#bfefff" />
              </g>
            </g>
            <path className="nose" fill="#f48bb0" d="M146 78 L150 84 L142 84 Z" />
            <path className="grin" fill="#16324a" d="M142 86 q8 9 16 0 q-8 4 -16 0 z" />
            <ellipse className="tongue" cx="150" cy="92" rx="3.2" ry="2.2" fill="#ff8eb4" opacity="0" />
            <g className="whiskers" stroke="#f4fdff">
              <line x1="118" y1="82" x2="86" y2="76" />
              <line x1="118" y1="86" x2="84" y2="88" />
              <line x1="118" y1="90" x2="88" y2="98" />
              <line x1="162" y1="80" x2="196" y2="74" />
              <line x1="164" y1="84" x2="200" y2="86" />
              <line x1="162" y1="88" x2="196" y2="96" />
            </g>
          </g>
          <g className="purr">
            <path d="M176 36 q10 -8 6 -16" />
            <path d="M186 42 q12 -8 7 -18" />
          </g>
        </svg>
        <span className="heart" />
      </div>
    </div>,
    document.body,
  );
}
