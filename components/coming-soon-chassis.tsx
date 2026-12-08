"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/*
 * Coming Soon Chassis
 * Placed after Past Sponsors. As the user scrolls into view, an atmospheric
 * infinity (∞) blur field settles over the AMG Black canvas, "Coming Soon"
 * resolves into focus in Manrope Petronas Green, and a 3D Formula chassis
 * constructs itself live from glowing vertices -> structural lines -> full
 * animated wireframe with continuous telemetry pulses.
 */

export interface ComingSoonChassisProps {
  title?: string;
  accentColor?: string;
  className?: string;
}

type Vec3 = [number, number, number];

type ChassisEdge = {
  a: number;
  b: number;
  start: number;
  dur: number;
  hero?: boolean;
};

type WheelSpec = {
  cx: number;
  cy: number;
  cz: number;
  radius: number;
  width: number;
  start: number;
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const outCubic = (t: number) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

// Build symmetric 3D Formula racing chassis vertices and progressive edges
function createChassisGeometry() {
  const pts: Vec3[] = [];
  const edges: ChassisEdge[] = [];

  const addPt = (p: Vec3) => {
    pts.push(p);
    return pts.length - 1;
  };

  const addSym = (x: number, y: number, z: number): [number, number] => {
    const l = addPt([x, y, -z]);
    const r = addPt([x, y, z]);
    return [l, r];
  };

  const link = (a: number, b: number, start: number, dur: number, hero = false) => {
    edges.push({ a, b, start, dur, hero });
  };

  const linkSym = (
    pairA: [number, number],
    pairB: [number, number],
    start: number,
    dur: number,
    hero = false
  ) => {
    link(pairA[0], pairB[0], start, dur, hero);
    link(pairA[1], pairB[1], start, dur, hero);
  };

  // --- Nose & Front Wing (Phase start ~ 0.16) ---
  const noseTip = addPt([268, -14, 0]);
  const noseMid = addPt([218, -24, 0]);
  const noseBulkTop = addPt([176, -34, 0]);
  const fwCenter = addPt([254, -6, 0]);
  const fwBackCenter = addPt([226, -8, 0]);

  const fwTip = addSym(250, -6, 94);
  const fwBack = addSym(222, -8, 94);
  const fwEndTopF = addSym(246, -24, 96);
  const fwEndTopB = addSym(216, -26, 96);
  const fwFlapIn = addSym(224, -15, 22);

  link(noseTip, noseMid, 0.18, 0.1, true);
  link(noseMid, noseBulkTop, 0.22, 0.1, true);
  link(noseTip, fwCenter, 0.18, 0.08);
  link(fwCenter, fwBackCenter, 0.2, 0.08);
  link(fwCenter, fwTip[0], 0.2, 0.1, true);
  link(fwCenter, fwTip[1], 0.2, 0.1, true);
  link(fwBackCenter, fwBack[0], 0.22, 0.1);
  link(fwBackCenter, fwBack[1], 0.22, 0.1);
  linkSym(fwTip, fwBack, 0.24, 0.09);
  linkSym(fwTip, fwEndTopF, 0.25, 0.08, true);
  linkSym(fwBack, fwEndTopB, 0.26, 0.08);
  linkSym(fwEndTopF, fwEndTopB, 0.27, 0.08, true);
  linkSym(fwEndTopB, fwFlapIn, 0.28, 0.09);
  link(fwFlapIn[0], noseMid, 0.29, 0.08);
  link(fwFlapIn[1], noseMid, 0.29, 0.08);

  // --- Monocoque & Front Suspension (Phase start ~ 0.28) ---
  const bulkTop = addSym(176, -34, 18);
  const bulkBot = addSym(176, -10, 15);
  const cockFront = addSym(112, -42, 23);
  const cockMid = addSym(52, -44, 26);
  const cockRear = addSym(12, -42, 24);
  const tubBotF = addSym(116, -8, 20);
  const tubBotM = addSym(42, -6, 24);

  link(noseBulkTop, bulkTop[0], 0.28, 0.08);
  link(noseBulkTop, bulkTop[1], 0.28, 0.08);
  link(bulkTop[0], bulkTop[1], 0.29, 0.08);
  linkSym(bulkTop, bulkBot, 0.3, 0.08);
  link(bulkBot[0], bulkBot[1], 0.3, 0.08);
  linkSym(bulkTop, cockFront, 0.31, 0.12, true);
  linkSym(cockFront, cockMid, 0.35, 0.12, true);
  linkSym(cockMid, cockRear, 0.39, 0.11, true);
  linkSym(bulkBot, tubBotF, 0.32, 0.11);
  linkSym(tubBotF, tubBotM, 0.36, 0.12);
  linkSym(cockFront, tubBotF, 0.35, 0.08);
  linkSym(cockMid, tubBotM, 0.4, 0.08);

  // Front wishbones to wheel hubs
  const fHub = addSym(152, -26, 86);
  linkSym(bulkTop, fHub, 0.34, 0.09);
  linkSym(cockFront, fHub, 0.36, 0.09);
  linkSym(bulkBot, fHub, 0.35, 0.09);

  // --- Halo & Airbox Roll Hoop (Phase start ~ 0.40) ---
  const haloFront = addPt([108, -42, 0]);
  const haloPeak = addPt([76, -68, 0]);
  const haloSplit = addSym(48, -64, 16);
  const haloBack = addSym(18, -50, 22);
  const airboxPeak = addPt([6, -78, 0]);
  const engineSpine1 = addPt([-48, -70, 0]);
  const engineSpine2 = addPt([-118, -52, 0]);
  const engineTail = addPt([-198, -24, 0]);

  link(haloFront, haloPeak, 0.4, 0.1, true);
  link(haloPeak, haloSplit[0], 0.43, 0.08, true);
  link(haloPeak, haloSplit[1], 0.43, 0.08, true);
  linkSym(haloSplit, haloBack, 0.46, 0.09, true);
  linkSym(haloBack, cockRear, 0.48, 0.08);
  link(cockRear[0], airboxPeak, 0.47, 0.1, true);
  link(cockRear[1], airboxPeak, 0.47, 0.1, true);
  link(airboxPeak, engineSpine1, 0.5, 0.12, true);
  link(engineSpine1, engineSpine2, 0.54, 0.12, true);
  link(engineSpine2, engineTail, 0.58, 0.12, true);

  // --- Sidepods & Floor Edge (Phase start ~ 0.44) ---
  const podInTop = addSym(56, -40, 52);
  const podInBot = addSym(56, -10, 56);
  const podMidTop = addSym(-22, -38, 54);
  const podRear = addSym(-116, -28, 34);
  const cokeTail = addSym(-174, -16, 18);

  const floorF = addSym(106, -4, 48);
  const floorM1 = addSym(42, -4, 72);
  const floorM2 = addSym(-88, -4, 70);
  const floorR = addSym(-186, -4, 48);

  linkSym(cockMid, podInTop, 0.44, 0.09, true);
  linkSym(podInTop, podInBot, 0.46, 0.08);
  linkSym(podInTop, podMidTop, 0.48, 0.11, true);
  linkSym(podMidTop, podRear, 0.52, 0.12, true);
  linkSym(podRear, cokeTail, 0.57, 0.11);
  link(cokeTail[0], engineTail, 0.61, 0.09);
  link(cokeTail[1], engineTail, 0.61, 0.09);

  linkSym(tubBotM, floorF, 0.45, 0.09);
  linkSym(floorF, floorM1, 0.47, 0.1);
  linkSym(floorM1, floorM2, 0.51, 0.13, true);
  linkSym(floorM2, floorR, 0.56, 0.12, true);
  linkSym(podInBot, floorM1, 0.49, 0.08);
  linkSym(podMidTop, floorM2, 0.54, 0.09);
  linkSym(podRear, floorR, 0.59, 0.09);
  link(floorR[0], floorR[1], 0.62, 0.09);

  // --- Rear Suspension & Rear Wing (Phase start ~ 0.60) ---
  const rHub = addSym(-168, -28, 88);
  linkSym(podRear, rHub, 0.6, 0.1);
  linkSym(cokeTail, rHub, 0.62, 0.1);
  linkSym(floorR, rHub, 0.62, 0.1);

  const rwPylon = addPt([-236, -54, 0]);
  const rwMain = addSym(-236, -64, 62);
  const rwFlap = addSym(-256, -80, 62);
  const rwEndBotF = addSym(-234, -18, 62);
  const rwEndBotB = addSym(-254, -18, 62);

  link(engineTail, rwPylon, 0.64, 0.09, true);
  link(rwPylon, rwMain[0], 0.66, 0.09);
  link(rwPylon, rwMain[1], 0.66, 0.09);
  link(rwMain[0], rwMain[1], 0.68, 0.1, true);
  link(rwFlap[0], rwFlap[1], 0.71, 0.1, true);
  linkSym(rwMain, rwFlap, 0.7, 0.08, true);
  linkSym(rwMain, rwEndBotF, 0.7, 0.09);
  linkSym(rwFlap, rwEndBotB, 0.72, 0.09, true);
  linkSym(rwEndBotF, rwEndBotB, 0.73, 0.08);
  linkSym(floorR, rwEndBotF, 0.69, 0.09);

  const wheels: WheelSpec[] = [
    { cx: 152, cy: -26, cz: -96, radius: 28, width: 22, start: 0.36 },
    { cx: 152, cy: -26, cz: 96, radius: 28, width: 22, start: 0.36 },
    { cx: -168, cy: -28, cz: -98, radius: 31, width: 28, start: 0.62 },
    { cx: -168, cy: -28, cz: 98, radius: 31, width: 28, start: 0.62 },
  ];

  // Spine path for continuous live telemetry pulses once assembled
  const pulsePaths = [
    [noseTip, noseMid, noseBulkTop, haloFront, haloPeak, airboxPeak, engineSpine1, engineSpine2, engineTail, rwPylon],
  ];

  return { pts, edges, wheels, pulsePaths };
}

export function ComingSoonChassis({
  title = "Coming Soon",
  accentColor = "#00D2BE",
  className = "",
}: ComingSoonChassisProps) {
  const rootRef = useRef<HTMLElement>(null);
  const blurCanvasRef = useRef<HTMLCanvasElement>(null);
  const chassisCanvasRef = useRef<HTMLCanvasElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  const live = useRef({ accentColor });
  useEffect(() => {
    live.current = { accentColor };
  }, [accentColor]);

  useEffect(() => {
    const root = rootRef.current;
    const blurCanvas = blurCanvasRef.current;
    const chassisCanvas = chassisCanvasRef.current;
    if (!root || !blurCanvas || !chassisCanvas) return;

    const blurCtx = blurCanvas.getContext("2d");
    const ctx = chassisCanvas.getContext("2d");
    if (!blurCtx || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const geometry = createChassisGeometry();

    // Deterministic scatter offsets so points converge smoothly out of the blur
    const pointSeeds = geometry.pts.map((_, idx) => {
      const a = idx * 2.39996;
      const spread = 42 + ((idx * 37) % 68);
      return {
        ox: Math.cos(a) * spread,
        oy: Math.sin(a * 1.3) * (spread * 0.55) - 18,
        delay: (idx / geometry.pts.length) * 0.24,
      };
    });

    let W = 0;
    let H = 0;
    let dpr = 1;
    let pointerX = 0;
    let pointerY = 0;
    let targetPointerX = 0;
    let targetPointerY = 0;
    let scrollTilt = 0;

    const resize = () => {
      const rect = root.getBoundingClientRect();
      W = rect.width || window.innerWidth || 1280;
      H = rect.height || window.innerHeight || 720;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      blurCanvas.width = Math.round(W * dpr);
      blurCanvas.height = Math.round(H * dpr);
      chassisCanvas.width = Math.round(W * dpr);
      chassisCanvas.height = Math.round(H * dpr);
    };

    const project = (
      p: Vec3,
      yaw: number,
      pitch: number,
      scale: number,
      cx: number,
      cy: number
    ): { sx: number; sy: number; depth: number } => {
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      // Rotate around vertical Y axis
      const x1 = p[0] * cosY - p[2] * sinY;
      const z1 = p[0] * sinY + p[2] * cosY;
      // Rotate around horizontal X/pitch axis
      const y2 = p[1] * cosP - z1 * sinP;
      const z2 = p[1] * sinP + z1 * cosP;

      const persp = 920 / (920 + z2);
      return {
        sx: cx + x1 * scale * persp,
        sy: cy + y2 * scale * persp,
        depth: z2,
      };
    };

    const drawInfinityBlur = (elapsed: number, accent: string) => {
      blurCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      blurCtx.clearRect(0, 0, W, H);

      const cx = W * 0.5;
      const cy = H * 0.56;
      const rx = Math.min(W * 0.36, 460);
      const ry = Math.min(H * 0.19, 175);

      // Ambient infinity core glow
      const halo = blurCtx.createRadialGradient(cx, cy, 0, cx, cy, rx * 1.25);
      halo.addColorStop(0, "rgba(0, 210, 190, 0.22)");
      halo.addColorStop(0.45, "rgba(0, 210, 190, 0.08)");
      halo.addColorStop(1, "rgba(35, 31, 32, 0)");
      blurCtx.fillStyle = halo;
      blurCtx.fillRect(0, 0, W, H);

      // Continuous Lemniscate of Bernoulli (∞) blurred light ribbons
      const steps = 120;
      const phase = elapsed * 0.45;
      blurCtx.lineCap = "round";
      for (let layer = 0; layer < 2; layer++) {
        blurCtx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const t = (i / steps) * Math.PI * 2 + phase * (layer === 0 ? 1 : -0.6);
          const denom = 1 + Math.sin(t) * Math.sin(t);
          const lx = cx + (rx * Math.cos(t)) / denom;
          const ly = cy + (ry * Math.sin(t) * Math.cos(t)) / denom;
          if (i === 0) blurCtx.moveTo(lx, ly);
          else blurCtx.lineTo(lx, ly);
        }
        blurCtx.strokeStyle = accent;
        blurCtx.globalAlpha = layer === 0 ? 0.34 : 0.18;
        blurCtx.lineWidth = layer === 0 ? 18 : 34;
        blurCtx.stroke();
      }

      // Orbiting bright infinity energy nodes
      for (let k = 0; k < 2; k++) {
        const t = phase * 1.4 + k * Math.PI;
        const denom = 1 + Math.sin(t) * Math.sin(t);
        const nx = cx + (rx * Math.cos(t)) / denom;
        const ny = cy + (ry * Math.sin(t) * Math.cos(t)) / denom;
        const g = blurCtx.createRadialGradient(nx, ny, 0, nx, ny, 90);
        g.addColorStop(0, "rgba(0, 210, 190, 0.45)");
        g.addColorStop(1, "rgba(0, 210, 190, 0)");
        blurCtx.globalAlpha = 0.85;
        blurCtx.fillStyle = g;
        blurCtx.fillRect(nx - 90, ny - 90, 180, 180);
      }
      blurCtx.globalAlpha = 1;
    };

    const drawChassis = (elapsed: number, buildT: number) => {
      const accent = live.current.accentColor;
      drawInfinityBlur(elapsed, accent);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      pointerX += (targetPointerX - pointerX) * 0.06;
      pointerY += (targetPointerY - pointerY) * 0.06;

      const scale = Math.min(W / 760, H / 520, 1.38);
      const cx = W * 0.5;
      const cy = H * 0.64;

      // Smooth live 3/4 racing yaw + subtle breathing + pointer & scroll tilt
      const liveOsc = reduced ? 0 : Math.sin(elapsed * 0.42) * 0.085;
      const yaw = -0.62 + liveOsc + pointerX * 0.16 + scrollTilt * 0.14;
      const pitch = 0.23 + pointerY * 0.06;

      // Ground perspective reflection grid beneath the chassis
      const gridAlpha = smooth(0.05, 0.45, buildT) * 0.22;
      if (gridAlpha > 0.01) {
        ctx.save();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1;
        for (let gx = -300; gx <= 300; gx += 60) {
          const p0 = project([gx, 4, -180], yaw, pitch, scale, cx, cy);
          const p1 = project([gx, 4, 180], yaw, pitch, scale, cx, cy);
          ctx.globalAlpha = gridAlpha * (1 - Math.abs(gx) / 360);
          ctx.beginPath();
          ctx.moveTo(p0.sx, p0.sy);
          ctx.lineTo(p1.sx, p1.sy);
          ctx.stroke();
        }
        for (let gz = -180; gz <= 180; gz += 60) {
          const p0 = project([-300, 4, gz], yaw, pitch, scale, cx, cy);
          const p1 = project([300, 4, gz], yaw, pitch, scale, cx, cy);
          ctx.globalAlpha = gridAlpha * (1 - Math.abs(gz) / 230);
          ctx.beginPath();
          ctx.moveTo(p0.sx, p0.sy);
          ctx.lineTo(p1.sx, p1.sy);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Compute live animated vertex positions (converging from points in space)
      const projected = geometry.pts.map((pt, idx) => {
        const seed = pointSeeds[idx];
        const ptProgress = outCubic((buildT - seed.delay) / 0.24);
        const p = project(pt, yaw, pitch, scale, cx, cy);
        const drift = 1 - ptProgress;
        return {
          sx: p.sx + seed.ox * drift,
          sy: p.sy + seed.oy * drift,
          depth: p.depth,
          alpha: smooth(seed.delay, seed.delay + 0.14, buildT),
          locked: ptProgress,
        };
      });

      // Stage 2: Draw structural edges progressively from point to line
      ctx.lineCap = "round";
      for (const edge of geometry.edges) {
        const p = outCubic((buildT - edge.start) / edge.dur);
        if (p <= 0.005) continue;

        const A = projected[edge.a];
        const B = projected[edge.b];
        const tipX = A.sx + (B.sx - A.sx) * p;
        const tipY = A.sy + (B.sy - A.sy) * p;

        // Soft glow pass on hero edges
        if (edge.hero) {
          ctx.strokeStyle = accent;
          ctx.globalAlpha = 0.24 * Math.min(1, p * 1.4);
          ctx.lineWidth = 4.2;
          ctx.beginPath();
          ctx.moveTo(A.sx, A.sy);
          ctx.lineTo(tipX, tipY);
          ctx.stroke();
        }

        // Crisp structural line
        ctx.strokeStyle = edge.hero ? accent : "rgba(255, 255, 255, 0.78)";
        ctx.globalAlpha = edge.hero ? 0.94 : 0.52;
        ctx.lineWidth = edge.hero ? 1.85 : 1.05;
        ctx.beginPath();
        ctx.moveTo(A.sx, A.sy);
        ctx.lineTo(tipX, tipY);
        ctx.stroke();

        // Bright drawing spark while edge is actively growing
        if (p < 0.995) {
          ctx.fillStyle = "#FFFFFF";
          ctx.globalAlpha = 0.95;
          ctx.beginPath();
          ctx.arc(tipX, tipY, 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Stage 2B: Draw 3D rotating wheel rings & spokes
      for (const w of geometry.wheels) {
        const wp = outCubic((buildT - w.start) / 0.24);
        if (wp <= 0.01) continue;

        const segs = 28;
        const maxSeg = Math.floor(segs * wp);
        const spin = reduced ? 0 : elapsed * 2.2;

        for (const zOff of [-w.width * 0.5, w.width * 0.5]) {
          ctx.strokeStyle = accent;
          ctx.globalAlpha = zOff > 0 ? 0.85 : 0.45;
          ctx.lineWidth = zOff > 0 ? 1.8 : 1.1;
          ctx.beginPath();
          for (let s = 0; s <= maxSeg; s++) {
            const ang = (s / segs) * Math.PI * 2;
            const vx = w.cx + Math.cos(ang) * w.radius;
            const vy = w.cy + Math.sin(ang) * w.radius;
            const pt = project([vx, vy, w.cz + zOff], yaw, pitch, scale, cx, cy);
            if (s === 0) ctx.moveTo(pt.sx, pt.sy);
            else ctx.lineTo(pt.sx, pt.sy);
          }
          ctx.stroke();
        }

        // Live rotating wheel spokes once wheel rim finishes drawing
        if (wp > 0.7) {
          const spokeA = smooth(0.7, 1, wp) * 0.55;
          const hubPt = project([w.cx, w.cy, w.cz], yaw, pitch, scale, cx, cy);
          ctx.strokeStyle = "#FFFFFF";
          ctx.globalAlpha = spokeA;
          ctx.lineWidth = 1;
          for (let sp = 0; sp < 5; sp++) {
            const ang = spin + (sp / 5) * Math.PI * 2;
            const rimPt = project(
              [w.cx + Math.cos(ang) * (w.radius * 0.72), w.cy + Math.sin(ang) * (w.radius * 0.72), w.cz + w.width * 0.35],
              yaw,
              pitch,
              scale,
              cx,
              cy
            );
            ctx.beginPath();
            ctx.moveTo(hubPt.sx, hubPt.sy);
            ctx.lineTo(rimPt.sx, rimPt.sy);
            ctx.stroke();
          }
        }
      }

      // Stage 1: Draw glowing construction vertices (points)
      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        if (pt.alpha <= 0.01) continue;

        const pulse = 0.75 + 0.25 * Math.sin(elapsed * 3 + i * 0.7);
        const r = pt.locked < 0.99 ? 2.6 : 1.75;

        // Subtle halo while locking in
        ctx.fillStyle = accent;
        ctx.globalAlpha = pt.alpha * pulse * (pt.locked < 0.99 ? 0.45 : 0.25);
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, r * 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Core point
        ctx.fillStyle = pt.locked < 0.99 ? "#FFFFFF" : accent;
        ctx.globalAlpha = pt.alpha * 0.95;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Stage 3: Live aerodynamic telemetry energy pulses along spine once built
      if (buildT > 0.78 && !reduced) {
        const pulseStrength = smooth(0.78, 1, buildT);
        for (const path of geometry.pulsePaths) {
          const totalSegs = path.length - 1;
          for (let pIdx = 0; pIdx < 2; pIdx++) {
            const u = ((elapsed * 0.55 + pIdx * 0.5) % 1) * totalSegs;
            const seg = Math.min(totalSegs - 1, Math.floor(u));
            const frac = u - seg;
            const A = projected[path[seg]];
            const B = projected[path[seg + 1]];
            const px = A.sx + (B.sx - A.sx) * frac;
            const py = A.sy + (B.sy - A.sy) * frac;

            const g = ctx.createRadialGradient(px, py, 0, px, py, 16);
            g.addColorStop(0, "#FFFFFF");
            g.addColorStop(0.35, accent);
            g.addColorStop(1, "rgba(0, 210, 190, 0)");
            ctx.globalAlpha = pulseStrength * 0.95;
            ctx.fillStyle = g;
            ctx.fillRect(px - 16, py - 16, 32, 32);
          }
        }
      }

      ctx.globalAlpha = 1;
    };

    resize();

    let rafId = 0;
    let lastTime = 0;
    let elapsed = 0;
    let buildProgress = reduced ? 1 : 0;
    let visible = false;
    let revealScheduled = false;
    let revealTimer = 0;

    const scheduleReveal = () => {
      if (revealScheduled) return;
      revealScheduled = true;
      revealTimer = window.setTimeout(
        () => setRevealed(true),
        reduced ? 0 : 900
      );
    };

    const tick = (now: number) => {
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
      lastTime = now;
      elapsed += dt;
      if (buildProgress < 1) {
        buildProgress = Math.min(1, buildProgress + dt / 2.8);
      }
      drawChassis(elapsed, buildProgress);
      rafId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      scheduleReveal();
      if (reduced) {
        drawChassis(0, 1);
        return;
      }
      if (rafId || !visible || document.hidden) return;
      lastTime = 0;
      rafId = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const onScroll = () => {
      const rect = root.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      scrollTilt = clamp((vh * 0.5 - rect.top) / vh, -1, 1);

      if (veilRef.current) {
        // Infinity blur swells in as you scroll out of Past Sponsors, then clears into focus
        const enterT = clamp((vh - rect.top) / Math.max(1, vh * 0.9), 0, 1);
        const peakBlur = Math.sin(enterT * Math.PI);
        const veilOpacity = reduced ? 0 : 0.65 * peakBlur;
        const blurPx = Math.round(peakBlur * 22);
        veilRef.current.style.opacity = String(veilOpacity);
        veilRef.current.style.backdropFilter = `blur(${blurPx}px)`;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      targetPointerX = clamp(((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2, -1, 1);
      targetPointerY = clamp(((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2, -1, 1);
    };

    const onPointerLeave = () => {
      targetPointerX = 0;
      targetPointerY = 0;
    };

    if (reduced) {
      drawChassis(0, 1);
      scheduleReveal();
    }

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) drawChassis(0, 1);
    });
    ro.observe(root);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.12 }
    );
    io.observe(root);

    const onVis = () => (document.hidden ? stop() : start());
    window.addEventListener("scroll", onScroll, { passive: true });
    root.addEventListener("pointermove", onPointerMove, { passive: true });
    root.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      window.clearTimeout(revealTimer);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="coming-soon"
      aria-label={title}
      className={`relative isolate flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden bg-[#231F20] px-6 py-16 sm:px-10 lg:px-16 ${className}`}
      style={
        {
          fontFamily: '"Manrope Variable", Manrope, system-ui, sans-serif',
        } as CSSProperties
      }
    >
      {/* Top Infinity-Blur Scroll Transition Bridge from Past Sponsors */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-44 bg-gradient-to-b from-[#231F20] via-[#231F20]/75 to-transparent backdrop-blur-xl"
      />

      {/* Scroll-Reactive Infinity Blur Veil */}
      <div
        ref={veilRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 opacity-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(0, 210, 190, 0.14), rgba(35, 31, 32, 0.55) 70%)",
        }}
      />

      {/* Layer 1: Atmospheric Infinity (∞) Blur Canvas */}
      <canvas
        ref={blurCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        style={{ filter: "blur(28px)" }}
      />

      {/* Deep ambient radial infinity vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(68% 54% at 50% 56%, rgba(0, 210, 190, 0.1) 0%, rgba(35, 31, 32, 0.45) 55%, #231F20 100%)",
        }}
      />

      {/* Layer 2: Live 3D Points -> Lines -> Chassis Wireframe Canvas */}
      <canvas
        ref={chassisCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />

      {/* Coming Soon Heading in Manrope Variable + Petronas Green */}
      <div className="relative z-20 pt-[clamp(1.5rem,5vh,3.5rem)] text-center">
        <h2
          className="text-[clamp(2.6rem,6.4vw,6.2rem)] font-semibold leading-[0.95] tracking-[-0.035em] transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            color: accentColor,
            filter: revealed ? "blur(0px)" : "blur(22px)",
            opacity: revealed ? 1 : 0,
            transform: revealed ? "translateY(0px) scale(1)" : "translateY(14px) scale(0.97)",
          }}
        >
          {title}
        </h2>
      </div>

      {/* Bottom spacer so the live chassis holds center-lower stage */}
      <div className="relative z-20 h-10 shrink-0" aria-hidden="true" />
    </section>
  );
}
