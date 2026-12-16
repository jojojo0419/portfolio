import { BrokenUiFixesGrid } from "./BrokenUiFixesGrid";
import { OklchStudio } from "./OklchStudio";

export function DesignSystemDeepDive() {
  return (
    <>
      {/* Block 1: Solving Fragmentation (Before -> After) */}
      <div className="ds-block">
        <div className="ds-bhead">
          <p className="ds-eyebrow">01 · Solving Fragmentation</p>
          <h3>From hardcoded grays and ad-hoc primitives to semantic tokens</h3>
          <p className="ds-lead">
            Instead of maintaining a separate Figma handoff, I standardised the UI directly in CSS layers and pushed
            every view onto role-based tokens and shared primitives.
          </p>
        </div>

        <div className="ds-diff">
          <div className="ds-diff-col is-old">
            <div className="ds-diff-top">
              <span className="ds-badge-old">Before · fragmented</span>
              <span className="ds-file">Pages, templates, loose icons</span>
            </div>
            <ul className="ds-spec-list">
              <li>
                <b>Hardcoded colours:</b> mixed <code>bg-gray-100</code>, <code>text-gray-500</code>, and hex values (
                <code>#111a2b</code>, <code>#6b2dff</code>) locked to a light-only canvas.
              </li>
              <li>
                <b>Drifting primitives:</b> buttons, inputs, and modals sized per page; the same chevron and trash
                icons saved more than once and scattered across views.
              </li>
              <li>
                <b>No focus or surface contract:</b> nested inputs showed double rings, and the email styles had drifted
                away from the product UI.
              </li>
            </ul>
          </div>

          <div className="ds-diff-col is-new">
            <div className="ds-diff-top">
              <span className="ds-badge-new">After · systemised</span>
              <span className="ds-file">Shared tokens and components</span>
            </div>
            <ul className="ds-spec-list">
              <li>
                <b>20 OKLCH semantic tokens / theme:</b> <code>base-100/200/300/content</code>, brand roles, and status
                tokens paired with 11-step <code>@theme</code> scales.
              </li>
              <li>
                <b>Unified component scale:</b> four button sizes from 24–48px, square and circle variants, filled
                inputs, shared modals, and one icon set across <b>89 files</b>.
              </li>
              <li>
                <b>Explicit interaction &amp; contrast rules:</b> one focus ring on the wrapper, visible keyboard
                outlines, and light (20%) / dark (80%) state opacity rules.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Block 2: Live Theme Studio */}
      <div className="ds-block">
        <div className="ds-bhead">
          <p className="ds-eyebrow">02 · Hand-Tuned OKLCH Themes</p>
          <h3>Live token &amp; dark-mode spec (1:1 surface pairing)</h3>
          <p className="ds-lead">
            Toggle between the light and dark palettes. Base surfaces in dark mode shift to a cool deep slate so
            layered panels stay distinct without pure-black glare.
          </p>
        </div>

        <OklchStudio showPreviewStrip />
      </div>

      {/* Block 3: How Dark Mode Propagates + Ownership Split */}
      <div className="ds-block">
        <div className="ds-bhead">
          <p className="ds-eyebrow">03 · Dark Mode Architecture &amp; Rollout</p>
          <h3>One theme controller driving Rails, React, and third-party libraries</h3>
        </div>

        <div className="ds-arch">
          <div className="ds-arch-src">
            <span className="ds-arch-tag">Theme switch</span>
            <b>3-mode state</b>
            <p>
              Remembers the last choice, follows the system setting when asked, and tells every screen which theme is
              on.
            </p>
          </div>

          <div className="ds-arch-arrow" aria-hidden="true">
            →
          </div>

          <div className="ds-arch-targets">
            <div className="ds-arch-node">
              <b>CSS Tokens · ERB &amp; React</b>
              <span>
                Shared OKLCH variables switch all <b>260+</b> views and components instantly.
              </span>
            </div>
            <div className="ds-arch-node">
              <b>React Skeletons · MutationObserver</b>
              <span>
                Loading placeholders watch the theme and swap to the matching OKLCH colours.
              </span>
            </div>
            <div className="ds-arch-node">
              <b>Transcript highlights</b>
              <span>10 speaker colours each have a light version and a dark version.</span>
            </div>
          </div>
        </div>

        <div className="ds-rollout">
          <div>
            <b>Owned solo</b>
            <span>
              Tailwind v3→v4 &amp; daisyUI v5 upgrade, hand-tuned light/dark OKLCH &amp; base tokens, Notion style
              guide, and button/icon/modal unification across 89 files.
            </span>
          </div>
          <div>
            <b>Shared with dev team</b>
            <span>
              Co-authored the colour audit and migration rules, migrated 80+ views, and adapted landing and form screens
              for dark mode.
            </span>
          </div>
        </div>
      </div>

      {/* Block 4: Visual Broken UI Fixes */}
      <div className="ds-block">
        <div className="ds-bhead">
          <p className="ds-eyebrow">04 · Broken UI Fixes</p>
          <h3>Real light-mode &amp; layout consistency fixes</h3>
          <p className="ds-lead">
            Auditing the live UI across 89+ views exposed overlapping button overrides, nested focus rings, cramped modal
            controls, and low-contrast semantic tokens. Each case was fixed at the CSS or shared partial level.
          </p>
        </div>

        <BrokenUiFixesGrid />
      </div>

      {/* Block 5: AI-Assisted, Domain-by-Domain Migration */}
      <div className="ds-block">
        <div className="ds-bhead">
          <p className="ds-eyebrow">05 · AI-Assisted Domain Rollout</p>
          <h3>Splitting 666+ hardcoded styles by domain so agents migrated reliably</h3>
          <p className="ds-lead">
            Rather than running a blind global replace, I documented the codebase audit and token rules first, then used
            AI coding agents (Claude + Copilot review) to migrate one domain at a time with Light/Dark QA per slice.
          </p>
        </div>

        <div className="ds-mig-flow">
          <div className="ds-mig-step">
            <span className="ds-mig-num">Step 1 · Audit</span>
            <b>Quantified 3 conflicting systems</b>
            <p>
              Mapped where colour names collided, such as primary and secondary, and located <b>666</b> hardcoded gray
              usages in views plus <b>9</b> in CSS.
            </p>
          </div>

          <div className="ds-mig-step">
            <span className="ds-mig-num">Step 2 · Agent Spec</span>
            <b>Codified decision rules in docs</b>
            <p>
              Wrote the token table and a <b>solid colour or /50 opacity</b> rule so each migration choice stayed
              consistent.
            </p>
          </div>

          <div className="ds-mig-step">
            <span className="ds-mig-num">Step 3 · Domain Slices</span>
            <b>Migrated &amp; QA&apos;d by route</b>
            <ul className="ds-domain-list">
              <li>
                <b>Editor &amp; transcript</b> — playback, action bar, and speaker list
              </li>
              <li>
                <b>Library &amp; credits</b> — video list, search, and billing
              </li>
              <li>
                <b>Auth, teams &amp; modals</b> — sign-in, team switcher, and dialogs
              </li>
              <li>
                <b>Shared pieces</b> — buttons, icons, and modals across 89 files
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
