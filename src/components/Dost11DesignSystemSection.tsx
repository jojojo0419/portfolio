import Link from "next/link";

export function Dost11DesignSystemSection() {
  return (
    <section className="sec" id="dost11" aria-labelledby="dost11-ds-title">
      <div className="phead">
        <p className="num">Project 01 · Design System</p>
        <h2 className="big" id="dost11-ds-title">
          DOST11 · Design System &amp; Dark Mode
        </h2>
        <ul className="tags">
          <li>AI video editing product</li>
          <li>Software Engineer</li>
          <li>Nov – Dec 2025 (1 month)</li>
          <li>Rails · React · Tailwind v4 · daisyUI v5</li>
        </ul>
      </div>

      <div className="steps">
        <div className="step">
          <h3>
            <b>01</b>The problem
          </h3>
          <div>
            <p>
              No designer, no shared spec. Over time the UI had drifted into <b>666 hardcoded grays</b>, buttons sized
              page by page, and the same chevron saved twice under different names. And no dark mode, in an app people
              edit video in for hours.
            </p>
          </div>
        </div>

        <div className="step">
          <h3>
            <b>02</b>My role
          </h3>
          <div>
            <table className="who">
              <thead>
                <tr>
                  <th>Me</th>
                  <th>Dev team</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Moved the stack to Tailwind v4 + daisyUI v5</td>
                  <td>Colour audit &amp; migration plan</td>
                </tr>
                <tr>
                  <td>Tuned the light &amp; dark palettes by hand, in code</td>
                  <td>Migrated 80+ views, one route at a time</td>
                </tr>
                <tr>
                  <td>Built the theme switch (Light / Dark / System)</td>
                  <td>Dark mode for landing &amp; forms</td>
                </tr>
                <tr>
                  <td>Unified buttons, inputs, modals &amp; icons (89 files)</td>
                  <td>QA in both themes</td>
                </tr>
              </tbody>
            </table>
            <p className="note">
              No Figma file to hand off from. Figma was for quick sketches; everything else was decided in code.
            </p>
          </div>
        </div>

        <div className="step">
          <h3>
            <b>03</b>Key work &amp; fixes
          </h3>
          <div>
            <h4>One switch, every layer</h4>
            <p>
              Flip the theme and everything follows: the CSS, React loading skeletons, even the transcript&apos;s speaker
              highlights. No reload.
            </p>
            <div className="ds-sync-box">
              <div className="ds-sync-src">
                <code>Theme switch</code>
                <span>Remembers your choice, follows the OS, and tells the rest of the app.</span>
              </div>
              <div className="ds-sync-targets">
                <div className="ds-sync-cell">
                  <b>Shared colours</b>
                  <code>Tokens</code>
                  <span>260+ views switch through shared variables.</span>
                </div>
                <div className="ds-sync-cell">
                  <b>Skeleton loaders</b>
                  <code>React</code>
                  <span>Loading states watch the theme and recolour.</span>
                </div>
                <div className="ds-sync-cell">
                  <b>Speaker highlights</b>
                  <code>Transcript</code>
                  <span>10 speaker colours, each with a dark version.</span>
                </div>
              </div>
            </div>

            <h4>Small things that were quietly broken</h4>
            <p>
              Buttons that couldn&apos;t agree on a height, two focus rings at once, a close target you had to aim for,
              and status colours that washed out. The before/after examples are on the case study.
            </p>

            <h4>Migrating 666 grays without breaking things</h4>
            <p>
              Find-and-replace would have been fast and wrong. So I wrote the rules down first, then had AI agents
              migrate one area at a time while we checked each one in both themes.
            </p>
            <div className="ds-phases">
              <div className="ds-phase">
                <span>01 · Audit</span>
                <b>Counted the mess</b>
                <p>666 grays in views, 9 in CSS, and 3 colour systems disagreeing.</p>
              </div>
              <div className="ds-phase">
                <span>02 · Rules</span>
                <b>Wrote the playbook</b>
                <p>
                  A token table and one simple question: solid colour, or <code>/50</code> opacity?
                </p>
              </div>
              <div className="ds-phase">
                <span>03 · Slices</span>
                <b>One area at a time</b>
                <p>Editor → Library → Auth &amp; modals, checked in light and dark.</p>
              </div>
              <div className="ds-phase">
                <span>04 · Sweep</span>
                <b>Final cleanup</b>
                <p>Buttons, modals and icons across 89 files.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="step">
          <h3>
            <b>04</b>What shipped
          </h3>
          <div>
            <div className="metrics">
              <div className="m">
                <b>260+</b>
                <span>views on shared tokens</span>
              </div>
              <div className="m">
                <b>89</b>
                <span>files cleaned up</span>
              </div>
              <div className="m">
                <b>Light · Dark · System</b>
                <span>shipped in a month</span>
              </div>
            </div>

            <div className="ds-case-cta">
              <div className="ds-case-cta-copy">
                <b>Want the before/after examples?</b>
                <span>UI fixes, the light and dark palettes, and how the theme holds together.</span>
              </div>
              <Link href="/work/dost11-design-system" className="ds-case-btn">
                See the case study <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
