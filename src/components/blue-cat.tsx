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
        <svg className="ccat-svg" viewBox="0 0 280 176">
          <defs>
            <linearGradient id="ccatBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3d7594" />
              <stop offset="46%" stopColor="#1a4560" />
              <stop offset="100%" stopColor="#0d2838" />
            </linearGradient>
            <linearGradient id="ccatHead" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4d86a6" />
              <stop offset="55%" stopColor="#1e4e6c" />
              <stop offset="100%" stopColor="#12364c" />
            </linearGradient>
            <radialGradient id="ccatEye" cx="40%" cy="36%" r="68%">
              <stop offset="0%" stopColor="#e7f6ff" />
              <stop offset="62%" stopColor="#8ec4dc" />
              <stop offset="100%" stopColor="#3d7e9c" />
            </radialGradient>
          </defs>
          <ellipse className="shade" cx="148" cy="168" rx="62" ry="5" />
          <g className="tail">
            <path fill="#16384e" d="M108 118 C70 124 40 108 32 84 C26 66 40 58 50 70 C58 80 46 96 78 108 C90 114 100 118 108 118 Z" />
            <g className="tail-mid">
              <path fill="#1c4a64" d="M44 78 C28 64 22 46 34 34 C42 26 52 32 50 44 C48 58 58 68 72 76 C58 82 48 82 44 78 Z" />
              <g className="tail-tip">
                <ellipse cx="36" cy="36" rx="7" ry="5" fill="#2a6484" />
                <ellipse cx="33" cy="34" rx="2.4" ry="1.6" fill="#6aa8c4" opacity="0.55" />
              </g>
            </g>
          </g>
          <g className="leg back-a">
            <path fill="#123246" d="M118 124 C108 138 100 150 104 160 C108 168 124 168 128 158 C132 148 130 136 126 124 Z" />
            <ellipse cx="116" cy="162" rx="8" ry="3.2" fill="#0c2432" />
          </g>
          <g className="leg back-b">
            <path fill="#1a4560" d="M136 126 C126 142 120 154 128 162 C134 170 150 168 152 158 C154 146 150 134 146 124 Z" />
            <ellipse cx="140" cy="164" rx="9" ry="3.2" fill="#0c2432" />
            <ellipse cx="136" cy="163" rx="1.5" ry="1" fill="#8a5d6c" />
            <ellipse cx="140" cy="164" rx="1.5" ry="1" fill="#8a5d6c" />
            <ellipse cx="144" cy="163" rx="1.5" ry="1" fill="#8a5d6c" />
          </g>
          <g className="body">
            <g className="torso">
              <path fill="url(#ccatBody)" d="M108 132 C100 112 112 96 146 92 C184 86 214 96 226 114 C236 128 228 150 190 156 C150 162 114 152 108 132 Z" />
              <path fill="#245872" d="M150 108 C176 102 210 112 214 128 C198 136 160 134 146 122 C142 116 144 110 150 108 Z" opacity="0.55" />
              <ellipse cx="176" cy="140" rx="28" ry="14" fill="#2c6078" />
              <path className="fur" d="M156 112 c4 10 2 16 -2 22" />
              <path className="fur" d="M174 108 c3 10 1 18 -3 24" />
              <path className="rim" d="M124 112 C156 94 200 92 224 108" />
              <g className="fluff">
                <ellipse cx="206" cy="124" rx="7" ry="5" fill="#3d7590" />
                <ellipse cx="214" cy="130" rx="5" ry="4" fill="#4d86a2" />
              </g>
            </g>
          </g>
          <g className="leg front-a">
            <path fill="#123246" d="M196 124 C192 140 190 152 194 160 C198 168 212 168 214 158 C216 148 214 136 210 124 Z" />
            <ellipse cx="204" cy="162" rx="7" ry="3" fill="#0c2432" />
          </g>
          <g className="leg front-b">
            <path fill="#1e5270" d="M208 118 C206 134 204 148 210 158 C216 166 228 164 226 154 C224 144 220 132 216 118 Z" />
            <ellipse cx="224" cy="164" rx="9" ry="3.3" fill="#0c2432" />
            <ellipse cx="219" cy="163" rx="1.6" ry="1.1" fill="#a87888" />
            <ellipse cx="224" cy="164.2" rx="1.6" ry="1.1" fill="#c498a4" />
            <ellipse cx="229" cy="163" rx="1.6" ry="1.1" fill="#a87888" />
          </g>
          <g className="head">
            <g className="ear ear-a">
              <path fill="#16384e" d="M196 70 L204 36 C208 48 214 62 220 72 Z" />
              <path fill="#4a3844" d="M202 66 L206 46 C208 54 212 62 214 66 Z" />
              <path className="crease" d="M204 64 C206 52 210 46 212 42" />
              <g className="tuft">
                <path fill="#6aa4be" d="M202 40 l1.4 -5 l1.6 4.4 z" />
              </g>
            </g>
            <path className="face" fill="url(#ccatHead)" d="M188 92 C184 70 200 52 226 50 C250 48 268 64 266 84 C264 102 248 114 224 114 C202 114 190 104 188 92 Z" />
            <ellipse cx="214" cy="62" rx="12" ry="5" fill="#6aafc8" opacity="0.28" />
            <g className="cheek cheek-a">
              <ellipse cx="198" cy="96" rx="8" ry="5" fill="#24566e" />
            </g>
            <g className="cheek cheek-b">
              <ellipse cx="248" cy="92" rx="8" ry="5" fill="#1e4c64" />
            </g>
            <g className="ear ear-b">
              <path fill="#1e5270" d="M224 64 L236 28 C242 42 250 58 254 70 Z" />
              <path fill="#5a4050" d="M230 60 L236 38 C240 48 244 56 246 60 Z" />
              <path className="crease" d="M232 58 C236 46 238 40 242 36" />
              <g className="tuft">
                <path fill="#7eb6cc" d="M234 32 l1.6 -5 l1.6 4.6 z" />
              </g>
            </g>
            <path fill="#2f6a84" d="M214 90 C226 86 246 92 244 102 C236 110 216 108 212 100 C208 94 208 92 214 90 Z" />
            <ellipse cx="222" cy="96" rx="2.2" ry="1.5" fill="#4d86a0" />
            <ellipse cx="234" cy="98" rx="2.2" ry="1.5" fill="#4d86a0" />
            <g className="eyes">
              <path className="lid" d="M204 74 c5 -5 12 -6 16 -1" />
              <path className="lid" d="M230 70 c6 -6 14 -6 18 -1" />
              <path className="eye eye-a" fill="url(#ccatEye)" d="M206 80 c2 -8 14 -9 16 -1 c-1 7 -14 8 -16 1 z" />
              <path className="eye eye-b" fill="url(#ccatEye)" d="M232 76 c2 -9 16 -10 18 -1 c-1 8 -16 9 -18 1 z" />
              <g className="pupils">
                <ellipse className="pupil" cx="214" cy="79" rx="1.5" ry="4.2" />
                <ellipse className="pupil" cx="241" cy="75" rx="1.6" ry="4.6" />
                <circle className="glint" cx="212" cy="76" r="1.2" />
                <circle className="glint" cx="239" cy="72" r="1.3" />
              </g>
            </g>
            <g className="brow">
              <path d="M204 70 c5 -3 10 -3 14 0" />
              <path d="M230 66 c6 -3 12 -3 16 0" />
            </g>
            <path className="nose" fill="#b07d8c" d="M236 96 L240 101 L232 101 Z" />
            <circle cx="234" cy="100" r="0.55" fill="#6d4454" />
            <circle cx="238" cy="100" r="0.55" fill="#6d4454" />
            <path className="mouth" d="M236 102 L236 106 M236 106 Q230 110 224 106 M236 106 Q242 110 248 106" />
            <ellipse className="tongue" cx="236" cy="110" rx="2.6" ry="1.8" fill="#c47890" opacity="0" />
            <g className="whiskers whisk-a">
              <line x1="214" y1="100" x2="176" y2="94" />
              <line x1="214" y1="104" x2="172" y2="106" />
              <line x1="216" y1="108" x2="178" y2="116" />
            </g>
            <g className="whiskers whisk-b">
              <line x1="246" y1="98" x2="276" y2="92" />
              <line x1="248" y1="102" x2="278" y2="104" />
              <line x1="246" y1="106" x2="274" y2="114" />
            </g>
          </g>
          <g className="purr">
            <path d="M262 58 q8 -8 4 -16" />
            <path d="M270 66 q10 -8 5 -16" />
          </g>
        </svg>
        <span className="heart" />
      </div>
    </div>,
    document.body,
  );
}
