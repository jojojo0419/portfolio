"use client";

import { useEffect, useRef } from "react";
import { profile } from "@/content/profile";

const PEN_PATH = "M8 22C6 8 40 3 62 4s34 6 32 17-26 16-50 15S4 30 10 16 52 2 70 5";

const navItems = [
  { href: "#intro", section: "intro", label: "Intro" },
  { href: "#dost11", section: "dost11", label: "Work" },
  { href: "#side", section: "side", label: "Contributions" },
  { href: "#contact", section: "contact", label: "Contact" },
];

export function Nav() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;
    const navLinks = Array.from(navEl.querySelectorAll<HTMLAnchorElement>(".links .pill"));
    const ids = ["intro", "dost11", "scanscam", "side", "contact"] as const;
    const map: Record<(typeof ids)[number], string> = {
      intro: "intro",
      dost11: "dost11",
      scanscam: "dost11",
      side: "side",
      contact: "contact",
    };

    const spy = () => {
      const mid = window.innerHeight * 0.4;
      let cur: (typeof ids)[number] = "intro";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= mid) cur = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        cur = "contact";
      }
      navLinks.forEach(a => {
        a.setAttribute("aria-current", a.dataset.s === map[cur] ? "true" : "false");
      });
    };

    window.addEventListener("scroll", spy, { passive: true });
    window.addEventListener("resize", spy);
    spy();

    return () => {
      window.removeEventListener("scroll", spy);
      window.removeEventListener("resize", spy);
    };
  }, []);

  return (
    <nav ref={navRef} className="nav" aria-label="Sections">
      <a className="pill me" href="#intro">
        {profile.name}
      </a>
      <div className="links">
        {navItems.map(item => (
          <a key={item.section} className="pill" href={item.href} data-s={item.section}>
            {item.label}
            <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength={100} d={PEN_PATH} />
            </svg>
          </a>
        ))}
      </div>
    </nav>
  );
}
