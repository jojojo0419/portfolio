"use client";

import { useEffect } from "react";

export function InteractiveEffects() {
  useEffect(() => {
    /* highlighter cursor only over #dost11 and #scanscam */
    let mx = -1;
    let my = -1;
    let hq = 0;

    const hlCheck = () => {
      hq = 0;
      const el = mx < 0 ? null : document.elementFromPoint(mx, my);
      document.documentElement.classList.toggle("hlc", !!(el && el.closest("#dost11,#scanscam")));
    };

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      hlCheck();
    };
    const onScroll = () => {
      if (!hq) hq = window.requestAnimationFrame(hlCheck);
    };
    const onMouseLeave = () => {
      mx = -1;
      hlCheck();
    };

    const onMouseUp = () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || !sel.rangeCount) return;
      const r = sel.getRangeAt(0);
      const container = r.commonAncestorContainer;
      const host =
        container instanceof Element ? container : container.parentElement;
      if (!host || !host.closest("#dost11,#scanscam") || host.closest("button,a,.nav,canvas,input,textarea")) {
        return;
      }

      const texts: Text[] = [];
      const root = container.nodeType === Node.TEXT_NODE ? container.parentNode : container;
      if (!root) return;
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) {
        const n = w.currentNode as Text;
        if (r.intersectsNode(n) && n.textContent?.trim() && !n.parentElement?.closest("button,a,.nav,mark.hl")) {
          texts.push(n);
        }
      }

      texts.forEach(n => {
        const a = n === r.startContainer ? r.startOffset : 0;
        const b = n === r.endContainer ? r.endOffset : n.length;
        if (b <= a) return;
        const part = n.splitText(a);
        part.splitText(b - a);
        const m = document.createElement("mark");
        m.className = "hl";
        part.parentNode?.insertBefore(m, part);
        m.appendChild(part);
      });
      sel.removeAllRanges();
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const m = target?.closest("mark.hl");
      const sel = window.getSelection();
      if (!m || !sel?.isCollapsed) return;
      const all = Array.from(document.querySelectorAll("mark.hl"));
      const gap = (a: Element, b: Element) => {
        const r = document.createRange();
        r.setStartAfter(a);
        r.setEndBefore(b);
        return r.toString().trim() === "";
      };
      const i = all.indexOf(m);
      let lo = i;
      let hi = i;
      while (lo > 0 && gap(all[lo - 1], all[lo])) lo--;
      while (hi < all.length - 1 && gap(all[hi], all[hi + 1])) hi++;
      all.slice(lo, hi + 1).forEach(k => {
        const p = k.parentNode;
        k.replaceWith(...Array.from(k.childNodes));
        p?.normalize();
      });
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseup", onMouseUp);
    document.addEventListener("click", onClick);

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
      if (hq) window.cancelAnimationFrame(hq);
      document.documentElement.classList.remove("hlc");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("click", onClick);
      window.removeEventListener("resize", placePcs);
      createdSvgs.forEach(s => s.remove());
    };
  }, []);

  return null;
}
