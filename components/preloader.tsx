"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { PreloaderCar } from "./preloader-car";
import { PRELOADER } from "./preloader.config";

gsap.registerPlugin(useGSAP);

type PreloaderProps = { onComplete: () => void; onHandoff: () => void };

export function Preloader({ onComplete, onHandoff }: PreloaderProps) {
  const root = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const finishRef = useRef<() => void>(() => {});
  const [visible, setVisible] = useState(true);

  useGSAP(() => {
    const node = root.current;
    if (!node) return;
    const preview =
      process.env.NODE_ENV === "development" &&
      new URLSearchParams(location.search).get(PRELOADER.previewParam) === "1";
    let finished = false;
    let ready = false;
    let handoffStarted = false;
    let waitTimer = 0;
    let active = true;

    const finish = () => {
      if (finished || !active) return;
      finished = true;
      window.clearTimeout(waitTimer);
      document.body.classList.remove("is-loading");
      onComplete();
      setVisible(false);
    };
    finishRef.current = finish;

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      queueMicrotask(finish);
      return () => {
        active = false;
      };
    }

    document.body.classList.add("is-loading");
    const underlying = Array.from(
      document.querySelectorAll<HTMLElement>(".site-shell > :not(.cinematic-preloader)")
    );
    underlying.forEach((element) => {
      element.inert = true;
    });
    const restoreInteraction = () =>
      underlying.forEach((element) => {
        element.inert = false;
      });

    const hero = document.querySelector<HTMLElement>("#home");
    const mark = node.querySelector<HTMLElement>(".cinematic-preloader__car-wrap");
    const svg = node.querySelector<SVGSVGElement>(".cinematic-car");
    const title = node.querySelector<HTMLElement>(".cinematic-preloader__wordmark");
    const subtitle = node.querySelector<HTMLElement>(".cinematic-preloader__sub");
    const veil = node.querySelector<HTMLElement>(".cinematic-preloader__veil");
    const stageGlow = node.querySelector<HTMLElement>(".cinematic-preloader__stage-glow");
    const horizon = node.querySelector<HTMLElement>(".cinematic-preloader__horizon");
    const trails = node.querySelectorAll<HTMLElement>(".cinematic-preloader__trail");
    const route = node.querySelector<SVGPathElement>(".cinematic-preloader__apex-path");

    if (!mark || !svg || !title || !veil || !route || !hero) {
      queueMicrotask(finish);
      return () => {
        active = false;
        restoreInteraction();
        document.body.classList.remove("is-loading");
      };
    }

    const master = gsap.timeline({ onComplete: finish });
    timeline.current = master;

    const drawGroup = (name: string, at: number, duration: number, stagger = 0.028) => {
      const paths = svg.querySelectorAll<SVGGeometryElement>(
        `.${name} path, .${name} ellipse, .${name} circle, .${name} line`
      );
      paths.forEach((path, index) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        master.to(
          path,
          {
            strokeDashoffset: 0,
            duration: duration * (0.68 + Math.min(length / 640, 0.48)),
            ease: "power2.out",
          },
          at + index * stagger
        );
      });
    };

    const bodyFill = svg.querySelector<SVGGElement>(".body-fill");
    const constructionLines = svg.querySelector<SVGGElement>(".construction-lines");
    const rainLight = svg.querySelector<SVGGElement>(".rain-light");
    const wheelSpins = svg.querySelectorAll<SVGGElement>(".wheel-spin");
    const airflowPaths = svg.querySelectorAll<SVGPathElement>(".airflow-lines path");

    if (stageGlow) gsap.set(stageGlow, { opacity: 0, scale: 0.92 });
    if (horizon) gsap.set(horizon, { scaleX: 0, opacity: 0, transformOrigin: "center center" });
    if (bodyFill) gsap.set(bodyFill, { opacity: 0 });
    if (rainLight) gsap.set(rainLight, { opacity: 0.25 });
    if (wheelSpins.length) gsap.set(wheelSpins, { transformOrigin: "center center" });

    airflowPaths.forEach((flowPath) => {
      const length = flowPath.getTotalLength();
      gsap.set(flowPath, {
        strokeDasharray: `${length * 0.34} ${length}`,
        strokeDashoffset: length * 0.34,
        opacity: 0,
      });
    });

    gsap.set(title, { clipPath: "inset(0 100% 0 0)", scale: 1.035, x: -16 });
    if (subtitle) gsap.set(subtitle, { opacity: 0, y: 8 });
    gsap.set(trails, { scaleX: 0, opacity: 0, transformOrigin: "right center" });
    gsap.set(route, {
      strokeDasharray: route.getTotalLength(),
      strokeDashoffset: route.getTotalLength(),
    });

    master
      .addLabel("initialize", 0)
      .addLabel("assemble", 0.52)
      .addLabel("ignition", 1.78)
      .addLabel("accelerate", 2.02)
      .addLabel("titleReveal", 2.2)
      .addLabel("heroHandoff", PRELOADER.handoff)
      .addLabel("complete", PRELOADER.revealEnd);

    if (stageGlow) {
      master.to(stageGlow, { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" }, 0);
    }
    if (horizon) {
      master.to(horizon, { scaleX: 1, opacity: 1, duration: 0.7, ease: "power3.out" }, 0.05);
    }

    drawGroup("construction-lines", 0, 0.46, 0.025);
    drawGroup("wheels", 0.14, 0.68, 0.02);
    drawGroup("rear-wing", 0.24, 0.62, 0.03);
    drawGroup("chassis", 0.4, 0.82, 0.035);
    drawGroup("nose", 0.56, 0.72, 0.035);
    drawGroup("sidepods", 0.74, 0.7, 0.035);
    drawGroup("front-wing", 0.88, 0.6, 0.03);
    drawGroup("suspension", 1.0, 0.42, 0.025);
    drawGroup("cockpit", 1.06, 0.48, 0.03);
    drawGroup("halo", 1.2, 0.48, 0.03);
    drawGroup("aerodynamic-details", 1.28, 0.42, 0.025);
    drawGroup("highlights", 1.4, 0.36, 0.025);

    if (bodyFill) {
      master.to(bodyFill, { opacity: 1, duration: 0.55, ease: "power2.out" }, 1.28);
    }

    airflowPaths.forEach((flowPath, index) => {
      const length = flowPath.getTotalLength();
      const start = 1.38 + index * 0.07;
      master
        .to(flowPath, { opacity: 0.9, duration: 0.14, ease: "power1.out" }, start)
        .to(flowPath, { strokeDashoffset: -length, duration: 0.52, ease: "power2.inOut" }, start)
        .to(flowPath, { opacity: 0, duration: 0.16, ease: "power1.in" }, start + 0.38);
    });

    if (constructionLines) {
      master.to(constructionLines, { opacity: 0.16, duration: 0.45, ease: "power2.out" }, 1.46);
    }

    if (rainLight) {
      master
        .to(rainLight, { opacity: 1, duration: 0.14, ease: "power2.out" }, "ignition")
        .to(rainLight, { opacity: 0.65, duration: 0.1, ease: "power1.inOut" }, "ignition+=0.14");
    }

    master
      .to(
        mark,
        {
          x: -16,
          y: 2,
          rotation: -0.45,
          scaleX: 0.992,
          scaleY: 0.988,
          transformOrigin: "26% 85%",
          duration: 0.18,
          ease: "power2.inOut",
        },
        "ignition"
      )
      .to(
        wheelSpins,
        { rotation: 110, duration: 0.24, ease: "power2.in" },
        "ignition"
      )
      .to(
        mark,
        {
          x: () => window.innerWidth * 1.42,
          y: 0,
          rotation: 0.25,
          scaleX: 1,
          scaleY: 1,
          duration: 0.65,
          ease: "expo.in",
        },
        "accelerate"
      )
      .to(
        wheelSpins,
        { rotation: "+=960", duration: 0.65, ease: "expo.in" },
        "accelerate"
      );

    if (horizon) {
      master.to(horizon, { opacity: 0.12, duration: 0.42, ease: "power2.out" }, 2.18);
    }
    if (stageGlow) {
      master.to(stageGlow, { opacity: 0.35, duration: 0.5, ease: "power2.out" }, 2.2);
    }

    master
      .to(
        trails,
        { scaleX: 1, opacity: 1, duration: 0.42, stagger: 0.045, ease: "power4.in" },
        2.1
      )
      .to(
        title,
        { clipPath: "inset(0 0% 0 0)", scale: 1, x: 0, duration: 0.58, ease: "power3.out" },
        "titleReveal"
      );

    if (subtitle) {
      master.to(subtitle, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, 2.46);
    }

    master
      .to(trails, { opacity: 0.2, duration: 0.36 }, 2.62)
      .to(route, { strokeDashoffset: 0, duration: 0.72, ease: "power2.inOut" }, 2.72)
      .call(
        () => {
          if (!handoffStarted) {
            handoffStarted = true;
            onHandoff();
          }
        },
        undefined,
        "heroHandoff"
      )
      .to(veil, { clipPath: "inset(0 0 0 100%)", duration: 0.88, ease: "power3.inOut" }, 3.02)
      .call(
        () => {
          if (!ready && performance.now() - startedAt < PRELOADER.maxWaitMs) master.pause();
        },
        undefined,
        3.01
      )
      .to({ end: 0 }, { end: 1, duration: 0.01 }, PRELOADER.revealEnd - 0.01);

    const startedAt = performance.now();
    waitTimer = window.setTimeout(() => {
      ready = true;
      master.play();
    }, PRELOADER.maxWaitMs);
    Promise.all([document.fonts.ready, Promise.resolve(hero.querySelector(".hero-art"))]).then(() => {
      if (!active) return;
      ready = true;
      if (master.paused()) master.play();
    });

    if (process.env.NODE_ENV === "development" && preview) {
      // In the console: window.__preloaderTimeline.pause() / .time(1.75)
      (window as Window & { __preloaderTimeline?: gsap.core.Timeline }).__preloaderTimeline = master;
    }

    return () => {
      active = false;
      window.clearTimeout(waitTimer);
      master.kill();
      timeline.current = null;
      restoreInteraction();
      document.body.classList.remove("is-loading");
      delete (window as Window & { __preloaderTimeline?: gsap.core.Timeline }).__preloaderTimeline;
    };
  }, { scope: root });

  if (!visible) return null;

  return (
    <div ref={root} className="cinematic-preloader" role="status" aria-label="E-Summit 2027 is opening">
      <div className="cinematic-preloader__veil" aria-hidden="true">
        <div className="cinematic-preloader__grid" />
        <div className="cinematic-preloader__stage-glow" />
        <div className="cinematic-preloader__horizon" />
        <div className="cinematic-preloader__car-wrap">
          <PreloaderCar />
        </div>
        <div className="cinematic-preloader__trails" aria-hidden="true">
          <span className="cinematic-preloader__trail" />
          <span className="cinematic-preloader__trail" />
          <span className="cinematic-preloader__trail" />
          <span className="cinematic-preloader__trail" />
        </div>
        <div className="cinematic-preloader__lockup" aria-hidden="true">
          <div className="cinematic-preloader__wordmark">
            E-SUMMIT <span>2027</span>
          </div>
          <div className="cinematic-preloader__sub">APEX OF AUDACITY // KGC</div>
        </div>
        <svg
          className="cinematic-preloader__apex"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <path
            className="cinematic-preloader__apex-path"
            d="M-60 642 C180 642 280 646 420 635 S620 618 728 590 C838 555 918 489 1010 430 S1170 335 1330 210"
          />
        </svg>
      </div>
      <button
        className="cinematic-preloader__skip"
        type="button"
        onClick={() => {
          timeline.current?.progress(1);
          finishRef.current();
        }}
      >
        Skip intro
      </button>
    </div>
  );
}
