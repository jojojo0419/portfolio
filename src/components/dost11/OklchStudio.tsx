"use client";

import { useState } from "react";
import { THEME_DATA, type ThemeKey } from "./designSystemData";

export function OklchStudio({ showPreviewStrip = true }: { showPreviewStrip?: boolean }) {
  const [activeTheme, setActiveTheme] = useState<ThemeKey>("dost11-light");
  const theme = THEME_DATA[activeTheme];
  const base100 = theme.surfaces[0].value;
  const base200 = theme.surfaces[1].value;
  const base300 = theme.surfaces[2].value;
  const baseContent = theme.surfaces[3].value;
  const primary = theme.semantic[0];
  const secondary = theme.semantic[1];
  const neutral = theme.semantic[3];
  const success = theme.semantic[5];
  const warning = theme.semantic[6];

  return (
    <div
      className="ds-studio"
      style={{
        background: base100,
        color: baseContent,
        borderColor: neutral.value,
        colorScheme: theme.colorScheme,
      }}
    >
      <div className="ds-studio-bar" style={{ background: base200, borderColor: neutral.value }}>
        <div className="ds-studio-bar-meta">
          <span className="ds-mono">{theme.colorScheme === "light" ? "Light theme" : "Dark theme"}</span>
          <span className="ds-mono">color-scheme: {theme.colorScheme}</span>
        </div>
        <div className="ds-switch" role="group" aria-label="Preview DOST11 theme">
          <button
            type="button"
            className={activeTheme === "dost11-light" ? "is-on" : ""}
            onClick={() => setActiveTheme("dost11-light")}
            aria-pressed={activeTheme === "dost11-light"}
          >
            Light
          </button>
          <button
            type="button"
            className={activeTheme === "dost11-dark" ? "is-on" : ""}
            onClick={() => setActiveTheme("dost11-dark")}
            aria-pressed={activeTheme === "dost11-dark"}
          >
            Dark
          </button>
        </div>
      </div>

      <div className="ds-studio-grid">
        <div className="ds-tokens-col">
          <p className="ds-col-lbl" style={{ color: baseContent }}>
            Base surface elevation (hand-tuned 1:1)
          </p>
          <div className="ds-surface-stack">
            {theme.surfaces.map(s => (
              <div
                key={s.token}
                className="ds-swatch-row"
                style={{
                  background: s.value,
                  color: s.textOnColor,
                  borderColor: neutral.value,
                }}
              >
                <span className="ds-sw-name">
                  <b>{s.token.replace("--color-", "")}</b>
                  <em>{s.role}</em>
                </span>
                <code className="ds-sw-val">{s.value}</code>
              </div>
            ))}
          </div>

          <p className="ds-col-lbl" style={{ color: baseContent, marginTop: "1rem" }}>
            Brand &amp; semantic roles
          </p>
          <div className="ds-sem-grid">
            {theme.semantic.map(s => (
              <div
                key={s.token}
                className="ds-sem-chip"
                style={{
                  background: s.value,
                  color: s.textOnColor,
                }}
              >
                <b>{s.token}</b>
                <span>{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="ds-code-col">
          <div className="ds-code-head">
            <span>Token map</span>
            <em>{theme.colorScheme === "light" ? "Light" : "Dark"}</em>
          </div>
          <pre className="ds-code-pre">
            <code>
              {theme.codeLines.map((line, idx) =>
                line.raw ? (
                  <span className="ds-cl" key={idx}>
                    <span className="ds-cl-raw">{line.raw}</span>
                  </span>
                ) : (
                  <span className="ds-cl" key={idx}>
                    {"  "}
                    <span className="ds-cl-p">{line.prop}</span>
                    <span className="ds-cl-raw">: </span>
                    {line.swatch && (
                      <i className="ds-cl-dot" style={{ background: line.swatch }} aria-hidden="true" />
                    )}
                    <span className="ds-cl-v">{line.val}</span>
                    <span className="ds-cl-raw">;</span>
                  </span>
                ),
              )}
            </code>
          </pre>
        </div>
      </div>

      {showPreviewStrip && (
        <div
          className="ds-preview-strip"
          style={{
            background: base200,
            borderColor: neutral.value,
          }}
        >
          <div className="ds-pv-group" style={{ background: base100, borderColor: neutral.value }}>
            <span className="ds-pv-tag">Buttons</span>
            <div className="ds-pv-btns">
              <span className="ds-pv-btn" style={{ background: primary.value, color: primary.textOnColor }}>
                Export clip
              </span>
              <span className="ds-pv-btn is-outline" style={{ borderColor: neutral.value, color: baseContent }}>
                Edit transcript
              </span>
              <span className="ds-pv-btn" style={{ background: secondary.value, color: secondary.textOnColor }}>
                AI summary
              </span>
            </div>
          </div>

          <div className="ds-pv-group" style={{ background: base100, borderColor: neutral.value }}>
            <span className="ds-pv-tag">Search and status · {theme.statusOpacity} tint</span>
            <div
              className="ds-pv-input"
              style={{
                background: base300,
                borderColor: neutral.value,
                color: baseContent,
              }}
            >
              <span>Search scenes…</span>
              <span className="ds-pv-kbd" style={{ borderColor: neutral.value }}>
                ⌘K
              </span>
            </div>
            <div className="ds-pv-badges">
              <span
                className="ds-pv-status"
                style={{
                  background: `color-mix(in oklch, ${success.value} ${theme.statusOpacity}, transparent)`,
                  borderColor: success.value,
                  color: activeTheme === "dost11-light" ? "#08633e" : "#ecfdf5",
                }}
              >
                ● Transcribed
              </span>
              <span
                className="ds-pv-status"
                style={{
                  background: `color-mix(in oklch, ${warning.value} ${theme.statusOpacity}, transparent)`,
                  borderColor: warning.value,
                  color: activeTheme === "dost11-light" ? "#705300" : "#1f1800",
                }}
              >
                ◐ Processing
              </span>
            </div>
          </div>

          <div className="ds-pv-group" style={{ background: base100, borderColor: neutral.value }}>
            <span className="ds-pv-tag">Loading and transcript</span>
            <div className="ds-pv-skel">
              <span
                className="ds-skel-bar"
                style={{
                  background: `linear-gradient(90deg, ${theme.skeleton.base}, ${theme.skeleton.highlight}, ${theme.skeleton.base})`,
                  width: "76%",
                }}
              />
              <span
                className="ds-skel-bar"
                style={{
                  background: `linear-gradient(90deg, ${theme.skeleton.base}, ${theme.skeleton.highlight}, ${theme.skeleton.base})`,
                  width: "52%",
                }}
              />
            </div>
            <div className="ds-pv-hl" style={{ color: baseContent }}>
              <span>Speaker 01</span>
              <mark
                style={{
                  background: theme.transcriptHighlight.bg,
                  borderColor: theme.transcriptHighlight.border,
                  color: theme.transcriptHighlight.text,
                }}
              >
                &ldquo;Cut intro after this beat.&rdquo;
              </mark>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
