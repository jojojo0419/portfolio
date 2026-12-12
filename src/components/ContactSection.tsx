"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { profile } from "@/content/profile";

const PEN_PATH = "M8 22C6 8 40 3 62 4s34 6 32 17-26 16-50 15S4 30 10 16 52 2 70 5";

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

  const resumeHref = profile.resumeAvailable
    ? `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/resume.pdf`
    : "#contact";

  return (
    <section className="sec contact" id="contact" aria-labelledby="contact-title">
      <h2 className="big" id="contact-title">
        Got a fuzzy feature?
      </h2>
      <p className="sub">
        Open to software engineering roles in {profile.location}.{" "}
        <span className="ph">{profile.workRights}</span>
      </p>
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
            <svg className="pen" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength={100} d={PEN_PATH} />
            </svg>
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
            <svg className="pen" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength={100} d={PEN_PATH} />
            </svg>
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
            <svg className="pen" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength={100} d={PEN_PATH} />
            </svg>
          </span>
        </a>

        <a
          className="lk"
          href={resumeHref}
          target={profile.resumeAvailable ? "_blank" : undefined}
          rel={profile.resumeAvailable ? "noopener noreferrer" : undefined}
          style={{ "--r": "7deg" } as CSSProperties}
        >
          <span className="ic">
            <svg viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
              <rect x="2" y="0" width="6" height="12" fill="#151515" />
              <rect x="8" y="2" width="2" height="10" fill="#151515" />
              <rect x="8" y="0" width="1" height="1" fill="#151515" />
              <rect x="9" y="1" width="1" height="1" fill="#151515" />
              <rect x="3" y="1" width="5" height="10" fill="#fff" />
              <rect x="8" y="3" width="1" height="8" fill="#fff" />
              <rect x="7" y="1" width="1" height="2" fill="#e7e3da" />
              <rect x="8" y="2" width="1" height="1" fill="#e7e3da" />
              <rect x="4" y="3" width="2" height="1" fill="#cf3a2c" />
              <rect x="4" y="5" width="4" height="1" fill="#9a9a9a" />
              <rect x="4" y="7" width="4" height="1" fill="#9a9a9a" />
              <rect x="4" y="9" width="3" height="1" fill="#9a9a9a" />
            </svg>
          </span>
          <span className="lb">
            {profile.resumeAvailable ? "Résumé" : "Résumé (soon)"}
            <svg className="pen" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength={100} d={PEN_PATH} />
            </svg>
          </span>
        </a>
      </nav>
      <p className="clock">
        <b id="tSyd">{sydneyTime}</b>in Sydney
      </p>
    </section>
  );
}
