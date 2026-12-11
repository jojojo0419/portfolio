import { ShowNote } from "@/components/ShowNote";

export function Dost11Section() {
  return (
    <section id="dost11" className="case-study case-section" aria-labelledby="dost11-title">
      <header className="case-header">
        <h2 id="dost11-title">DOST11 · Interactive Onboarding &amp; Design System</h2>
        <p className="muted">
          AI video editing product · Industry project · <span className="ph">[Role title]</span> ·{" "}
          <span className="ph">[Period]</span> ·{" "}
          <span className="ph">[Stack, e.g. React, Tailwind CSS, daisyUI]</span>
        </p>
      </header>

      <div className="case-block">
        <h3>01 · The problem</h3>
        <p>
          New users started from a search screen before they ever touched the editor. Usage data showed a large share
          of them dropped off in that first step, so they never experienced what the product actually does.
        </p>
        <p>
          <span className="ph">[Analytics tool]</span> ·{" "}
          <span className="ph">[Drop-off at search step: __% of new users, period __]</span>
        </p>
        <ShowNote>Old flow: Sign up → Search → (drop-off) → Editor. Simple step diagram with the drop-off point marked.</ShowNote>
      </div>

      <div className="case-block">
        <h3>02 · My role</h3>
        <ul>
          <li>Implemented the interactive demo and the in-editor guided tour.</li>
          <li>Built the design system on top of daisyUI, including light/dark themes and dark mode.</li>
        </ul>
        <p>
          <span className="ph">
            [Scope: what I owned alone vs. with whom (design / PM / backend). e.g. &quot;Sole frontend engineer on
            onboarding; worked with 1 designer&quot;]
          </span>
        </p>
      </div>

      <div className="case-block">
        <h3>03 · Key decisions &amp; implementation</h3>

        <div className="decision-item">
          <h4>Decision 1 — Let users edit before they search</h4>
          <p>
            Instead of asking new users to find content first, the first screen became an interactive demo where they
            can try core editing actions directly.
          </p>
          <p>
            Demo lets users try: <span className="ph">[e.g. trim, AI captions, ___]</span>
          </p>
          <ShowNote>Side by side: old search entry screen vs. new demo entry screen.</ShowNote>
        </div>

        <div className="decision-item">
          <h4>Decision 2 — Teach inside the real editor, not in a separate tutorial</h4>
          <p>
            Once users reach the actual editor, a guided tour points out the controls they need for a first result.
          </p>
          <p>
            <span className="ph">[Number of tour steps]</span> ·{" "}
            <span className="ph">[Trigger: first visit only? skippable? resumable?]</span> ·{" "}
            <span className="ph">[Library or custom implementation]</span>
          </p>
        </div>

        <div className="decision-item">
          <h4>Where each piece sits in the first-use flow</h4>
          <pre className="flow-diagram">
            {`Before:  Sign up → Search → ✕ drop-off → Editor

After:   Sign up → [Interactive demo] → Editor + [Guided tour] → `}
            <span className="ph">[First export / activation event]</span>
            {`
                   ↑ try editing first      ↑ learn the real UI`}
          </pre>
          <ShowNote>Short screen recording / GIF of the demo → editor → tour transition.</ShowNote>
        </div>

        <div className="decision-item">
          <h4>Design system — what I built</h4>
          <p>
            I studied how daisyUI structures its components and themes, then customised the colour system to fit the
            product and set up light and dark themes. This is also how dark mode was introduced to the product.
          </p>
          <ul>
            <li>
              Colour tokens: <span className="ph">[__ semantic tokens, e.g. primary / surface / content / state colours]</span>
            </li>
            <li>
              Themes: light + dark, switched via <span className="ph">[e.g. data-theme attribute / system preference]</span>
            </li>
            <li>
              Components covered: <span className="ph">[__ components / list]</span>
            </li>
            <li>
              Adoption: <span className="ph">[__ of __ screens migrated]</span>
            </li>
          </ul>
          <p>
            <span className="ph">[What I implemented myself vs. what came from daisyUI defaults or other team members]</span>
          </p>
          <ShowNote>The same component (e.g. editor toolbar or card) in light and dark mode, side by side. Optional: token table.</ShowNote>
        </div>
      </div>

      <div className="case-block">
        <h3>04 · What I verified</h3>
        <ul>
          <li>
            Onboarding: <span className="ph">[Drop-off before → after, measured with ___ over ___, n = ___]</span>
          </li>
          <li>
            Design system: <span className="ph">[e.g. dark mode shipped on __; __ screens using shared tokens]</span>
          </li>
        </ul>
        <p className="muted small-note">
          If numbers can&apos;t be confirmed, state what was shipped and how it was checked instead (e.g. internal testing,
          qualitative feedback).
        </p>
      </div>
    </section>
  );
}
