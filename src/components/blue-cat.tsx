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
        <svg className="ccat-svg" viewBox="0 0 260 190">
          <defs>
            <linearGradient id="ccatBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8aecff" />
              <stop offset="42%" stopColor="#3ec8f6" />
              <stop offset="100%" stopColor="#1f97d2" />
            </linearGradient>
            <linearGradient id="ccatHead" x1="0" y1="0" x2="0.2" y2="1">
              <stop offset="0%" stopColor="#b6f4ff" />
              <stop offset="38%" stopColor="#4ed2fb" />
              <stop offset="100%" stopColor="#2bb4ea" />
            </linearGradient>
            <radialGradient id="ccatEye" cx="38%" cy="32%" r="70%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="72%" stopColor="#e7f8ff" />
              <stop offset="100%" stopColor="#b7e4f6" />
            </radialGradient>
          </defs>
          <ellipse className="shade" cx="132" cy="180" rx="52" ry="6" />
          <g className="tail">
            <path fill="#2eb6ea" d="M96 132 C62 140 34 124 28 100 C24 82 38 74 48 84 C58 94 46 112 74 122 C84 126 92 130 96 132 Z" />
            <g className="tail-mid">
              <path fill="#49d4fb" d="M40 92 C22 78 16 58 28 46 C36 38 48 44 46 56 C44 70 52 82 64 90 C54 96 46 96 40 92 Z" />
              <g className="tail-tip">
                <ellipse cx="30" cy="48" rx="11" ry="8" fill="#9aefff" />
                <ellipse cx="26" cy="45" rx="4" ry="3" fill="#e8fbff" opacity="0.8" />
              </g>
            </g>
          </g>
          <g className="leg back-a">
            <path fill="#2499d4" d="M92 136 c-2 14 -4 22 -1 30 c3 6 12 6 14 -1 c2 -8 1 -20 -1 -29 z" />
            <ellipse cx="100" cy="168" rx="9" ry="4" fill="#1b7fba" />
            <ellipse cx="96" cy="168" rx="1.7" ry="1.2" fill="#f4b4cc" />
            <ellipse cx="100" cy="169" rx="1.7" ry="1.2" fill="#f4b4cc" />
            <ellipse cx="104" cy="168" rx="1.7" ry="1.2" fill="#f4b4cc" />
          </g>
          <g className="leg back-b">
            <path fill="#3ec4f2" d="M114 138 c0 14 2 22 6 30 c3 6 11 5 13 -2 c1 -8 -2 -20 -4 -28 z" />
            <ellipse cx="126" cy="170" rx="10" ry="4.2" fill="#1b7fba" />
            <ellipse cx="121" cy="169" rx="1.8" ry="1.2" fill="#f7c2d6" />
            <ellipse cx="126" cy="170.5" rx="1.8" ry="1.2" fill="#f7c2d6" />
            <ellipse cx="131" cy="169" rx="1.8" ry="1.2" fill="#f7c2d6" />
          </g>
          <g className="body">
            <g className="torso">
              <ellipse cx="128" cy="132" rx="46" ry="32" fill="url(#ccatBody)" />
              <ellipse cx="118" cy="122" rx="18" ry="10" fill="#8ae7ff" opacity="0.45" />
              <ellipse cx="136" cy="144" rx="24" ry="16" fill="#f7fdff" />
              <path className="fur" d="M112 124 c6 8 4 16 -2 22" />
              <path className="fur" d="M128 118 c4 10 2 18 -2 24" />
              <g className="fluff">
                <ellipse cx="148" cy="126" rx="8" ry="6" fill="#e9fbff" />
                <ellipse cx="156" cy="132" rx="6" ry="5" fill="#f7fdff" />
                <ellipse cx="142" cy="132" rx="5" ry="4" fill="#d8f6ff" />
              </g>
            </g>
          </g>
          <g className="leg front-a">
            <path fill="#2499d4" d="M154 136 C148 150 146 162 150 170 C154 178 170 178 172 170 C176 160 170 148 164 136 Z" />
            <ellipse cx="161" cy="172" rx="8" ry="3.2" fill="#166da6" />
            <ellipse cx="157" cy="171" rx="1.6" ry="1.1" fill="#f4b4cc" />
            <ellipse cx="161" cy="172.2" rx="1.6" ry="1.1" fill="#f4b4cc" />
            <ellipse cx="165" cy="171" rx="1.6" ry="1.1" fill="#f4b4cc" />
          </g>
          <g className="leg front-b">
            <path fill="#5ad8fc" d="M172 132 C176 148 180 162 188 170 C194 178 176 180 170 170 C164 160 166 146 168 132 Z" />
            <ellipse cx="180" cy="172" rx="10" ry="3.6" fill="#1878b4" />
            <ellipse cx="174" cy="171" rx="1.9" ry="1.3" fill="#f7c0d6" />
            <ellipse cx="179" cy="172.4" rx="2" ry="1.3" fill="#ffd0e2" />
            <ellipse cx="184" cy="171.2" rx="1.9" ry="1.3" fill="#f7c0d6" />
            <ellipse cx="179" cy="169" rx="1.4" ry="1" fill="#ffd6e6" />
          </g>
          <g className="head">
            <g className="ear ear-a">
              <path fill="#35c0ef" d="M132 62 L142 22 C148 36 156 52 164 66 Z" />
              <path fill="#f4a4c6" d="M140 58 L146 34 C150 44 154 54 158 60 Z" />
              <path className="crease" d="M144 56 C146 42 150 36 154 32" />
              <g className="tuft">
                <path fill="#e7fbff" d="M138 30 l2 -7 l2 6 z" />
                <path fill="#c5f4ff" d="M142 28 l1 -6 l3 6 z" />
              </g>
            </g>
            <ellipse className="face" cx="176" cy="84" rx="48" ry="42" fill="url(#ccatHead)" />
            <ellipse cx="160" cy="70" rx="16" ry="8" fill="#fff" opacity="0.28" />
            <g className="cheek cheek-a">
              <ellipse cx="138" cy="96" rx="12" ry="9" fill="#7adfff" />
              <ellipse cx="134" cy="100" rx="6" ry="5" fill="#b8f3ff" opacity="0.7" />
            </g>
            <g className="cheek cheek-b">
              <ellipse cx="210" cy="92" rx="12" ry="9" fill="#6fd8f8" />
              <ellipse cx="214" cy="96" rx="6" ry="5" fill="#c6f6ff" opacity="0.65" />
            </g>
            <g className="ear ear-b">
              <path fill="#5ad8fc" d="M168 58 L186 16 C194 32 204 50 210 64 Z" />
              <path fill="#ffb4d4" d="M176 54 L186 28 C190 40 196 50 200 56 Z" />
              <path className="crease" d="M180 52 C184 38 188 32 194 28" />
              <g className="tuft">
                <path fill="#f4fdff" d="M182 22 l2 -7 l2 6 z" />
                <path fill="#d7f7ff" d="M186 20 l1 -6 l3 6 z" />
              </g>
            </g>
            <ellipse cx="168" cy="98" rx="22" ry="14" fill="#eefbff" />
            <ellipse cx="160" cy="96" rx="3.2" ry="2.2" fill="#d5f3ff" />
            <ellipse cx="176" cy="98" rx="3.2" ry="2.2" fill="#d5f3ff" />
            <ellipse cx="168" cy="104" rx="2.4" ry="1.6" fill="#d5f3ff" />
            <g className="eyes">
              <path className="lid" d="M146 70c6-8 16-8 22-1" />
              <path className="lid" d="M184 66c7-9 18-9 24-1" />
              <ellipse className="eye eye-a" cx="158" cy="78" rx="12" ry="14" fill="url(#ccatEye)" />
              <ellipse className="eye eye-b" cx="196" cy="74" rx="13" ry="15" fill="url(#ccatEye)" />
              <g className="pupils">
                <ellipse cx="160" cy="80" rx="6.2" ry="7.4" fill="#1a6f96" opacity="0.35" />
                <ellipse cx="198" cy="76" rx="6.6" ry="8" fill="#1a6f96" opacity="0.35" />
                <ellipse className="pupil" cx="160" cy="81" rx="3.3" ry="5.4" />
                <ellipse className="pupil" cx="198" cy="77" rx="3.5" ry="5.8" />
                <circle className="glint" cx="155" cy="73" r="2.8" />
                <circle className="glint" cx="193" cy="69" r="3.1" />
                <circle cx="163" cy="84" r="1.1" fill="#c9f3ff" />
                <circle cx="201" cy="80" r="1.2" fill="#c9f3ff" />
              </g>
            </g>
            <g className="brow">
              <path d="M146 64c6-4 12-4 16 0" />
              <path d="M184 60c7-4 14-4 18 0" />
            </g>
            <path className="nose" fill="#f07aa8" d="M184 96 L190 104 L178 104 Z" />
            <ellipse cx="184" cy="98" rx="1.3" ry="0.8" fill="#ffd0e2" />
            <circle cx="181" cy="103" r="0.7" fill="#c45b80" />
            <circle cx="187" cy="103" r="0.7" fill="#c45b80" />
            <path className="mouth" d="M184 105 L184 110" />
            <path className="grin" fill="#16324a" d="M176 110 q8 8 16 0 q-8 3 -16 0 z" />
            <ellipse className="tongue" cx="184" cy="116" rx="3.4" ry="2.4" fill="#ff8eb4" opacity="0" />
            <g className="whiskers whisk-a">
              <line x1="156" y1="102" x2="112" y2="94" />
              <line x1="154" y1="108" x2="108" y2="110" />
              <line x1="156" y1="114" x2="114" y2="124" />
            </g>
            <g className="whiskers whisk-b">
              <line x1="204" y1="100" x2="248" y2="92" />
              <line x1="206" y1="106" x2="252" y2="108" />
              <line x1="204" y1="112" x2="246" y2="122" />
            </g>
          </g>
          <g className="purr">
            <path d="M214 42 q12 -10 7 -20" />
            <path d="M226 50 q14 -10 8 -22" />
            <path d="M236 58 q12 -8 6 -18" />
          </g>
        </svg>
        <span className="heart" />
      </div>
    </div>,
    document.body,
  );
}
