import { useEffect, useState } from "react";

type Shot = { url: string; artist: string; profile: string };

const FEEDS = ["hoodie", "sweater", "catgirl", "tea", "rain", "window", "sleeping"] as const;
const BLOCK = "swimsuit,bikini,underwear,lingerie,nude,thighs";

function endpoint(feed: string, session: string) {
  const extra = feed === "catgirl" ? "&additionalTags=cute" : "";
  return `https://api.nekosia.cat/api/v1/images/${feed}?count=1&rating=safe&hideAI=true&blacklistedTags=${BLOCK}${extra}&session=${encodeURIComponent(session)}`;
}

async function loadOne(feed: string, session: string): Promise<Shot | null> {
  const response = await fetch(endpoint(feed, session));
  if (!response.ok) return null;
  const data = await response.json();
  const item = Array.isArray(data.images) ? data.images[0] : data.image ? data : null;
  if (!item?.image || item.rating !== "safe") return null;
  const url = item.image.compressed?.url || item.image.original?.url;
  if (typeof url !== "string") return null;
  const artist = item.attribution?.artist?.username;
  const profile = item.attribution?.artist?.profile;
  return {
    url,
    artist: typeof artist === "string" && artist ? artist : "Nekosia",
    profile: typeof profile === "string" && profile.startsWith("https://") ? profile : "https://nekosia.cat/",
  };
}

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

export function BlueCozy() {
  const blue = useBlue();
  const [shots, setShots] = useState<Shot[]>([]);

  useEffect(() => {
    if (!blue) return;
    const session = Math.random().toString(36).slice(2, 10);
    let stop = false;
    let step = 0;

    void Promise.all(["hoodie", "sweater", "catgirl"].map((feed) => loadOne(feed, session).catch(() => null))).then((list) => {
      if (stop) return;
      setShots(list.filter((shot): shot is Shot => shot !== null));
    });

    const timer = window.setInterval(() => {
      const feed = FEEDS[step % FEEDS.length] ?? "hoodie";
      const slot = step % 3;
      step += 1;
      void loadOne(feed, session)
        .then((shot) => {
          if (!shot || stop) return;
          setShots((current) => {
            if (current.length === 0) return [shot];
            const next = current.slice();
            next[slot] = shot;
            return next;
          });
        })
        .catch(() => undefined);
    }, 48000);

    return () => {
      stop = true;
      window.clearInterval(timer);
    };
  }, [blue]);

  if (!blue || shots.length === 0) return null;

  return (
    <div className="cozy">
      {shots.map((shot, index) => (
        <figure key={`${index}-${shot.url}`}>
          <img src={shot.url} alt="" width={640} height={800} loading="lazy" decoding="async" />
          <figcaption>
            <a href={shot.profile} target="_blank" rel="noreferrer">
              {shot.artist}
            </a>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
