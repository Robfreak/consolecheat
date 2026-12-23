import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const TRICKS = ["is-lick", "is-stretch", "is-bat", "is-tilt", "is-pounce", "is-yawn", "is-roll", "is-look"];

function isTrick(name: string) {
  return TRICKS.includes(name);
}

export function BlueCat({ active }: { active: boolean }) {
  const node = useRef<HTMLDivElement>(null);
  const sprite = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  const api = useRef({ arm: () => {}, away: () => {} });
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
        Math.hypot(mouse.x - (pos.x + 78), mouse.y - (pos.y + 52)) < 62;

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
    };
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;
    if (active) api.current.arm();
    else api.current.away();
  }, [active, mounted]);

  if (!mounted) return null;

  return createPortal(
    <div ref={node} className={"ccat " + cls} aria-hidden="true">
      <div ref={sprite} className="ccat-sprite">
        <svg className="ccat-svg" viewBox="0 0 170 132">
          <ellipse className="shade" cx="86" cy="124" rx="34" ry="5" />
          <g className="tail">
            <path d="M46 92 C16 94 8 62 30 46" />
          </g>
          <g className="leg back-a"><rect x="62" y="96" width="11" height="24" rx="5.5" /></g>
          <g className="leg back-b"><rect x="76" y="96" width="11" height="24" rx="5.5" /></g>
          <g className="body">
            <ellipse cx="92" cy="88" rx="38" ry="24" />
            <ellipse className="belly" cx="98" cy="94" rx="20" ry="13" />
            <path className="stripe" d="M74 74 q10 12 0 24" />
            <path className="stripe" d="M88 70 q10 14 0 28" />
          </g>
          <g className="leg front-a"><rect x="102" y="98" width="11" height="22" rx="5.5" /></g>
          <g className="leg front-b"><rect x="116" y="98" width="11" height="22" rx="5.5" /></g>
          <g className="head">
            <g className="ear ear-a">
              <polygon points="98,46 112,12 126,46" />
              <polygon className="inner" points="105,44 112,22 121,44" />
            </g>
            <g className="ear ear-b">
              <polygon points="126,44 142,14 156,48" />
              <polygon className="inner" points="132,42 142,22 150,44" />
            </g>
            <circle className="face" cx="126" cy="62" r="28" />
            <g className="eyes">
              <ellipse cx="116" cy="62" rx="5" ry="6.4" />
              <ellipse cx="136" cy="62" rx="5" ry="6.4" />
              <circle className="glint" cx="117.6" cy="60" r="1.5" />
              <circle className="glint" cx="137.6" cy="60" r="1.5" />
            </g>
            <ellipse className="nose" cx="126" cy="70" rx="2.3" ry="1.7" />
            <path className="mouth" d="M122 73 q4 4 8 0" />
            <g className="whiskers">
              <line x1="108" y1="70" x2="84" y2="66" />
              <line x1="108" y1="74" x2="82" y2="78" />
              <line x1="144" y1="70" x2="168" y2="66" />
              <line x1="144" y1="74" x2="170" y2="78" />
            </g>
            <ellipse className="blush" cx="110" cy="72" rx="5" ry="2.6" />
            <ellipse className="blush" cx="142" cy="72" rx="5" ry="2.6" />
          </g>
          <g className="purr">
            <path d="M154 36 q8 -8 4 -16" />
            <path d="M162 42 q10 -8 6 -18" />
          </g>
        </svg>
        <span className="heart" />
      </div>
    </div>,
    document.body,
  );
}
