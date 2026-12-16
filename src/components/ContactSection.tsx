"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { profile } from "@/content/profile";

export function ContactSection() {
  const [sydneyTime, setSydneyTime] = useState("--:--");

  useEffect(() => {
    const tick = () => {
      setSydneyTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Australia/Sydney",
        }).format(new Date()),
      );
    };
    tick();
    const timer = window.setInterval(tick, 20000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="sec contact" id="contact" aria-labelledby="contact-title">
      <h2 className="big" id="contact-title">
        Got a fuzzy feature?
      </h2>
      <p className="sub">Open to software engineering roles in {profile.location}.</p>
      <nav className="links2c" aria-label="Contact links">
        <a
          className="lk"
          href={`mailto:${profile.email}`}
          style={{ "--r": "-6deg" } as CSSProperties}
        >
          <span className="ic">
            <svg viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
              <rect x="0" y="2" width="12" height="8" fill="#151515" />
              <rect x="1" y="3" width="10" height="6" fill="#fff" />
              <rect x="1" y="3" width="1" height="1" fill="#cf3a2c" />
              <rect x="2" y="4" width="1" height="1" fill="#cf3a2c" />
              <rect x="3" y="5" width="1" height="1" fill="#cf3a2c" />
              <rect x="4" y="6" width="1" height="1" fill="#cf3a2c" />
              <rect x="5" y="7" width="2" height="1" fill="#cf3a2c" />
              <rect x="7" y="6" width="1" height="1" fill="#cf3a2c" />
              <rect x="8" y="5" width="1" height="1" fill="#cf3a2c" />
              <rect x="9" y="4" width="1" height="1" fill="#cf3a2c" />
              <rect x="10" y="3" width="1" height="1" fill="#cf3a2c" />
            </svg>
          </span>
          <span className="lb">
            Email
          </span>
        </a>

        <a
          className="lk"
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          style={{ "--r": "4deg" } as CSSProperties}
        >
          <span className="ic">
            <svg viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
              <rect x="1" y="1" width="10" height="10" fill="#0a66c2" />
              <rect x="3" y="3" width="2" height="1" fill="#fff" />
              <rect x="3" y="5" width="2" height="4" fill="#fff" />
              <rect x="6" y="5" width="1" height="4" fill="#fff" />
              <rect x="7" y="5" width="2" height="1" fill="#fff" />
              <rect x="8" y="6" width="1" height="3" fill="#fff" />
            </svg>
          </span>
          <span className="lb">
            LinkedIn
          </span>
        </a>

        <a
          className="lk"
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          style={{ "--r": "-3deg" } as CSSProperties}
        >
          <span className="ic">
            <svg viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
              <rect x="0" y="1" width="12" height="10" fill="#151515" />
              <rect x="0" y="1" width="12" height="2" fill="#3a3a3a" />
              <rect x="1" y="1" width="1" height="1" fill="#ff5f57" />
              <rect x="3" y="1" width="1" height="1" fill="#febc2e" />
              <rect x="5" y="1" width="1" height="1" fill="#28c840" />
              <rect x="2" y="5" width="1" height="1" fill="#d4ff3a" />
              <rect x="3" y="6" width="1" height="1" fill="#d4ff3a" />
              <rect x="2" y="7" width="1" height="1" fill="#d4ff3a" />
              <rect x="5" y="8" width="4" height="1" fill="#d4ff3a" />
            </svg>
          </span>
          <span className="lb">
            GitHub
          </span>
        </a>
      </nav>
      <p className="clock">
        <b id="tSyd">{sydneyTime}</b>in Sydney
      </p>
    </section>
  );
}
