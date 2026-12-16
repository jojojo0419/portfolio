import Link from "next/link";

export function ScanScamSection() {
  return (
    <section className="sec" id="scanscam" aria-labelledby="scanscam-title">
      <div className="phead">
        <p className="num">Project 02 · ML Architecture</p>
        <h2 className="big" id="scanscam-title">
          ScanScam · Real-Time Scam Detection Architecture
        </h2>
        <ul className="tags">
          <li>Industry client · USYD Capstone</li>
          <li>ML Team Lead</li>
          <li>Sep – Oct 2026</li>
          <li>Python · FastAPI · Kotlin · MiniLM · TypeSafe Jev · OpenAPI</li>
        </ul>
      </div>

      <div className="steps">
        <div className="step">
          <h3>
            <b>01</b>The problem
          </h3>
          <div>
            <p>
              A fast on-device model flags legitimate calls that say &ldquo;bank&rdquo;, &ldquo;OTP&rdquo;, or
              &ldquo;transfer&rdquo; as scams. Asking a heavier server model on every sentence fixes that, but wastes
              bandwidth — while checking only once at the start misses scams that talk politely for a minute before
              asking for money.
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
                  <th>Me (ML Team Lead)</th>
                  <th>ML, Mobile &amp; Backend Teams</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Designed the 3-tier pipeline &amp; escalation policy</td>
                  <td>Trained Tier 1 LR &amp; Tier 2 MiniLM models</td>
                </tr>
                <tr>
                  <td>Built the shared evaluator &amp; utterance-replay harness</td>
                  <td>Curated datasets (mix-v1 / mix-v2) &amp; rules</td>
                </tr>
                <tr>
                  <td>Implemented Tier 2 API &amp; PII-masked Tier 3 (Jev)</td>
                  <td>Ported Tier 1 &amp; Policy Engine to Android</td>
                </tr>
                <tr>
                  <td>Defined OpenAPI contracts &amp; show-first backend sync</td>
                  <td>Built FastAPI backend, Twilio &amp; Azure staging</td>
                </tr>
              </tbody>
            </table>
            <p className="note">
              Android orchestrates everything during the call; Tier 2 and the Backend never talk to each other and never
              store call transcripts.
            </p>
          </div>
        </div>

        <div className="step">
          <h3>
            <b>03</b>How it works &amp; comparisons
          </h3>
          <div>
            <ul className="pipe">
              <li className="new">Tier 1 · on-device gate</li>
              <li className="ar">→</li>
              <li className="new">Policy · 60s / 30s</li>
              <li className="ar">→</li>
              <li className="new">Tier 2 · MiniLM</li>
              <li className="ar">→</li>
              <li className="new">Tier 3 · Jev (masked)</li>
              <li className="ar">→</li>
              <li>Show alert → Backend PATCH</li>
            </ul>

            <div className="ds-phases">
              <div className="ds-phase">
                <span>01 · Tier 1 Gate</span>
                <b>Never alerts alone</b>
                <p>Catches wide on-device (0.26 gate + critical rules); negated lines go to server as uncertain.</p>
              </div>
              <div className="ds-phase">
                <span>02 · Escalation</span>
                <b>60s → 30s after warning</b>
                <p>Calls Tier 2 on new warning signals or checkpoints; drops stale replies if the call moved on.</p>
              </div>
              <div className="ds-phase">
                <span>03 · Shared Eval</span>
                <b>One yardstick for 4 models</b>
                <p>Every candidate writes one 4-column CSV; scored with 10-word call replay on the same splits.</p>
              </div>
              <div className="ds-phase">
                <span>04 · Backend Sync</span>
                <b>Show first, record second</b>
                <p>Replaced 5s polling. Phone shows warnings immediately and sends final risk level on hang-up.</p>
              </div>
            </div>

            <h4>False-alarm drop: Tier 1 alone vs. 3-Tier pipeline</h4>
            <table>
              <thead>
                <tr>
                  <th>Setup (mix-v2 replay)</th>
                  <th>Scam caught (val / test)</th>
                  <th>Normal false alerts</th>
                  <th>Tricky legit (bank / courier)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Tier 1 alone (gate 0.26)</td>
                  <td>100% / 99.4%</td>
                  <td>14.5% / 9.0%</td>
                  <td>27.5% / 14.8%</td>
                </tr>
                <tr>
                  <td>
                    <strong>3-Tier (Tier 1 + Tier 2 MiniLM)</strong>
                  </td>
                  <td>
                    <strong>97.8% / 93.7%</strong>
                  </td>
                  <td>
                    <strong>0.0% / 1.5%</strong>
                  </td>
                  <td>
                    <strong>0.0% / 3.7%</strong>
                  </td>
                </tr>
              </tbody>
            </table>

            <h4>Late-reveal scams vs. server call cost</h4>
            <table>
              <thead>
                <tr>
                  <th>Checkpoint rule (oracle Tier 2)</th>
                  <th>Delayed-reveal caught (val / test)</th>
                  <th>Tier 2 calls / benign min</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>60s flat checkpoints</td>
                  <td>14/17 · 4/10</td>
                  <td>0.81 / 0.78</td>
                </tr>
                <tr>
                  <td>30s flat checkpoints</td>
                  <td>17/17 · 10/10</td>
                  <td>1.67 (2× server load)</td>
                </tr>
                <tr>
                  <td>
                    <strong>60s → 30s after first warning</strong>
                  </td>
                  <td>
                    <strong>17/17 · 10/10 (100%)</strong>
                  </td>
                  <td>
                    <strong>0.90 / 0.86 (+10% load)</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="step">
          <h3>
            <b>04</b>What we verified
          </h3>
          <div>
            <div className="metrics">
              <div className="m">
                <b>0.0% / 1.5%</b>
                <span>benign false alerts (val / test)</span>
              </div>
              <div className="m">
                <b>0.0% / 3.7%</b>
                <span>tricky legit false alerts (val / test)</span>
              </div>
              <div className="m">
                <b>97.8% / 93.7%</b>
                <span>scam calls alerted (val / test)</span>
              </div>
              <div className="m">
                <b>13 s</b>
                <span>median time to alert (replay)</span>
              </div>
            </div>

            <div className="ds-case-cta">
              <div className="ds-case-cta-copy">
                <b>Want the full architecture &amp; diagrams?</b>
                <span>System privacy boundary, S1–S9 escalation flowchart, shared evaluator, and latency numbers.</span>
              </div>
              <Link href="/work/scanscam" className="ds-case-btn">
                See diagrams &amp; deep dive <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
