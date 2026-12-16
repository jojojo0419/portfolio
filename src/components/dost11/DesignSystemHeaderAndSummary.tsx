export function DesignSystemHeaderAndSummary({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const Heading = headingAs;
  return (
    <>
      <div className="phead">
        <p className="num">Project 01 · Design System</p>
        <Heading className="big" id="dost11-ds-title">
          DOST11 · Design System &amp; Dark Mode Architecture
        </Heading>
        <ul className="tags">
          <li>AI video editing product</li>
          <li>Software Engineer</li>
          <li>Nov – Dec 2025 (1 month)</li>
          <li>Rails (ERB / Stimulus) · React · Tailwind CSS v4 · daisyUI v5</li>
        </ul>
      </div>

      <dl className="ds-brief" aria-label="Project summary">
        <div className="ds-brief-row">
          <dt>Situation</dt>
          <dd>
            No designer or shared spec; Rails ERB &amp; React drifted into hardcoded grays/hex with no dark mode.
          </dd>
        </div>
        <div className="ds-brief-row">
          <dt>What I built</dt>
          <dd>
            Tailwind v4 + daisyUI v5 setup with hand-tuned light and dark OKLCH tokens.
          </dd>
        </div>
        <div className="ds-brief-row">
          <dt>Impact</dt>
          <dd>
            <b>260+</b> files on semantic tokens · <b>89</b> files unified (buttons, icons, modals) ·{" "}
            <b>Light / Dark / System</b> shipped.
          </dd>
        </div>
      </dl>
    </>
  );
}
