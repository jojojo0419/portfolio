"use client";

import { useEffect } from "react";

export function InteractiveEffects() {
  useEffect(() => {
    /* in-project callouts (.pco) */
    const ns = "http://www.w3.org/2000/svg";
    const createdSvgs: SVGSVGElement[] = [];
    const pcs = Array.from(document.querySelectorAll<HTMLElement>(".pco")).map(c => {
      const w = c.parentElement as HTMLElement;
      let svg = w.querySelector<SVGSVGElement>(":scope > svg.pcl");
      if (!svg) {
        svg = document.createElementNS(ns, "svg");
        svg.setAttribute("class", "pcl");
        svg.setAttribute("aria-hidden", "true");
        w.appendChild(svg);
        createdSvgs.push(svg);
      }
      const ds = (c.dataset.d ?? "").split(";").map(p => p.split(",").map(Number));
      const els = ds.map(() => {
        const pl = document.createElementNS(ns, "polyline");
        const ci = document.createElementNS(ns, "circle");
        ci.setAttribute("r", "3.5");
        svg!.append(pl, ci);
        return [pl, ci] as const;
      });
      return { c, w, ds, els };
    });

    const placePcs = () => {
      pcs.forEach(({ c, w, ds, els }) => {
        const W = w.clientWidth;
        const H = w.clientHeight;
        const [lxp, lyp] = (c.dataset.l ?? "0,0").split(",").map(Number);
        const a = c.dataset.a;
        const lx = (W * lxp) / 100;
        const ly = (H * lyp) / 100;
        ds.forEach(([xp, yp], i) => {
          const x = (W * xp) / 100;
          const y = (H * yp) / 100;
          const dx = lx - x;
          const dy = ly - y;
          const leg = Math.min(Math.abs(dx), Math.abs(dy));
          const ex = x + Math.sign(dx) * leg;
          const ey = y + Math.sign(dy) * leg;
          const [pl, ci] = els[i];
          pl.setAttribute("points", `${x},${y} ${ex},${ey} ${lx},${ly}`);
          ci.setAttribute("cx", String(x));
          ci.setAttribute("cy", String(y));
        });
        c.style.left = `${lx}px`;
        c.style.top = `${ly}px`;
        c.style.transform =
          a === "l" ? "translate(-100%,-50%)" : a === "c" ? "translate(-50%,-50%)" : "translate(0,-50%)";
      });
    };

    placePcs();
    window.addEventListener("resize", placePcs);
    document.fonts?.ready.then(placePcs);

    return () => {
      window.removeEventListener("resize", placePcs);
      createdSvgs.forEach(s => s.remove());
    };
  }, []);

  return null;
}
