export function ScanScamHeaderAndSummary({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const Heading = headingAs;
  return (
    <>
      <div className="phead">
        <p className="num">Project 02 · ML Architecture</p>
        <Heading className="big" id="scanscam-title">
          ScanScam · Real-Time Scam Detection Architecture
        </Heading>
        <ul className="tags">
          <li>Industry client · USYD Capstone</li>
          <li>ML Team Lead</li>
          <li>Sep – Oct 2026</li>
          <li>Python · FastAPI · Kotlin · MiniLM · TypeSafe Jev · OpenAPI</li>
        </ul>
      </div>

      <dl className="ds-brief" aria-label="Project summary">
        <div className="ds-brief-row">
          <dt>Problem</dt>
          <dd>
            A fast on-device model flags legitimate bank or courier calls as scams, while asking a server on every
            sentence wastes bandwidth — and early-only checks miss scams that turn harmful mid-call.
          </dd>
        </div>
        <div className="ds-brief-row">
          <dt>What I led</dt>
          <dd>
            Designed the <b>3-tier pipeline</b> and <b>60s / 30s escalation policy</b>, built the{" "}
            <b>shared evaluator</b> &amp; utterance replay, implemented the Tier 2 API + PII-masked Tier 3 fallback, and
            aligned the <b>show-first backend sync</b>.
          </dd>
        </div>
        <div className="ds-brief-row">
          <dt>Impact</dt>
          <dd>
            Cut false alerts on tricky legitimate calls from <b>27.5% → 0.0%</b> (val) and <b>14.8% → 3.7%</b> (test),
            catching <b>100%</b> of delayed-reveal scams in oracle replay for ~10% extra server calls.
          </dd>
        </div>
      </dl>
    </>
  );
}
