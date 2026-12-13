"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { profile } from "@/content/profile";

const SEOUL_CELLS: Array<[number, number, number, string]> = [
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [x + 0.5, 0.5, 0.5, "#dbe9f7"]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [
    x + 0.5,
    1.5,
    x === 11 || x === 12 ? 0.56 : 0.5,
    x === 11 || x === 12 ? "#f6d36b" : "#dbe9f7",
  ]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [
    x + 0.5,
    2.5,
    x >= 10 && x <= 13 ? 0.56 : 0.5,
    x >= 10 && x <= 13 ? "#f6d36b" : "#dbe9f7",
  ]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [
    x + 0.5,
    3.5,
    x === 11 || x === 12 ? 0.56 : 0.5,
    x === 11 || x === 12 ? "#f6d36b" : "#dbe9f7",
  ]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [x + 0.5, 4.5, 0.5, "#dbe9f7"]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [
    x + 0.5,
    5.5,
    x >= 5 && x <= 10 ? 0.56 : 0.5,
    x >= 5 && x <= 10 ? "#55627a" : "#dbe9f7",
  ]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [
    x + 0.5,
    6.5,
    x >= 4 && x <= 11 ? 0.56 : 0.5,
    x >= 4 && x <= 11 ? "#55627a" : "#dbe9f7",
  ]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [
    x + 0.5,
    7.5,
    x >= 1 && x <= 14 ? 0.56 : 0.5,
    x >= 1 && x <= 14 ? "#55627a" : "#dbe9f7",
  ]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [
    x + 0.5,
    8.5,
    0.56,
    x >= 2 && x <= 13 ? "#8792a6" : "#55627a",
  ]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => {
    if (x <= 1 || x >= 14) return [x + 0.5, 9.5, 0.5, "#dbe9f7"];
    if (x === 2 || x === 13) return [x + 0.5, 9.5, 0.56, "#e07a6a"];
    if (x === 4 || x === 5 || x === 10 || x === 11) return [x + 0.5, 9.5, 0.56, "#efe1c6"];
    return [x + 0.5, 9.5, 0.56, "#6b5a4e"];
  }),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => {
    if (x <= 1 || x >= 14) return [x + 0.5, 10.5, 0.5, "#dbe9f7"];
    if (x === 2 || x === 13) return [x + 0.5, 10.5, 0.56, "#e07a6a"];
    if (x === 4 || x === 5 || x === 10 || x === 11) return [x + 0.5, 10.5, 0.56, "#efe1c6"];
    if (x === 7 || x === 8) return [x + 0.5, 10.5, 0.56, "#c98b5e"];
    return [x + 0.5, 10.5, 0.56, "#6b5a4e"];
  }),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => {
    if (x <= 1 || x >= 14) return [x + 0.5, 11.5, 0.5, "#dbe9f7"];
    if (x === 2 || x === 13) return [x + 0.5, 11.5, 0.56, "#e07a6a"];
    if (x === 7 || x === 8) return [x + 0.5, 11.5, 0.56, "#c98b5e"];
    return [x + 0.5, 11.5, 0.56, "#6b5a4e"];
  }),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [
    x + 0.5,
    12.5,
    x <= 1 || x >= 14 ? 0.5 : 0.56,
    x <= 1 || x >= 14 ? "#dbe9f7" : "#f3e3c8",
  ]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [x + 0.5, 13.5, 0.56, "#8cc27c"]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [x + 0.5, 14.5, 0.56, "#a9d39a"]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [x + 0.5, 15.5, 0.56, "#8cc27c"]),
];

const SYDNEY_CELLS: Array<[number, number, number, string]> = [
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [x + 0.5, 0.5, 0.5, "#afcfec"]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [
    x + 0.5,
    1.5,
    x === 2 || x === 3 ? 0.56 : 0.5,
    x === 2 || x === 3 ? "#f6d36b" : "#afcfec",
  ]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [
    x + 0.5,
    2.5,
    x >= 1 && x <= 4 ? 0.56 : 0.5,
    x >= 1 && x <= 4 ? "#f6d36b" : "#afcfec",
  ]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [
    x + 0.5,
    3.5,
    x === 2 || x === 3 ? 0.56 : 0.5,
    x === 2 || x === 3 ? "#f6d36b" : "#afcfec",
  ]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [x + 0.5, 4.5, 0.5, "#afcfec"]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [
    x + 0.5,
    5.5,
    x === 5 ? 0.6 : 0.5,
    x === 5 ? "#ffffff" : "#afcfec",
  ]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [
    x + 0.5,
    6.5,
    x === 4 || x === 5 || x === 10 ? 0.6 : 0.5,
    x === 4 || x === 5 || x === 10 ? "#ffffff" : "#afcfec",
  ]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => {
    if (x === 3 || x === 4 || x === 9 || x === 10) return [x + 0.5, 7.5, 0.6, "#ffffff"];
    if (x === 5) return [x + 0.5, 7.5, 0.6, "#9aa6b4"];
    return [x + 0.5, 7.5, 0.5, "#afcfec"];
  }),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => {
    if (x === 2 || x === 3 || x === 4 || x === 8 || x === 9 || x === 13) return [x + 0.5, 8.5, 0.6, "#ffffff"];
    if (x === 5 || x === 10) return [x + 0.5, 8.5, 0.6, "#9aa6b4"];
    return [x + 0.5, 8.5, 0.5, "#afcfec"];
  }),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => {
    if (x === 5 || x === 10) return [x + 0.5, 9.5, 0.6, "#9aa6b4"];
    if ((x >= 1 && x <= 4) || (x >= 7 && x <= 9) || x === 12 || x === 13) return [x + 0.5, 9.5, 0.6, "#ffffff"];
    return [x + 0.5, 9.5, 0.5, "#afcfec"];
  }),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => {
    if (x === 5 || x === 10 || x === 13) return [x + 0.5, 10.5, 0.6, "#9aa6b4"];
    if (x <= 12) return [x + 0.5, 10.5, 0.6, "#ffffff"];
    return [x + 0.5, 10.5, 0.5, "#afcfec"];
  }),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [
    x + 0.5,
    11.5,
    x <= 14 ? 0.56 : 0.5,
    x <= 14 ? "#f0d9b5" : "#afcfec",
  ]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [x + 0.5, 12.5, 0.56, "#f0d9b5"]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [x + 0.5, 13.5, 0.5, "#9ec7e8"]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [
    x + 0.5,
    14.5,
    x === 2 || x === 3 || x === 9 || x === 10 || x === 11 ? 0.56 : 0.5,
    x === 2 || x === 3 || x === 9 || x === 10 || x === 11 ? "#6fa6d6" : "#9ec7e8",
  ]),
  ...Array.from({ length: 16 }, (_, x): [number, number, number, string] => [
    x + 0.5,
    15.5,
    x === 6 || x === 7 || x === 14 || x === 15 ? 0.56 : 0.5,
    x === 6 || x === 7 || x === 14 || x === 15 ? "#6fa6d6" : "#9ec7e8",
  ]),
];

const IX_ICONS = {
  laptop:
    '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><rect x="2" y="1" width="8" height="1" fill="#3a2c24"/><rect x="2" y="2" width="1" height="1" fill="#3a2c24"/><rect x="3" y="2" width="6" height="1" fill="#1e2a38"/><rect x="9" y="2" width="1" height="1" fill="#3a2c24"/><rect x="2" y="3" width="1" height="1" fill="#3a2c24"/><rect x="3" y="3" width="1" height="1" fill="#1e2a38"/><rect x="4" y="3" width="1" height="1" fill="#d4ff3a"/><rect x="5" y="3" width="2" height="1" fill="#1e2a38"/><rect x="7" y="3" width="1" height="1" fill="#d4ff3a"/><rect x="8" y="3" width="1" height="1" fill="#1e2a38"/><rect x="9" y="3" width="1" height="1" fill="#3a2c24"/><rect x="2" y="4" width="1" height="1" fill="#3a2c24"/><rect x="3" y="4" width="2" height="1" fill="#1e2a38"/><rect x="5" y="4" width="2" height="1" fill="#d4ff3a"/><rect x="7" y="4" width="2" height="1" fill="#1e2a38"/><rect x="9" y="4" width="1" height="1" fill="#3a2c24"/><rect x="2" y="5" width="1" height="1" fill="#3a2c24"/><rect x="3" y="5" width="1" height="1" fill="#1e2a38"/><rect x="4" y="5" width="1" height="1" fill="#d4ff3a"/><rect x="5" y="5" width="2" height="1" fill="#1e2a38"/><rect x="7" y="5" width="1" height="1" fill="#d4ff3a"/><rect x="8" y="5" width="1" height="1" fill="#1e2a38"/><rect x="9" y="5" width="1" height="1" fill="#3a2c24"/><rect x="2" y="6" width="1" height="1" fill="#3a2c24"/><rect x="3" y="6" width="6" height="1" fill="#1e2a38"/><rect x="9" y="6" width="1" height="1" fill="#3a2c24"/><rect x="2" y="7" width="8" height="1" fill="#3a2c24"/><rect x="1" y="8" width="1" height="1" fill="#3a2c24"/><rect x="2" y="8" width="8" height="1" fill="#c9ccd0"/><rect x="10" y="8" width="1" height="1" fill="#3a2c24"/><rect x="0" y="9" width="12" height="1" fill="#3a2c24"/></svg>',
  compass:
    '<svg viewBox="0 0 12 12" shape-rendering="crispEdges"><rect x="4" y="0" width="1" height="1" fill="#8a929c"/><rect x="5" y="0" width="2" height="1" fill="#e5483b"/><rect x="7" y="0" width="1" height="1" fill="#8a929c"/><rect x="4" y="1" width="1" height="1" fill="#8a929c"/><rect x="5" y="1" width="2" height="1" fill="#e5483b"/><rect x="7" y="1" width="1" height="1" fill="#8a929c"/><rect x="5" y="2" width="2" height="1" fill="#8a929c"/><rect x="4" y="3" width="1" height="1" fill="#8a929c"/><rect x="5" y="3" width="2" height="1" fill="#e3e6ea"/><rect x="7" y="3" width="1" height="1" fill="#8a929c"/><rect x="4" y="4" width="4" height="1" fill="#8a929c"/><rect x="3" y="5" width="2" height="1" fill="#8a929c"/><rect x="7" y="5" width="2" height="1" fill="#8a929c"/><rect x="3" y="6" width="2" height="1" fill="#8a929c"/><rect x="7" y="6" width="2" height="1" fill="#8a929c"/><rect x="2" y="7" width="2" height="1" fill="#8a929c"/><rect x="8" y="7" width="2" height="1" fill="#8a929c"/><rect x="2" y="8" width="2" height="1" fill="#8a929c"/><rect x="8" y="8" width="2" height="1" fill="#8a929c"/><rect x="1" y="9" width="2" height="1" fill="#8a929c"/><rect x="9" y="9" width="2" height="1" fill="#f2c230"/><rect x="1" y="10" width="2" height="1" fill="#8a929c"/><rect x="9" y="10" width="2" height="1" fill="#f2c230"/><rect x="1" y="11" width="1" height="1" fill="#8a929c"/><rect x="10" y="11" width="1" height="1" fill="#8a929c"/></svg>',
};

export function HeroSection() {
  const introRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const ixRef = useRef<HTMLDivElement>(null);
  const dotfRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const intro = introRef.current;
    const photo = photoRef.current;
    const ix = ixRef.current;
    const cv = dotfRef.current;
    if (!intro || !photo || !ix) return;

    const cleanups: Array<() => void> = [];

    /* 1. Polaroids halftone canvas */
    const PAPER = [234, 234, 232];
    const LIFT = [252, 252, 252];
    const polas = Array.from(photo.querySelectorAll<HTMLElement>(".pola"));
    const art = polas.map(p => {
      const c = p.querySelector("canvas")!;
      const im = new Image();
      if (c.dataset.src) im.src = c.dataset.src;
      return {
        p,
        cv: c,
        im,
        dots: null as Array<{ x: number; y: number; r: number; c: string; t: number }> | null,
      };
    });

    const paintPlaceholder = (canvas: HTMLCanvasElement) => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = Math.round(canvas.clientWidth * dpr);
      const H = Math.round((W * 420) / 400);
      if (!W) return;
      canvas.width = W;
      canvas.height = H;
      const g = canvas.getContext("2d");
      if (!g) return;
      g.fillStyle = `rgb(${PAPER.join(",")})`;
      g.fillRect(0, 0, W, H);
      const step = 6 * dpr;
      for (let y = step; y < H - step; y += step) {
        for (let x = step; x < W - step; x += step) {
          const dx = x / W - 0.5;
          const dy = y / H - 0.42;
          const inHead = dx * dx + dy * dy < 0.038;
          const inBody = Math.abs(dx) < 0.25 && y / H > 0.63 && (dx * dx) / 0.08 + (y / H - 0.95) ** 2 < 0.14;
          g.fillStyle = inHead || inBody ? "rgba(90,90,90,0.28)" : "rgba(150,150,150,0.12)";
          g.beginPath();
          g.arc(x, y, inHead || inBody ? step * 0.28 : step * 0.14, 0, 6.283);
          g.fill();
        }
      }
    };

    const buildPola = (a: (typeof art)[number]) => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = Math.round(a.cv.clientWidth * dpr);
      const H = Math.round((W * 420) / 400);
      if (!W) return;
      a.cv.width = W;
      a.cv.height = H;
      const o = document.createElement("canvas");
      o.width = W;
      o.height = H;
      const g = o.getContext("2d");
      if (!g) return;
      g.drawImage(a.im, 0, 0, W, H);
      const d = g.getImageData(0, 0, W, H).data;
      const step = 4 * dpr;
      const rows = Math.ceil(H / (step * 0.866)) + 1;
      a.dots = [];
      for (let j = 0; j < rows; j++) {
        const y = j * step * 0.866;
        for (let x = ((j % 2) * step) / 2; x < W + step; x += step) {
          const sx = Math.min(W - 1, Math.max(0, x | 0));
          const sy = Math.min(H - 1, Math.max(0, y | 0));
          const k = (sy * W + sx) * 4;
          let r = d[k];
          let gg = d[k + 1];
          let b = d[k + 2];
          const L = (r * 0.299 + gg * 0.587 + b * 0.114) / 255;
          const m = 0.38;
          r = r + (LIFT[0] - r) * m;
          gg = gg + (LIFT[1] - gg) * m;
          b = b + (LIFT[2] - b) * m;
          a.dots.push({
            x,
            y,
            r: step * (0.24 + 0.2 * (1 - L)),
            c: `rgb(${r | 0},${gg | 0},${b | 0})`,
            t: (x / W) * 0.35 + (y / H) * 0.35 + Math.random() * 0.3,
          });
        }
      }
    };

    const paintPola = (a: (typeof art)[number], p: number) => {
      if (!a.dots) return;
      const c = a.cv.getContext("2d");
      if (!c) return;
      c.fillStyle = `rgb(${PAPER.join(",")})`;
      c.fillRect(0, 0, a.cv.width, a.cv.height);
      for (const o of a.dots) {
        const q = Math.min(1, Math.max(0, (p - o.t * 0.6) / 0.4));
        const e = 1 - (1 - q) ** 3;
        const r = o.r * e;
        if (r < 0.3) continue;
        c.fillStyle = o.c;
        c.beginPath();
        c.arc(o.x, o.y, r, 0, 6.283);
        c.fill();
      }
    };

    const readyPola = (a: (typeof art)[number]) => {
      buildPola(a);
      paintPola(a, 1);
    };

    art.forEach(a => {
      if (a.im.complete && a.im.naturalWidth) {
        readyPola(a);
      } else {
        a.im.onload = () => readyPola(a);
        a.im.onerror = () => paintPlaceholder(a.cv);
      }
    });

    let rz = 0;
    const roPola = new ResizeObserver(() => {
      window.clearTimeout(rz);
      rz = window.setTimeout(() => {
        art.forEach(a => {
          if (a.im.naturalWidth) readyPola(a);
          else paintPlaceholder(a.cv);
        });
      }, 150);
    });
    roPola.observe(photo);
    polas.forEach(p => {
      p.dataset.pos = "0";
    });
    cleanups.push(() => {
      window.clearTimeout(rz);
      roPola.disconnect();
    });

    /* 2. Name box live dimensions */
    const nmSz = () => {
      const h = intro.querySelector<HTMLElement>(".nm h1");
      const t = intro.querySelector<HTMLElement>(".nmsz");
      if (h && t) {
        const r = h.getBoundingClientRect();
        t.textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`;
        const ty = intro.querySelector<HTMLElement>(".nmty");
        const cs = getComputedStyle(h);
        if (ty) ty.textContent = `${Math.round(parseFloat(cs.fontSize))} / 1.05 · −1%`;
      }
    };
    nmSz();
    window.addEventListener("resize", nmSz);
    document.fonts?.ready.then(nmSz);
    cleanups.push(() => window.removeEventListener("resize", nmSz));

    /* 3. Intro callouts (#ix) */
    const ixC = [
      { el: ".nm h1", fx: -0.03, fy: 0.5, off: 58, dy: -38, side: "l" as const, t: "industrial design", i: "compass" as const },
      { el: ".who .term", fx: 1, fy: 0.5, off: 51, dy: 38, side: "r" as const, t: "TypeScript · React", i: "laptop" as const },
    ];
    ix.innerHTML = "";
    const ns = "http://www.w3.org/2000/svg";
    const ixSvg = document.createElementNS(ns, "svg");
    ix.appendChild(ixSvg);
    const ixItems = ixC.map(c => {
      const pl = document.createElementNS(ns, "polyline");
      const d = document.createElement("i");
      const l = document.createElement("span");
      ixSvg.appendChild(pl);
      d.className = "dot";
      l.className = `co ico out-${c.side}`;
      l.innerHTML = IX_ICONS[c.i];
      l.title = c.t;
      l.setAttribute("aria-label", c.t);
      ix.append(d, l);
      return { ...c, pl, d, l };
    });

    const placeIx = () => {
      const remScale = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16 || 1;
      const R = intro.getBoundingClientRect();
      ixSvg.setAttribute("width", String(R.width));
      ixSvg.setAttribute("height", String(R.height));
      ixItems.forEach(c => {
        const a = intro.querySelector(c.el);
        if (!a) return;
        const r = a.getBoundingClientRect();
        const x = r.left - R.left + r.width * c.fx;
        const y = r.top - R.top + r.height * c.fy;
        const lx = c.side === "r" ? r.right - R.left + c.off * remScale : r.left - R.left - c.off * remScale;
        const ly = y + c.dy * remScale;
        c.d.style.left = `${x}px`;
        c.d.style.top = `${y}px`;
        c.l.style.left = `${lx}px`;
        c.l.style.top = `${ly}px`;
      });
      ixItems.forEach(c => {
        const a = intro.querySelector(c.el);
        if (!a) return;
        const r = a.getBoundingClientRect();
        const R2 = intro.getBoundingClientRect();
        const x = r.left - R2.left + r.width * c.fx;
        const y = r.top - R2.top + r.height * c.fy;
        const ly = y + c.dy * remScale;
        const lr = c.l.getBoundingClientRect();
        const L = lr.left - R2.left;
        const Rt = lr.right - R2.left;
        const toRight = x > (L + Rt) / 2;
        const edge = toRight ? Rt : L;
        const dir = edge > x ? 1 : -1;
        const run = Math.abs(edge - x);
        const dy = Math.abs(ly - y);
        const leg = Math.min(dy, Math.max(0, run - 13 * remScale));
        const bx = x + dir * leg;
        const by = y + Math.sign(ly - y) * leg;
        c.pl.setAttribute(
          "points",
          by === ly ? `${x},${y} ${bx},${ly} ${edge},${ly}` : `${x},${y} ${bx},${by} ${bx},${ly} ${edge},${ly}`,
        );
      });
    };
    placeIx();
    window.addEventListener("resize", placeIx);
    document.fonts?.ready.then(placeIx);
    const ixTimer = window.setTimeout(placeIx, 600);
    cleanups.push(() => {
      window.removeEventListener("resize", placeIx);
      window.clearTimeout(ixTimer);
      ix.innerHTML = "";
    });

    /* 4. City words hover lift mini polaroids */
    const cityWords = Array.from(intro.querySelectorAll<HTMLElement>(".cw"));
    cityWords.forEach(w => {
      const m = intro.querySelector<HTMLElement>(`.mini[data-city="${w.dataset.city}"]`);
      if (!m) return;
      const onEnter = () => m.classList.add("on");
      const onLeave = () => m.classList.remove("on");
      w.addEventListener("mouseenter", onEnter);
      w.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        w.removeEventListener("mouseenter", onEnter);
        w.removeEventListener("mouseleave", onLeave);
      });
    });

    /* 5. Halftone skyline dot field (#dotf) */
    if (cv) {
      const ctx = cv.getContext("2d");
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const sil = document.createElement("canvas");
      let sx = sil.getContext("2d", { willReadFrequently: true });
      let W = 0;
      let H = 0;
      let contentW = 0;
      let offsetX = 0;
      let dpr = 1;
      let pts: Array<{ x: number; y: number; s: [number, number]; w: [number, number]; r: number; edge: number }> = [];
      let mx = -1e4;
      let my = -1e4;
      let ox = 0;
      let oy = 0;
      let raf = 0;
      let city = -1;
      let remScale = 1;
      let step = 4.5;
      let r0 = 0.32;
      let reach = 104;

      const seoulShift = 0.075;
      const paintSkyline = (which: number) => {
        if (!sx) return new Uint8ClampedArray(0);
        sil.width = W;
        sil.height = H;
        sx.clearRect(0, 0, W, H);
        sx.fillStyle = "#000";
        sx.strokeStyle = "#000";
        const sh = H * 0.4;
        const base = H;
        const shift = which === 0 ? seoulShift : 0;
        const X = (u: number) => offsetX + (u + shift) * contentW;
        const Y = (v: number) => base - v * sh;
        const uMin = -offsetX / contentW - 0.05 - shift;
        const uMax = 1 + offsetX / contentW + 0.05 - shift;
        const poly = (a: number, ps: Array<[number, number]>) => {
          sx!.globalAlpha = a;
          sx!.beginPath();
          ps.forEach(([u, v], i) => (i ? sx!.lineTo(X(u), Y(v)) : sx!.moveTo(X(u), Y(v))));
          sx!.closePath();
          sx!.fill();
        };
        const rect = (a: number, u0: number, u1: number, v0: number, v1: number) =>
          poly(a, [
            [u0, v0],
            [u1, v0],
            [u1, v1],
            [u0, v1],
          ]);
        const line = (a: number, w: number, ps: Array<[number, number]>) => {
          sx!.globalAlpha = a;
          sx!.lineWidth = w;
          sx!.lineCap = "round";
          sx!.beginPath();
          ps.forEach(([u, v], i) => (i ? sx!.lineTo(X(u), Y(v)) : sx!.moveTo(X(u), Y(v))));
          sx!.stroke();
        };
        const cut = (fn: () => void) => {
          sx!.globalCompositeOperation = "destination-out";
          sx!.globalAlpha = 1;
          fn();
          sx!.globalCompositeOperation = "source-over";
        };
        const hills = (a: number, u0: number, u1: number, bVal: number, bumps: Array<[number, number, number]>) => {
          const ps: Array<[number, number]> = [[u0, 0]];
          const steps = 200;
          for (let i = 0; i <= steps; i++) {
            const u = u0 + ((u1 - u0) * i) / steps;
            const su = u + shift;
            const taper = su < 0 ? Math.max(0, 1 + su / 0.4) : su > 1 ? Math.max(0, 1 - (su - 1) / 0.4) : 1;
            let v = bVal * taper;
            for (const [c, w, h] of bumps) v += h * Math.exp(-(((u - c) / w) ** 2));
            ps.push([u, v]);
          }
          ps.push([u1, 0]);
          poly(a, ps);
        };
        const water = (a: number) => {
          rect(a, uMin, uMax, 0, 0.035);
          cut(() => {
            for (let i = 0; i < 64; i++) {
              const u = uMin + (((i * 37) % 101) / 101) * (uMax - uMin);
              const v = 0.008 + (i % 3) * 0.009;
              sx!.fillRect(X(u), Y(v) - 1, contentW * (0.012 + (i % 4) * 0.006), 2);
            }
          });
        };

        if (which === 0) {
          hills(0.13, uMin, uMax, 0.2, [
            [-0.08, 0.14, 0.1],
            [0.04, 0.1, 0.22],
            [0.1, 0.025, 0.2],
            [0.13, 0.03, 0.24],
            [0.2, 0.09, 0.2],
            [0.34, 0.12, 0.16],
            [0.5, 0.14, 0.12],
            [0.7, 0.16, 0.08],
            [1.06, 0.14, 0.05],
          ]);
          const FRONT: Array<[number, number, number]> = [
            [-0.1, 0.14, 0.06],
            [0.02, 0.09, 0.14],
            [0.15, 0.1, 0.18],
            [0.3, 0.13, 0.15],
            [0.4, 0.11, 0.1],
            [0.6, 0.14, 0.1],
            [0.85, 0.16, 0.06],
          ];
          hills(0.32, uMin, uMax, 0.06, FRONT);
          const crest = 0.06 + FRONT.reduce((v, [c, w, h]) => v + h * Math.exp(-(((0.3 - c) / w) ** 2)), 0);
          poly(0.92, [
            [0.293, crest - 0.03],
            [0.307, crest - 0.03],
            [0.3025, crest + 0.05],
            [0.2975, crest + 0.05],
          ]);
          rect(0.92, 0.2985, 0.3015, crest + 0.05, 0.68);
          poly(0.95, [
            [0.291, 0.68],
            [0.309, 0.68],
            [0.311, 0.715],
            [0.306, 0.75],
            [0.294, 0.75],
            [0.289, 0.715],
          ]);
          rect(0.95, 0.2965, 0.3035, 0.75, 0.775);
          line(0.95, 2.5, [
            [0.3, 0.775],
            [0.3, 0.92],
          ]);
          [
            [0.355, 0.375, 0.26],
            [0.38, 0.4, 0.32],
            [0.405, 0.425, 0.28],
            [0.43, 0.45, 0.22],
            [0.555, 0.575, 0.24],
            [0.58, 0.6, 0.2],
            [0.63, 0.65, 0.17],
            [0.68, 0.7, 0.14],
          ].forEach(([u0, u1, h], i) => rect(i < 4 ? 0.6 : 0.42, u0, u1, 0.035, h));
          [
            [0.72, 0.74, 0.15],
            [0.745, 0.765, 0.2],
            [0.78, 0.8, 0.12],
            [0.81, 0.83, 0.17],
            [0.85, 0.87, 0.1],
            [0.88, 0.9, 0.14],
            [0.92, 0.94, 0.09],
            [0.95, 0.97, 0.12],
          ].forEach(([u0, u1, h]) => rect(0.36, u0, u1, 0.035, h));
          poly(0.95, [
            [0.465, 0.035],
            [0.481, 0.035],
            [0.4755, 0.92],
            [0.4735, 0.92],
          ]);
          poly(0.6, [
            [0.481, 0.035],
            [0.497, 0.035],
            [0.4765, 0.92],
            [0.4755, 0.92],
          ]);
          poly(0.95, [
            [0.4735, 0.92],
            [0.4765, 0.92],
            [0.475, 1.04],
          ]);
          cut(() => sx!.fillRect(X(0.4748), Y(1.04), 1.5, Y(0.88) - Y(1.04)));

          const roof = (a: number, c: number, half: number, vb: number, vt: number, lift: number) => {
            sx!.globalAlpha = a;
            sx!.beginPath();
            sx!.moveTo(X(c - half), Y(vb + lift));
            sx!.quadraticCurveTo(X(c - half * 0.72), Y(vb - lift * 0.15), X(c - half * 0.45), Y(vb));
            sx!.lineTo(X(c + half * 0.45), Y(vb));
            sx!.quadraticCurveTo(X(c + half * 0.72), Y(vb - lift * 0.15), X(c + half), Y(vb + lift));
            sx!.quadraticCurveTo(X(c + half * 0.62), Y(vb + (vt - vb) * 0.45), X(c + half * 0.5), Y(vt));
            sx!.lineTo(X(c + half * 0.54), Y(vt + 0.014));
            sx!.lineTo(X(c - half * 0.54), Y(vt + 0.014));
            sx!.lineTo(X(c - half * 0.5), Y(vt));
            sx!.quadraticCurveTo(X(c - half * 0.62), Y(vb + (vt - vb) * 0.45), X(c - half), Y(vb + lift));
            sx!.closePath();
            sx!.fill();
          };
          const hall = (c: number, half: number, s: number) => {
            rect(0.7, c - half * 0.78, c + half * 0.78, 0.035, 0.035 + 0.03 * s);
            rect(0.55, c - half * 0.62, c + half * 0.62, 0.035 + 0.03 * s, 0.035 + 0.13 * s);
            cut(() => {
              const n = 5;
              for (let i = 0; i < n; i++) {
                const u = c - half * 0.55 + ((i + 0.2) * half * 1.1) / n;
                sx!.fillRect(
                  X(u),
                  Y(0.035 + 0.11 * s),
                  X(((half * 0.1) / n) * 2.2) - X(0),
                  Y(0.035 + 0.03 * s) - Y(0.035 + 0.11 * s),
                );
              }
            });
            roof(0.95, c, half, 0.035 + 0.13 * s, 0.035 + 0.2 * s, 0.03 * s);
            rect(0.6, c - half * 0.4, c + half * 0.4, 0.035 + 0.21 * s, 0.035 + 0.245 * s);
            roof(0.95, c, half * 0.72, 0.035 + 0.245 * s, 0.035 + 0.31 * s, 0.025 * s);
          };
          hall(0.13, 0.1, 1.45);
          hall(0.235, 0.045, 0.75);
          water(0.24);
        } else {
          const main = sx;
          const oc = document.createElement("canvas");
          oc.width = W;
          oc.height = H;
          sx = oc.getContext("2d")!;
          const lv = (a: number) => `rgb(${Math.round(a * 255)},0,0)`;
          const path = (ps: Array<[number, number]>) => {
            sx!.beginPath();
            ps.forEach(([u, v], i) => (i ? sx!.lineTo(X(u), Y(v)) : sx!.moveTo(X(u), Y(v))));
          };
          const F = (a: number, ps: Array<[number, number]>) => {
            sx!.fillStyle = lv(a);
            path(ps);
            sx!.closePath();
            sx!.fill();
          };
          const R = (a: number, u0: number, u1: number, v0: number, v1: number) =>
            F(a, [
              [u0, v0],
              [u1, v0],
              [u1, v1],
              [u0, v1],
            ]);
          const S = (a: number, w: number, ps: Array<[number, number]>) => {
            sx!.strokeStyle = lv(a);
            sx!.lineWidth = w;
            sx!.lineCap = "butt";
            path(ps);
            sx!.stroke();
          };
          const hill = (a: number, u0: number, u1: number, bVal: number, bumps: Array<[number, number, number]>) => {
            const ps: Array<[number, number]> = [[u0, 0]];
            const steps = 200;
            for (let i = 0; i <= steps; i++) {
              const u = u0 + ((u1 - u0) * i) / steps;
              const su = u + shift;
              const taper = su < 0 ? Math.max(0, 1 + su / 0.4) : su > 1 ? Math.max(0, 1 - (su - 1) / 0.4) : 1;
              let v = bVal * taper;
              for (const [c, w, h] of bumps) v += h * Math.exp(-(((u - c) / w) ** 2));
              ps.push([u, v]);
            }
            ps.push([u1, 0]);
            F(a, ps);
          };
          hill(0.12, uMin, uMax, 0.12, [
            [-0.08, 0.14, 0.06],
            [0.04, 0.1, 0.12],
            [0.14, 0.1, 0.1],
            [0.3, 0.16, 0.1],
            [0.55, 0.14, 0.12],
            [0.8, 0.16, 0.1],
            [0.97, 0.1, 0.1],
            [1.08, 0.14, 0.06],
          ]);
          hill(0.2, uMin, uMax, 0.05, [
            [0.06, 0.08, 0.08],
            [0.16, 0.08, 0.06],
            [0.25, 0.12, 0.08],
            [0.45, 0.1, 0.1],
            [0.7, 0.14, 0.1],
            [0.92, 0.12, 0.1],
            [1.05, 0.12, 0.05],
          ]);
          [
            [0.02, 0.04, 0.1],
            [0.045, 0.06, 0.14],
            [0.065, 0.09, 0.09],
            [0.1, 0.115, 0.17],
            [0.12, 0.145, 0.11],
            [0.15, 0.165, 0.15],
            [0.17, 0.2, 0.1],
            [0.205, 0.22, 0.13],
            [0.225, 0.26, 0.08],
            [0.88, 0.9, 0.12],
            [0.905, 0.93, 0.08],
            [0.935, 0.95, 0.15],
            [0.955, 0.975, 0.1],
            [0.98, 1, 0.13],
          ].forEach(([a, b, h]) => R(0.32, a, b, 0.035, 0.035 + h));

          const L = 0.3;
          const Rr = 0.5;
          const DECK = 0.16;
          const N = 11;
          const up = (t: number) => 0.24 + (0.41 - 0.24) * (1 - (2 * t - 1) ** 2);
          const lo = (t: number) => 0.035 + (0.355 - 0.035) * (1 - (2 * t - 1) ** 2);
          const U = (t: number) => L + (Rr - L) * t;
          const lw = 5;
          for (let i = 0; i <= N; i++) {
            const t = i / N;
            S(0.7, lw, [
              [U(t), lo(t)],
              [U(t), up(t)],
            ]);
          }
          for (let i = 0; i < N; i++) {
            const t0 = i / N;
            const t1 = (i + 1) / N;
            if (i < N / 2) {
              S(0.7, lw, [
                [U(t0), up(t0)],
                [U(t1), lo(t1)],
              ]);
            } else {
              S(0.7, lw, [
                [U(t0), lo(t0)],
                [U(t1), up(t1)],
              ]);
            }
          }
          {
            const a: Array<[number, number]> = [];
            const b: Array<[number, number]> = [];
            for (let i = 0; i <= 80; i++) {
              a.push([U(i / 80), up(i / 80)]);
              b.push([U(i / 80), lo(i / 80)]);
            }
            S(0.88, Math.max(3.5, sh * 0.022), a);
            S(0.88, Math.max(3.5, sh * 0.022), b);
          }
          for (let i = 1; i < N; i++) {
            const t = i / N;
            if (lo(t) > DECK + 0.02)
              S(0.5, 1.5, [
                [U(t), lo(t)],
                [U(t), DECK],
              ]);
          }
          S(0.85, Math.max(3, sh * 0.02), [
            [0.22, DECK],
            [0.58, DECK],
          ]);
          [0.235, 0.255, 0.545, 0.565].forEach(u => R(0.5, u, u + 0.006, 0.035, DECK));
          const pylon = (u: number) => {
            F(0.85, [
              [u, 0.035],
              [u + 0.027, 0.035],
              [u + 0.025, 0.24],
              [u + 0.002, 0.24],
            ]);
            R(0.85, u + 0.005, u + 0.022, 0.24, 0.265);
            R(0.85, u + 0.008, u + 0.019, 0.265, 0.285);
            R(0, u + 0.01, u + 0.017, DECK - 0.012, DECK + 0.045);
          };
          pylon(L - 0.029);
          pylon(Rr + 0.002);
          [
            [0.53, 0.555, 0.3],
            [0.56, 0.58, 0.4],
            [0.585, 0.61, 0.34],
            [0.625, 0.65, 0.46],
            [0.655, 0.675, 0.3],
          ].forEach(([u0, u1, h]) => R(0.3, u0, u1, 0.035, h));
          [
            [0.545, 0.57, 0.22],
            [0.575, 0.595, 0.3],
            [0.615, 0.64, 0.26],
            [0.645, 0.665, 0.2],
          ].forEach(([u0, u1, h]) => R(0.58, u0, u1, 0.035, h));
          {
            const c = 0.605;
            const top = 0.5;
            const half = (v: number) => 0.005 + 0.011 * Math.abs((v - 0.27) / 0.235) ** 1.6;
            const L1: Array<[number, number]> = [];
            const R1: Array<[number, number]> = [];
            for (let i = 0; i <= 40; i++) {
              const v = 0.035 + ((top - 0.035) * i) / 40;
              L1.push([c - half(v), v]);
              R1.unshift([c + half(v), v]);
            }
            F(0.55, L1.concat(R1));
          }
          R(0.92, 0.6025, 0.6075, 0.035, 0.5);
          F(0.92, [
            [0.6, 0.5],
            [0.61, 0.5],
            [0.6185, 0.525],
            [0.5915, 0.525],
          ]);
          R(0.95, 0.5915, 0.6185, 0.525, 0.555);
          R(0, 0.5915, 0.6185, 0.538, 0.544);
          F(0.95, [
            [0.5935, 0.555],
            [0.6165, 0.555],
            [0.614, 0.585],
            [0.596, 0.585],
          ]);
          R(0, 0.5935, 0.6165, 0.566, 0.571);
          F(0.95, [
            [0.598, 0.585],
            [0.612, 0.585],
            [0.608, 0.6],
            [0.602, 0.6],
          ]);
          S(0.92, 2.5, [
            [0.605, 0.6],
            [0.605, 0.78],
          ]);
          R(0.92, 0.6025, 0.6075, 0.66, 0.668);

          const OX = (x: number) => 0.69 + ((x - 60) / 1360) * 0.25;
          const OY = (y: number) => 0.085 + ((600 - y) / 443) * 0.41;
          const OF = (a: number, ps: Array<[number, number]>) => F(a, ps.map(([x, y]) => [OX(x), OY(y)]));
          const shell = (
            a: number,
            Lp: [number, number],
            Rp: [number, number],
            B: [number, number],
            bulge: number,
          ) => {
            const q = (p0: [number, number], p1: [number, number], k: [number, number]): [number, number] => [
              (p0[0] + p1[0]) / 2 + k[0],
              (p0[1] + p1[1]) / 2 + k[1],
            ];
            const pth = () => {
              sx!.beginPath();
              sx!.moveTo(X(OX(Lp[0])), Y(OY(Lp[1])));
              const c1 = q(Lp, Rp, [0, -bulge]);
              sx!.quadraticCurveTo(X(OX(c1[0])), Y(OY(c1[1])), X(OX(Rp[0])), Y(OY(Rp[1])));
              const c2 = q(Rp, B, [-(Rp[0] - B[0]) * 0.12, 0]);
              sx!.quadraticCurveTo(X(OX(c2[0])), Y(OY(c2[1])), X(OX(B[0])), Y(OY(B[1])));
              const c3 = q(B, Lp, [-(Lp[0] - B[0]) * 0.12, 0]);
              sx!.quadraticCurveTo(X(OX(c3[0])), Y(OY(c3[1])), X(OX(Lp[0])), Y(OY(Lp[1])));
            };
            sx!.strokeStyle = lv(0);
            sx!.lineWidth = 8;
            pth();
            sx!.stroke();
            sx!.fillStyle = lv(a);
            pth();
            sx!.fill();
          };
          OF(0.62, [
            [60, 690],
            [1480, 690],
            [1480, 640],
            [1250, 640],
            [1250, 600],
            [200, 600],
            [200, 560],
            [60, 600],
          ]);
          OF(0.62, [
            [150, 600],
            [175, 500],
            [322, 420],
            [492, 420],
            [792, 470],
            [1030, 520],
            [1172, 530],
            [1380, 560],
            [1390, 625],
            [150, 625],
          ]);
          shell(0.62, [78, 355], [322, 382], [218, 545], 8);
          shell(0.62, [280, 275], [492, 330], [392, 580], 10);
          shell(0.62, [795, 440], [1100, 378], [930, 575], 34);
          shell(0.62, [425, 157], [792, 442], [568, 602], 40);
          shell(0.62, [1030, 475], [1172, 505], [1102, 592], 8);
          shell(0.62, [1175, 505], [1415, 468], [1272, 620], 22);
          R(0.24, uMin, uMax, 0, 0.035);
          sx.fillStyle = lv(0);
          for (let i = 0; i < 64; i++) {
            const u = uMin + (((i * 37) % 101) / 101) * (uMax - uMin);
            const v = 0.008 + (i % 3) * 0.009;
            sx.fillRect(X(u), Y(v) - 1, contentW * (0.012 + (i % 4) * 0.006), 2);
          }
          F(0.6, [
            [0.17, 0.016],
            [0.22, 0.016],
            [0.214, 0.04],
            [0.176, 0.04],
          ]);
          R(0.55, 0.182, 0.21, 0.04, 0.064);
          R(0.6, 0.192, 0.198, 0.064, 0.08);
          const d = sx.getImageData(0, 0, W, H);
          const px = d.data;
          for (let i = 0; i < px.length; i += 4) {
            const a = px[i + 3] ? (px[i] * px[i + 3]) / 255 : 0;
            px[i] = px[i + 1] = px[i + 2] = 0;
            px[i + 3] = a;
          }
          sx.putImageData(d, 0, 0);
          sx = main;
          sx.globalAlpha = 1;
          sx.fillStyle = "#000";
          sx.drawImage(oc, 0, 0);
        }
        sx.globalAlpha = 1;
        return sx.getImageData(0, 0, W, H).data;
      };

      const drawSkyline = () => {
        raf = 0;
        if (!ctx) return;
        let moving = false;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        const on: typeof pts = [];
        const off: typeof pts = [];
        for (const p of pts) {
          const d = Math.hypot(p.x - mx, p.y - my);
          const k = d < reach ? 1 - d / reach : 0;
          const e = k * k * (3 - 2 * k);
          const rate = still ? 1 : 0.06 + 0.3 * Math.exp(-Math.hypot(p.x - ox, p.y - oy) / (380 * remScale));
          for (let c = 0; c < 2; c++) {
            const t = c === city ? 1 : 0;
            p.w[c] += (t - p.w[c]) * rate;
            if (Math.abs(t - p.w[c]) > 0.01) moving = true;
          }
          const s = p.s[0] * p.w[0] + p.s[1] * p.w[1];
          const t = (r0 + (s * 1.05 + e * (0.4 + s * 0.65)) * remScale) * p.edge;
          p.r += (t - p.r) * (still ? 1 : 0.14);
          if (Math.abs(t - p.r) > 0.02) moving = true;
          (s > 0.05 ? on : off).push(p);
        }
        for (const [list, fill] of [
          [off, "rgba(40,40,40,.12)"],
          [on, "rgba(38,38,38,.44)"],
        ] as const) {
          ctx.beginPath();
          for (const p of list) {
            ctx.moveTo(p.x + p.r, p.y);
            ctx.arc(p.x, p.y, p.r, 0, 6.2832);
          }
          ctx.fillStyle = fill;
          ctx.fill();
        }
        if (moving && !still) raf = window.requestAnimationFrame(drawSkyline);
      };

      const kick = () => {
        if (!raf) raf = window.requestAnimationFrame(drawSkyline);
      };

      const buildSkyline = () => {
        dpr = Math.min(2, window.devicePixelRatio || 1);
        remScale = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16 || 1;
        step = 4.5 * remScale;
        r0 = 0.32 * remScale;
        reach = 104 * remScale;
        contentW = intro.clientWidth;
        W = cv.clientWidth || contentW;
        H = cv.clientHeight || intro.clientHeight;
        offsetX = (W - contentW) / 2;
        if (!W || !H || !contentW) return;
        cv.width = W * dpr;
        cv.height = H * dpr;
        const A = [paintSkyline(0), paintSkyline(1)];
        pts = [];
        for (let y = step / 2, row = 0; y < H; y += step * 0.866, row++) {
          for (let x = (row % 2 ? step / 2 : 0) + step / 2; x < W; x += step) {
            const i = ((y | 0) * W + (x | 0)) * 4 + 3;
            const u = (x - offsetX) / contentW;
            const su = u - seoulShift;
            const fl =
              (Math.min(1, Math.max(0, (1.02 - su) / 0.42)) * Math.min(1, Math.max(0, (u + 0.4) / 0.4))) ** 1.3;
            const fr =
              (Math.min(1, Math.max(0, (u + 0.1) / 0.4)) * Math.min(1, Math.max(0, (1.4 - u) / 0.4))) ** 1.3;
            const distFromContent = Math.max(0, Math.abs(x - W / 2) - contentW * 0.48);
            const fadeSpan = Math.max(90, offsetX + contentW * 0.04);
            const edge = Math.max(0.15, 1 - distFromContent / fadeSpan);
            pts.push({
              x,
              y,
              s: [((A[0][i] || 0) / 255) * fl, ((A[1][i] || 0) / 255) * fr],
              w: [0, 0],
              r: r0 * edge,
              edge,
            });
          }
        }
        drawSkyline();
      };

      const onPointerMove = (e: PointerEvent) => {
        const b = cv.getBoundingClientRect();
        mx = e.clientX - b.left;
        my = e.clientY - b.top;
        kick();
      };
      const onPointerLeave = () => {
        mx = my = -1e4;
        kick();
      };
      intro.addEventListener("pointermove", onPointerMove);
      intro.addEventListener("pointerleave", onPointerLeave);

      const cityEls = Array.from(intro.querySelectorAll<HTMLElement>("[data-city]"));
      cityEls.forEach(el => {
        const onEnter = () => {
          const b = cv.getBoundingClientRect();
          const r = el.getBoundingClientRect();
          ox = r.left + r.width / 2 - b.left;
          oy = r.top + r.height / 2 - b.top;
          city = el.dataset.city === "seoul" ? 0 : 1;
          kick();
        };
        const onLeave = () => {
          city = -1;
          kick();
        };
        el.addEventListener("pointerenter", onEnter);
        el.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          el.removeEventListener("pointerenter", onEnter);
          el.removeEventListener("pointerleave", onLeave);
        });
      });

      const roSky = new ResizeObserver(buildSkyline);
      roSky.observe(intro);
      roSky.observe(cv);
      window.addEventListener("resize", buildSkyline);
      buildSkyline();
      cleanups.push(() => {
        if (raf) window.cancelAnimationFrame(raf);
        roSky.disconnect();
        intro.removeEventListener("pointermove", onPointerMove);
        intro.removeEventListener("pointerleave", onPointerLeave);
        window.removeEventListener("resize", buildSkyline);
      });
    }

    return () => {
      cleanups.forEach(fn => fn());
    };
  }, []);

  return (
    <section className="intro" id="intro" ref={introRef}>
      <canvas className="dotf" id="dotf" ref={dotfRef} aria-hidden="true" />
      <div className="ix" id="ix" ref={ixRef} />
      <div className="top">
        <div className="who">
          <div className="nm">
            <h1>{profile.name}</h1>
            <span className="rl-w" aria-hidden="true">
              <em>h1 · Newsreader</em>
            </span>
            <span className="rl-c" aria-hidden="true">
              <em className="nmty">46 / 1.05 · −1%</em>
            </span>
            <span className="rl-b" aria-hidden="true">
              <em className="nmsz">432 × 72</em>
            </span>
          </div>
          <p className="does">
            Give me a feature that isn&apos;t fully defined yet. I&apos;ll turn{" "}
            <span className="x" style={{ "--i": 0 } as CSSProperties}>
              &ldquo;something&nbsp;like&hellip;&rdquo;
            </span>{" "}
            <span className="x" style={{ "--i": 1 } as CSSProperties}>
              &ldquo;maybe&nbsp;if&hellip;&rdquo;
            </span>{" "}
            <span className="x" style={{ "--i": 2 } as CSSProperties}>
              &ldquo;TBD&rdquo;
            </span>{" "}
            it into a clear user flow and concrete system behaviour, then build it end to end.
          </p>
          <p className="loc">
            <span className="ttl">{profile.role}</span>
          </p>
          <p className="term" aria-label="npm run build and ship">
            <i />
            <i />
            <i />
            <b>~ $</b>&nbsp;npm run build &amp;&amp; ship
            <u />
          </p>
        </div>

        <div className="photo" id="photo" ref={photoRef}>
          <figure className="mini" data-city="seoul" style={{ "--r": "-5deg" } as CSSProperties}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <rect width="16" height="16" fill="#fbfbfb" />
              {SEOUL_CELLS.map(([cx, cy, r, fill]) => (
                <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={fill} />
              ))}
            </svg>
            <figcaption>Seoul</figcaption>
          </figure>

          <span className="swap" aria-hidden="true">
            <svg viewBox="0 0 32 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 5h26M24 1l5 4" />
              <path d="M29 11H3M8 15l-5-4" />
            </svg>
          </span>

          <figure className="mini" data-city="sydney" style={{ "--r": "4deg" } as CSSProperties}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <rect width="16" height="16" fill="#fbfbfb" />
              {SYDNEY_CELLS.map(([cx, cy, r, fill]) => (
                <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={fill} />
              ))}
            </svg>
            <figcaption>Sydney</figcaption>
          </figure>

          <div className="pola" data-c="me">
            <canvas
              data-src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/me.svg`}
              role="img"
              aria-label="Halftone dot portrait of Minjoo"
            />
            <span>hi, it&apos;s me</span>
          </div>

          <aside className="about" id="about" aria-label="About Minjoo">
            <span className="stk stk-pal" title="design systems" aria-hidden="true">
              <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
                <rect x="5" y="1" width="6" height="1" fill="#3a2c24" />
                <rect x="3" y="2" width="2" height="1" fill="#3a2c24" />
                <rect x="5" y="2" width="6" height="1" fill="#eecb86" />
                <rect x="11" y="2" width="2" height="1" fill="#3a2c24" />
                <rect x="2" y="3" width="1" height="1" fill="#3a2c24" />
                <rect x="3" y="3" width="2" height="1" fill="#eecb86" />
                <rect x="5" y="3" width="2" height="1" fill="#e5483b" />
                <rect x="7" y="3" width="2" height="1" fill="#ddae62" />
                <rect x="9" y="3" width="2" height="1" fill="#fbfaf6" />
                <rect x="11" y="3" width="2" height="1" fill="#ddae62" />
                <rect x="13" y="3" width="1" height="1" fill="#3a2c24" />
                <rect x="1" y="4" width="1" height="1" fill="#3a2c24" />
                <rect x="2" y="4" width="1" height="1" fill="#eecb86" />
                <rect x="3" y="4" width="1" height="1" fill="#ddae62" />
                <rect x="4" y="4" width="3" height="1" fill="#e5483b" />
                <rect x="7" y="4" width="1" height="1" fill="#ddae62" />
                <rect x="8" y="4" width="3" height="1" fill="#fbfaf6" />
                <rect x="11" y="4" width="3" height="1" fill="#ddae62" />
                <rect x="14" y="4" width="1" height="1" fill="#3a2c24" />
                <rect x="1" y="5" width="1" height="1" fill="#3a2c24" />
                <rect x="2" y="5" width="1" height="1" fill="#eecb86" />
                <rect x="3" y="5" width="2" height="1" fill="#ddae62" />
                <rect x="5" y="5" width="1" height="1" fill="#e5483b" />
                <rect x="6" y="5" width="3" height="1" fill="#ddae62" />
                <rect x="9" y="5" width="1" height="1" fill="#fbfaf6" />
                <rect x="10" y="5" width="3" height="1" fill="#ddae62" />
                <rect x="13" y="5" width="1" height="1" fill="#bf8a3e" />
                <rect x="14" y="5" width="1" height="1" fill="#3a2c24" />
                <rect x="0" y="6" width="1" height="1" fill="#3a2c24" />
                <rect x="1" y="6" width="1" height="1" fill="#eecb86" />
                <rect x="2" y="6" width="2" height="1" fill="#4f7df5" />
                <rect x="4" y="6" width="8" height="1" fill="#ddae62" />
                <rect x="12" y="6" width="1" height="1" fill="#bf8a3e" />
                <rect x="13" y="6" width="1" height="1" fill="#3a2c24" />
                <rect x="0" y="7" width="1" height="1" fill="#3a2c24" />
                <rect x="1" y="7" width="1" height="1" fill="#eecb86" />
                <rect x="2" y="7" width="3" height="1" fill="#4f7df5" />
                <rect x="5" y="7" width="6" height="1" fill="#ddae62" />
                <rect x="11" y="7" width="1" height="1" fill="#bf8a3e" />
                <rect x="12" y="7" width="1" height="1" fill="#3a2c24" />
                <rect x="0" y="8" width="1" height="1" fill="#3a2c24" />
                <rect x="1" y="8" width="2" height="1" fill="#ddae62" />
                <rect x="3" y="8" width="1" height="1" fill="#4f7df5" />
                <rect x="4" y="8" width="8" height="1" fill="#ddae62" />
                <rect x="12" y="8" width="1" height="1" fill="#bf8a3e" />
                <rect x="13" y="8" width="1" height="1" fill="#3a2c24" />
                <rect x="0" y="9" width="1" height="1" fill="#3a2c24" />
                <rect x="1" y="9" width="7" height="1" fill="#ddae62" />
                <rect x="8" y="9" width="2" height="1" fill="#3a2c24" />
                <rect x="10" y="9" width="3" height="1" fill="#ddae62" />
                <rect x="13" y="9" width="1" height="1" fill="#bf8a3e" />
                <rect x="14" y="9" width="1" height="1" fill="#3a2c24" />
                <rect x="0" y="10" width="1" height="1" fill="#3a2c24" />
                <rect x="1" y="10" width="3" height="1" fill="#ddae62" />
                <rect x="4" y="10" width="2" height="1" fill="#5fbf4a" />
                <rect x="6" y="10" width="1" height="1" fill="#ddae62" />
                <rect x="7" y="10" width="1" height="1" fill="#3a2c24" />
                <rect x="10" y="10" width="1" height="1" fill="#3a2c24" />
                <rect x="11" y="10" width="2" height="1" fill="#ddae62" />
                <rect x="13" y="10" width="1" height="1" fill="#bf8a3e" />
                <rect x="14" y="10" width="1" height="1" fill="#3a2c24" />
                <rect x="1" y="11" width="1" height="1" fill="#3a2c24" />
                <rect x="2" y="11" width="2" height="1" fill="#ddae62" />
                <rect x="4" y="11" width="3" height="1" fill="#5fbf4a" />
                <rect x="7" y="11" width="1" height="1" fill="#ddae62" />
                <rect x="8" y="11" width="2" height="1" fill="#3a2c24" />
                <rect x="10" y="11" width="2" height="1" fill="#ddae62" />
                <rect x="12" y="11" width="2" height="1" fill="#bf8a3e" />
                <rect x="14" y="11" width="1" height="1" fill="#3a2c24" />
                <rect x="2" y="12" width="1" height="1" fill="#3a2c24" />
                <rect x="3" y="12" width="1" height="1" fill="#bf8a3e" />
                <rect x="4" y="12" width="1" height="1" fill="#ddae62" />
                <rect x="5" y="12" width="1" height="1" fill="#5fbf4a" />
                <rect x="6" y="12" width="4" height="1" fill="#ddae62" />
                <rect x="10" y="12" width="3" height="1" fill="#bf8a3e" />
                <rect x="13" y="12" width="1" height="1" fill="#3a2c24" />
                <rect x="3" y="13" width="2" height="1" fill="#3a2c24" />
                <rect x="5" y="13" width="6" height="1" fill="#bf8a3e" />
                <rect x="11" y="13" width="2" height="1" fill="#3a2c24" />
                <rect x="5" y="14" width="6" height="1" fill="#3a2c24" />
              </svg>
            </span>
            <span className="stk stk-py" title="Python · ML" aria-hidden="true">
              <svg viewBox="0 0 12 12" shapeRendering="crispEdges">
                <rect x="6" y="0" width="3" height="1" fill="#3a2c24" />
                <rect x="5" y="1" width="1" height="1" fill="#3a2c24" />
                <rect x="6" y="1" width="3" height="1" fill="#7fdc5a" />
                <rect x="9" y="1" width="1" height="1" fill="#3a2c24" />
                <rect x="5" y="2" width="1" height="1" fill="#3a2c24" />
                <rect x="6" y="2" width="1" height="1" fill="#7fdc5a" />
                <rect x="7" y="2" width="1" height="1" fill="#151515" />
                <rect x="8" y="2" width="2" height="1" fill="#7fdc5a" />
                <rect x="10" y="2" width="1" height="1" fill="#3a2c24" />
                <rect x="5" y="3" width="1" height="1" fill="#3a2c24" />
                <rect x="6" y="3" width="4" height="1" fill="#7fdc5a" />
                <rect x="10" y="3" width="1" height="1" fill="#3a2c24" />
                <rect x="11" y="3" width="1" height="1" fill="#e5483b" />
                <rect x="4" y="4" width="1" height="1" fill="#3a2c24" />
                <rect x="5" y="4" width="2" height="1" fill="#7fdc5a" />
                <rect x="7" y="4" width="3" height="1" fill="#3a2c24" />
                <rect x="3" y="5" width="1" height="1" fill="#3a2c24" />
                <rect x="4" y="5" width="2" height="1" fill="#7fdc5a" />
                <rect x="6" y="5" width="1" height="1" fill="#3a2c24" />
                <rect x="2" y="6" width="1" height="1" fill="#3a2c24" />
                <rect x="3" y="6" width="2" height="1" fill="#7fdc5a" />
                <rect x="5" y="6" width="1" height="1" fill="#3a2c24" />
                <rect x="8" y="6" width="2" height="1" fill="#3a2c24" />
                <rect x="1" y="7" width="1" height="1" fill="#3a2c24" />
                <rect x="2" y="7" width="2" height="1" fill="#7fdc5a" />
                <rect x="4" y="7" width="1" height="1" fill="#3a2c24" />
                <rect x="7" y="7" width="1" height="1" fill="#3a2c24" />
                <rect x="8" y="7" width="2" height="1" fill="#7fdc5a" />
                <rect x="10" y="7" width="1" height="1" fill="#3a2c24" />
                <rect x="1" y="8" width="1" height="1" fill="#3a2c24" />
                <rect x="2" y="8" width="2" height="1" fill="#7fdc5a" />
                <rect x="4" y="8" width="3" height="1" fill="#3a2c24" />
                <rect x="7" y="8" width="2" height="1" fill="#7fdc5a" />
                <rect x="9" y="8" width="1" height="1" fill="#3a2c24" />
                <rect x="2" y="9" width="1" height="1" fill="#3a2c24" />
                <rect x="3" y="9" width="5" height="1" fill="#7fdc5a" />
                <rect x="8" y="9" width="1" height="1" fill="#3a2c24" />
                <rect x="3" y="10" width="5" height="1" fill="#3a2c24" />
              </svg>
            </span>
            <h2>About Minjoo</h2>
            <p>
              Minjoo is a software engineer working between{" "}
              <span className="cw" data-city="seoul">
                Seoul
              </span>{" "}
              and{" "}
              <span className="cw" data-city="sydney">
                Sydney
              </span>
              , building across full-stack, data and ML.
            </p>
            <p>
              Previously shipped products and design systems at startups, with roots in computer science and industrial
              design.
            </p>
            <p>Most at home turning complex systems into fast, reliable tools that feel simple to use.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
