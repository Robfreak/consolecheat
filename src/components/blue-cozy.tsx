import { useEffect, useState } from "react";

const BLOCK = "swimsuit,bikini,underwear,lingerie,nude,thighs,gun,rifle,weapon,blood";

type Item = {
  image?: { compressed?: { url?: string }; original?: { url?: string } };
  rating?: string;
  colors?: { main?: string; palette?: string[] };
};

function useBlue() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setOn(root.dataset.theme === "blue");
    read();
    const watch = new MutationObserver(read);
    watch.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => watch.disconnect();
  }, []);
  return on;
}

function cutout(url: string) {
  return new Promise<{ url: string; score: number } | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const scale = Math.min(1, 480 / img.height, 360 / img.width);
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return resolve(null);
      ctx.drawImage(img, 0, 0, w, h);
      const frame = ctx.getImageData(0, 0, w, h);
      const d = frame.data;
      const corners = [0, (w - 1) * 4, (h - 1) * w * 4, ((h - 1) * w + (w - 1)) * 4];
      let br = 0;
      let bg = 0;
      let bb = 0;
      for (const i of corners) {
        br += d[i] ?? 0;
        bg += d[i + 1] ?? 0;
        bb += d[i + 2] ?? 0;
      }
      br /= 4;
      bg /= 4;
      bb /= 4;
      if (br + bg + bb < 700) return resolve(null);

      const thr = 42;
      const seen = new Uint8Array(w * h);
      const qx = new Int32Array(w * h);
      const qy = new Int32Array(w * h);
      let qs = 0;
      let qe = 0;
      const push = (x: number, y: number) => {
        if (x < 0 || y < 0 || x >= w || y >= h) return;
        const p = y * w + x;
        if (seen[p]) return;
        seen[p] = 1;
        qx[qe] = x;
        qy[qe] = y;
        qe += 1;
      };
      for (let x = 0; x < w; x += 1) {
        push(x, 0);
        push(x, h - 1);
      }
      for (let y = 0; y < h; y += 1) {
        push(0, y);
        push(w - 1, y);
      }
      while (qs < qe) {
        const x = qx[qs] ?? 0;
        const y = qy[qs] ?? 0;
        qs += 1;
        const i = (y * w + x) * 4;
        const dist = Math.abs((d[i] ?? 0) - br) + Math.abs((d[i + 1] ?? 0) - bg) + Math.abs((d[i + 2] ?? 0) - bb);
        if (dist > thr) continue;
        d[i + 3] = 0;
        push(x + 1, y);
        push(x - 1, y);
        push(x, y + 1);
        push(x, y - 1);
      }
      for (let y = 1; y < h - 1; y += 1) {
        for (let x = 1; x < w - 1; x += 1) {
          const i = (y * w + x) * 4;
          if ((d[i + 3] ?? 0) === 0) continue;
          const dist = Math.abs((d[i] ?? 0) - br) + Math.abs((d[i + 1] ?? 0) - bg) + Math.abs((d[i + 2] ?? 0) - bb);
          if (dist > 92) continue;
          const left = d[(y * w + x - 1) * 4 + 3] === 0;
          const right = d[(y * w + x + 1) * 4 + 3] === 0;
          const up = d[((y - 1) * w + x) * 4 + 3] === 0;
          const down = d[((y + 1) * w + x) * 4 + 3] === 0;
          if (left || right || up || down) d[i + 3] = Math.max(0, Math.min(255, Math.round((255 * (dist - thr)) / 50)));
        }
      }

      let minX = w;
      let minY = h;
      let maxX = 0;
      let maxY = 0;
      let opaque = 0;
      for (let y = 0; y < h; y += 1) {
        for (let x = 0; x < w; x += 1) {
          if ((d[(y * w + x) * 4 + 3] ?? 0) > 20) {
            opaque += 1;
            if (x < minX) minX = x;
            if (y < minY) minY = y;
            if (x > maxX) maxX = x;
            if (y > maxY) maxY = y;
          }
        }
      }
      const ratio = opaque / (w * h);
      if (ratio < 0.08 || ratio > 0.82 || maxX <= minX || maxY <= minY) return resolve(null);
      const score = coolShare(d);
      if (score < 0.22) return resolve(null);
      ctx.putImageData(frame, 0, 0);
      const out = document.createElement("canvas");
      const tw = maxX - minX + 1;
      const th = maxY - minY + 1;
      out.width = tw;
      out.height = th;
      out.getContext("2d")?.drawImage(canvas, minX, minY, tw, th, 0, 0, tw, th);
      resolve({ url: out.toDataURL("image/png"), score });
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

async function loadCutouts() {
  const session = Math.random().toString(36).slice(2, 10);
  const [nekosia, extra] = await Promise.all([nekosiaUrls(session), nekosBestUrls()]);
  const ranked = [...nekosia, ...extra];
  const ready: { url: string; score: number }[] = [];
  for (const url of ranked) {
    if (ready.length >= 4) break;
    const png = await cutout(url);
    if (png) ready.push(png);
  }
  return ready
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((shot) => shot.url);
}

async function nekosiaUrls(session: string) {
  const feeds = ["white-background", "simple-background"];
  const batches = await Promise.all(
    feeds.map(async (feed) => {
      const response = await fetch(
        `https://api.nekosia.cat/api/v1/images/${feed}?count=8&rating=safe&hideAI=true&blacklistedTags=${BLOCK}&session=${session}`,
      );
      if (!response.ok) return [] as Item[];
      const data = await response.json();
      return (Array.isArray(data.images) ? data.images : data.image ? [data] : []) as Item[];
    }),
  );
  return batches
    .flat()
    .filter((item) => !item.rating || item.rating === "safe")
    .map((item) => ({ item, score: blueScore(item) }))
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((row) => row.item.image?.compressed?.url || row.item.image?.original?.url)
    .filter((url): url is string => Boolean(url));
}

async function nekosBestUrls() {
  const lists = await Promise.all(
    ["neko", "kitsune"].map(async (category) => {
      const response = await fetch(`https://nekos.best/api/v2/${category}?amount=3`);
      if (!response.ok) return [] as string[];
      const data = await response.json();
      const results = Array.isArray(data.results) ? data.results : [];
      return results.map((row: { url?: string }) => row.url).filter((url: unknown): url is string => typeof url === "string");
    }),
  );
  return lists.flat().slice(0, 4);
}

function coolShare(d: Uint8ClampedArray) {
  let cool = 0;
  let warm = 0;
  let counted = 0;
  for (let i = 0; i < d.length; i += 16) {
    if ((d[i + 3] ?? 0) < 48) continue;
    const r = d[i] ?? 0;
    const g = d[i + 1] ?? 0;
    const b = d[i + 2] ?? 0;
    if (r > 168 && g > 120 && b > 96 && r >= g - 8 && r - b < 96) continue;
    counted += 1;
    if (b >= r + 12 && b >= g - 8 && b > 72) cool += 1;
    else if (r > b + 20 && r > 120) warm += 1;
  }
  if (counted < 24 || warm > cool) return -1;
  return cool / counted;
}

function blueScore(item: Item) {
  const main = item.colors?.main;
  const palette = [main, ...(item.colors?.palette ?? [])].filter((hex): hex is string => Boolean(hex)).slice(0, 9);
  if (!main || palette.length === 0) return -1;
  const kinds = palette.map(tone);
  const cool = kinds.filter((kind) => kind === "cool").length;
  const warm = kinds.filter((kind) => kind === "warm").length;
  if (tone(main) === "warm" || warm > cool) return -1;
  if (tone(main) !== "cool" && cool < 4) return -1;
  return cool * 3 + (tone(main) === "cool" ? 6 : 0) - warm;
}

function tone(hex: string) {
  const h = hex.replace("#", "");
  if (h.length !== 6) return "other";
  const r = Number.parseInt(h.slice(0, 2), 16);
  const g = Number.parseInt(h.slice(2, 4), 16);
  const b = Number.parseInt(h.slice(4, 6), 16);
  if (b >= r + 18 && b >= g - 6 && b > 80) return "cool";
  if (r > b + 28 && r >= g - 10 && r > 120) return "warm";
  return "other";
}

export function BlueCozy() {
  const blue = useBlue();
  const [shots, setShots] = useState<string[]>([]);

  useEffect(() => {
    if (!blue) return;
    let stop = false;
    void loadCutouts()
      .then((list) => {
        if (!stop) setShots(list);
      })
      .catch(() => undefined);
    return () => {
      stop = true;
    };
  }, [blue]);

  if (!blue || shots.length === 0) return null;

  return (
    <div className="cozy" aria-hidden="true">
      {shots.map((url) => (
        <img key={url.slice(-24)} src={url} alt="" draggable={false} />
      ))}
    </div>
  );
}
