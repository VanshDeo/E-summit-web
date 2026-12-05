"use client";

import { useEffect, useRef, useState } from "react";

type PreloaderProps = { onComplete: () => void };

const ROUTE = "M-70 758 C120 758 160 690 288 690 S450 770 575 690 S720 560 824 574 S970 633 1018 506 S1088 348 1180 350";

export function Preloader({ onComplete }: PreloaderProps) {
  const routeRef = useRef<SVGPathElement>(null);
  const carRef = useRef<SVGGElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(true);
  const [impact, setImpact] = useState(false);

  useEffect(() => {
    const route = routeRef.current;
    const car = carRef.current;
    if (!route || !car) return;

    document.body.classList.add("is-loading");
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches) {
      document.body.classList.remove("is-loading");
      setVisible(false);
      onComplete();
      return;
    }

    const length = route.getTotalLength();
    route.style.strokeDasharray = `${length}`;
    route.style.strokeDashoffset = `${length}`;

    const traceDuration = 720;
    const travelDelay = 770;
    const travelDuration = 1130;
    const startedAt = performance.now();
    let frameId = 0;
    let finishTimer = 0;
    let impactTriggered = false;
    const ease = (value: number) => 1 - Math.pow(1 - value, 3);

    const finish = () => {
      onComplete();
      setVisible(false);
    };

    const tick = (now: number) => {
      const elapsed = now - startedAt;
      const traceProgress = Math.min(elapsed / traceDuration, 1);
      route.style.strokeDashoffset = `${length * (1 - ease(traceProgress))}`;

      const travelProgress = Math.max(0, Math.min((elapsed - travelDelay) / travelDuration, 1));
      if (travelProgress > 0) {
        const pointAt = length * ease(travelProgress);
        const point = route.getPointAtLength(pointAt);
        const next = route.getPointAtLength(Math.min(pointAt + 2, length));
        const angle = Math.atan2(next.y - point.y, next.x - point.x) * 180 / Math.PI;
        car.style.opacity = "1";
        car.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${angle})`);

        const loadProgress = Math.min(0.25 + travelProgress * 0.75, 1);
        if (progressRef.current) progressRef.current.style.width = `${loadProgress * 100}%`;
        if (percentRef.current) percentRef.current.textContent = `${Math.round(loadProgress * 100).toString().padStart(2, "0")}%`;
      }

      if (travelProgress >= 1 && !impactTriggered) {
        impactTriggered = true;
        setImpact(true);
        if (labelRef.current) labelRef.current.textContent = "Welcome to the summit";
        finishTimer = window.setTimeout(finish, 700);
        return;
      }
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(finishTimer);
      document.body.classList.remove("is-loading");
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div className={`preloader ${impact ? "preloader--hit" : ""}`} role="status" aria-label="KGC eSummit is loading">
      <div className="preloader__grid" aria-hidden="true" />
      <div className="preloader__topline">
        <span className="preloader__brand">KGC eSummit</span>
        <span>Petronas Green / Apex of Audacity</span>
      </div>
      <div className="preloader__title" aria-hidden="true">
        <p>A line toward the summit</p>
        <h1><span>Apex of</span><span>Audacity</span></h1>
      </div>
      <svg className="preloader__route" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <path className="route-base" d={ROUTE} />
        <path ref={routeRef} className="route-active" d={ROUTE} />
        <g transform="translate(1180 350)">
          <circle className="checkpoint-ring" r="19" />
          <circle className="checkpoint-center" r="3" />
          <path className="checkpoint-cross" d="M-28 0H-23M23 0H28M0-28V-23M0 23V28" />
        </g>
        <g className={`impact-spark ${impact ? "impact-spark--active" : ""}`} aria-hidden="true" transform="translate(1180 350)">
          <circle className="spark-core" r="4" />
          <path className="spark-rays" d="M0-14V-30M10-10L21-21M14 0H30M10 10L21 21M0 14V30M-10 10L-21 21M-14 0H-30M-10-10L-21-21" />
        </g>
        <g ref={carRef} className="race-car" transform="translate(-70 758)">
          <g transform="scale(1.02)">
            <path className="car-body" d="M-37 2 L-28 -1 L-20 -8 L-8 -8 L-2 -15 L12 -15 L21 -8 L31 -7 L39 -2 L38 3 L24 4 L19 10 L12 10 L8 4 L-17 4 L-22 10 L-29 10 L-32 4 L-39 4 Z" />
            <path className="car-dark" d="M-10 -9 L-3 -14 L9 -14 L15 -9 Z" />
            <path className="car-highlight" d="M-30 0 L-19 -5 L-10 -5 L-12 -2 Z" />
            <path className="car-body" d="M-43 -1 H-28 V2 H-43 Z M27 -1 H44 V2 H27 Z M-12 2 H16 V4 H-12 Z" />
            <circle className="car-wheel" cx="-26" cy="7" r="5.7" />
            <circle className="car-wheel" cx="16" cy="7" r="5.7" />
          </g>
        </g>
      </svg>
      <div className="preloader__bottomline">
        <span ref={labelRef}>Tracing the route</span>
        <div className="progress-track" aria-hidden="true"><span ref={progressRef} className="progress-value" /></div>
        <span ref={percentRef}>00%</span>
      </div>
    </div>
  );
}
