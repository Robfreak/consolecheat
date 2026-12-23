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
        Math.hypot(mouse.x - (pos.x + 118), mouse.y - (pos.y + 58)) < 70;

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
        <svg className="ccat-svg" viewBox="0 0 230 150">
          <ellipse className="shade" cx="118" cy="140" rx="52" ry="6" />
          <g className="tail">
            <path d="M62 96 C28 100 12 74 22 48 C30 28 52 36 58 58" />
          </g>
          <g className="leg back-a">
            <path d="M78 108 C74 122 70 132 66 138 C78 140 84 128 86 114 Z" />
          </g>
          <g className="leg back-b">
            <path d="M96 110 C98 124 102 134 110 138 C98 142 90 128 92 114 Z" />
          </g>
          <g className="body">
            <path d="M70 104 C62 86 74 62 108 56 C142 50 168 62 176 84 C184 104 166 124 128 126 C96 128 78 118 70 104 Z" />
            <path className="belly" d="M118 96 C132 94 150 104 146 118 C132 124 112 118 108 108 C106 100 110 96 118 96 Z" />
            <path className="rim" d="M78 84 C98 60 140 52 172 66" />
          </g>
          <g className="leg front-a">
            <path d="M150 108 C148 122 146 132 142 138 C154 140 160 126 158 112 Z" />
          </g>
          <g className="leg front-b">
            <path d="M166 106 C170 120 174 132 182 136 C170 140 162 124 164 110 Z" />
          </g>
          <g className="head">
            <g className="ear ear-a">
              <polygon points="158,52 168,22 184,50" />
              <polygon className="inner" points="164,48 170,30 178,48" />
            </g>
            <g className="ear ear-b">
              <polygon points="186,48 202,20 214,52" />
              <polygon className="inner" points="192,46 202,28 208,48" />
            </g>
            <path className="face" d="M156 70 C154 48 176 40 196 48 C214 56 220 76 210 90 C198 104 170 104 158 92 C150 84 152 76 156 70 Z" />
            <path className="muzzle" d="M186 86 C196 84 208 90 206 98 C198 104 186 100 184 94 Z" />
            <g className="eyes">
              <path className="eye eye-a" d="M168 70 Q174 64 180 70 Q174 76 168 70 Z" />
              <path className="eye eye-b" d="M188 68 Q194 62 200 68 Q194 74 188 68 Z" />
              <path className="pupil" d="M173 66 L175 74" />
              <path className="pupil" d="M193 64 L195 72" />
              <circle className="glint" cx="176" cy="67" r="1.1" />
              <circle className="glint" cx="196" cy="65" r="1.1" />
            </g>
            <path className="nose" d="M196 88 L200 92 L192 92 Z" />
            <path className="mouth" d="M196 93 Q192 98 186 95 M196 93 Q200 98 206 95" />
            <g className="whiskers">
              <line x1="188" y1="94" x2="154" y2="88" />
              <line x1="188" y1="98" x2="150" y2="100" />
              <line x1="204" y1="94" x2="228" y2="88" />
              <line x1="204" y1="98" x2="230" y2="102" />
            </g>
          </g>
          <g className="purr">
            <path d="M214 58 q10 -8 6 -18" />
            <path d="M222 64 q12 -8 8 -18" />
          </g>
        </svg>
        <span className="heart" />
      </div>
    </div>,
    document.body,
  );
}
