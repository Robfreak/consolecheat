import { useEffect, useState } from "react";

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
  if (!blue) return null;
  return (
    <div className="cozy" aria-hidden="true">
      <img className="cozy-sit" src="/cozy-sit.png" alt="" draggable={false} />
      <img className="cozy-stand" src="/cozy-stand.png" alt="" draggable={false} />
    </div>
  );
}
