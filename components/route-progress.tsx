"use client";

import { useEffect, useState } from "react";

export function RouteProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(range > 0 ? Math.min(window.scrollY / range, 1) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="route-progress" aria-hidden="true">
      <span className="route-progress__track" />
      <span className="route-progress__fill" style={{ transform: `scaleY(${progress})` }} />
      <span className="route-progress__marker" style={{ top: `${progress * 100}%` }} />
      <span className="route-progress__checkpoint route-progress__checkpoint--one" />
      <span className="route-progress__checkpoint route-progress__checkpoint--two" />
      <span className="route-progress__checkpoint route-progress__checkpoint--three" />
    </div>
  );
}
