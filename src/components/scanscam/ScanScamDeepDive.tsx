import {
  EscalationFlowDiagram,
  SharedEvaluatorDiagram,
  SystemArchitectureDiagram,
} from "./ScanScamDiagrams";

export function ScanScamDeepDive() {
  return (
    <>
      {/* Block 1: 3-Tier System & Privacy Architecture */}
      <div className="ds-block">
        <div className="ds-bhead">
          <p className="ds-eyebrow">01 · System Architecture</p>
          <h3>An on-device-first 3-tier pipeline where transcripts stay off the Backend</h3>
          <p className="ds-lead">
            The Android app coordinates everything locally during a call. Audio never leaves the phone outside the
            normal Twilio call stream, Tier 2 is stateless with zero transcript logging, and the Backend only stores
            the final risk level.
          </p>
        </div>

        <SystemArchitectureDiagram />

        <div className="ds-rollout">
          <div>
            <b>Owned as ML Team Lead</b>
            <span>
              3-tier architecture &amp; escalation spec (<code>escalation_requirements.md</code>), Tier 1 JSON export +
              Kotlin parity contract (<code>tier1_model_format.md</code>), shared evaluator &amp; replay harness,{" "}
              <code>POST /v1/analyse</code> service, and PII-masked Tier 3 integration.
            </span>
          </div>
          <div>
            <b>Built with Mobile, Backend &amp; ML</b>
            <span>
              Dataset curation (<code>mix-v1</code> / <code>mix-v2</code>), Tier 1 LR &amp; Tier 2 MiniLM training,
              Android Kotlin port + Moonshine Tiny STT, FastAPI Backend (OTP auth, Twilio routing), and Azure staging
              infra.
            </span>
          </div>
        </div>
      </div>

      {/* Block 2: Escalation Policy & Failure Handling */}
      <div className="ds-block">
        <div className="ds-bhead">
          <p className="ds-eyebrow">02 · Escalation Scenarios &amp; Policy Engine</p>
          <h3>When to ask the server, and how the app behaves when it&apos;s slow or unsure</h3>
          <p className="ds-lead">
            Early prototypes triggered Tier 2 whenever a score crossed a threshold, which either flooded the server or
            missed scams that started politely. I replaced that with an event-driven Policy Engine tested across 9
            live-call scenarios (S1–S9).
          </p>
        </div>

        <EscalationFlowDiagram />

        <div className="ds-bhead" style={{ marginTop: "1.5rem" }}>
          <p className="ds-eyebrow">Comparison · Why 3 tiers &amp; adaptive checkpoints beat single-model rules</p>
        </div>

        <div className="ds-diff">
          <div className="ds-diff-col is-old">
            <div className="ds-diff-top">
              <span className="ds-badge-old">Tier 1 alone · noisy</span>
              <span className="ds-file">LR gate 0.26 · no server filter</span>
            </div>
            <ul className="ds-spec-list">
              <li>
                <b>Scam recall:</b> 100% (val) · 99.4% (test)
              </li>
              <li>
                <b>Normal call false alerts:</b> 14.5% (val) · 9.0% (test)
              </li>
              <li>
                <b>Bank / courier call false alerts:</b> 27.5% (val) · 14.8% (test)
              </li>
            </ul>
          </div>

          <div className="ds-diff-col is-new">
            <div className="ds-diff-top">
              <span className="ds-badge-new">3-Tier · Tier 1 + Tier 2 MiniLM</span>
              <span className="ds-file">scam ≥ 0.99 · uncertain 0.06–0.99</span>
            </div>
            <ul className="ds-spec-list">
              <li>
                <b>Scam alerted:</b> 97.8% (val, n=269) · 93.7% (test, n=158)
              </li>
              <li>
                <b>Normal call false alerts:</b> <b>0.0%</b> (val, n=338) · <b>1.5%</b> (test, n=200)
              </li>
              <li>
                <b>Bank / courier call false alerts:</b> <b>0.0%</b> (val, n=40) · <b>3.7%</b> (test, n=27)
              </li>
            </ul>
          </div>
        </div>

        <table style={{ marginTop: "1rem" }}>
          <thead>
            <tr>
              <th>Checkpoint schedule (oracle Tier 2)</th>
              <th>Delayed-reveal caught (val / test)</th>
              <th>Tier 2 calls / benign min</th>
              <th>Takeaway</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Old score threshold (no checkpoints)</td>
              <td>12/17 · 8/10</td>
              <td>0.11 / 0.05</td>
              <td>Misses late reveals once the early score settles</td>
            </tr>
            <tr>
              <td>60s flat checkpoints</td>
              <td>14/17 · 4/10</td>
              <td>0.81 / 0.78</td>
              <td>Too slow when a benign intro spends Tier 1&apos;s early flag</td>
            </tr>
            <tr>
              <td>30s flat checkpoints</td>
              <td>17/17 · 10/10</td>
              <td>1.67</td>
              <td>Catches everything, but doubles server load</td>
            </tr>
            <tr>
              <td>
                <strong>60s default → 30s after warning</strong>
              </td>
              <td>
                <strong>17/17 · 10/10 (100%)</strong>
              </td>
              <td>
                <strong>0.90 / 0.86</strong>
              </td>
              <td>
                <strong>Catches 100% of late reveals for ~10% extra server calls</strong>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Block 3: Shared Evaluator & Utterance Replay */}
      <div className="ds-block">
        <div className="ds-bhead">
          <p className="ds-eyebrow">03 · Shared Evaluator &amp; Team Standard</p>
          <h3>Comparing Rules, LR, MiniLM, and MobileBERT on the exact same yardstick</h3>
          <p className="ds-lead">
            Instead of letting each model owner write their own accuracy script, I standardised one 4-column CSV output
            and built <code>evaluate.py</code> plus a 10-word utterance-replay harness so thresholds reflect live calls,
            not static prefix accuracy.
          </p>
        </div>

        <SharedEvaluatorDiagram />
      </div>

      {/* Block 4: Backend & Tier 2 Communication */}
      <div className="ds-block">
        <div className="ds-bhead">
          <p className="ds-eyebrow">04 · Backend &amp; Tier 2 Communication</p>
          <h3>Moving from 5s backend polling to show-first warnings + hang-up sync</h3>
          <p className="ds-lead">
            The original API draft had the app poll the Backend every 5 seconds for live risk cards. Putting Tier 2
            directly on the phone&apos;s call path removed the Backend from the warning latency loop.
          </p>
        </div>

        <div className="ds-diff">
          <div className="ds-diff-col is-old">
            <div className="ds-diff-top">
              <span className="ds-badge-old">Before · Backend-polled</span>
              <span className="ds-file">GET /v1/calls/&#123;id&#125; every 5s</span>
            </div>
            <ul className="ds-spec-list">
              <li>Live warning card waited on Backend round-trips and DB writes.</li>
              <li>Extra network polling throughout every active call.</li>
              <li>Unclear boundary on where raw transcript text could travel.</li>
            </ul>
          </div>

          <div className="ds-diff-col is-new">
            <div className="ds-diff-top">
              <span className="ds-badge-new">After · Show first, record second</span>
              <span className="ds-file">POST /v1/analyse · PATCH /v1/calls/&#123;id&#125;</span>
            </div>
            <ul className="ds-spec-list">
              <li>
                <b>Direct Tier 2 API:</b> Android calls <code>POST /v1/analyse</code> (10s timeout, cancelled on
                hang-up) and updates the warning card immediately.
              </li>
              <li>
                <b>End-of-call Backend sync:</b> <code>VoiceSession.kt</code> posts final <code>risk_level</code> via{" "}
                <code>PATCH /v1/calls/&#123;id&#125;</code>; existing <code>alert</code> never downgrades.
              </li>
              <li>
                <b>Zero transcript persistence:</b> Tier 2 verifies artifact SHA-256 on startup (<code>503</code> if
                tampered) and masks PII before any optional Tier 3 Jev call.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Block 5: End-to-End Verification */}
      <div className="ds-block">
        <div className="ds-bhead">
          <p className="ds-eyebrow">05 · Verification &amp; Measured Latency</p>
          <h3>End-to-end numbers on mix-v2 replay and live Tier 2 + Tier 3 HTTP</h3>
        </div>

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

        <table>
          <thead>
            <tr>
              <th>Stage</th>
              <th>Median</th>
              <th>p95</th>
              <th>Sample &amp; outcome</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tier 2 MiniLM (CPU, 512 tokens)</td>
              <td>11.3 ms / 14.1 ms</td>
              <td>33.8 ms / 44.4 ms</td>
              <td>val n = 875 · test n = 477 requests (~0.45 GB RAM)</td>
            </tr>
            <tr>
              <td>Tier 2 + Tier 3 Jev (E2E HTTP)</td>
              <td>260.3 ms</td>
              <td>277.9 ms</td>
              <td>n = 31 requests · promoted 6/10 stuck scams to alert</td>
            </tr>
          </tbody>
        </table>
        <p className="note">
          Evaluated on <code>mix-v2-prepared-v1</code> (val: 269 scam / 338 benign; test: 158 / 200, exploratory after
          cutoff tuning) in 10-word steps with 1s simulated Tier 2 latency on Mac M1 CPU. Live forwarded calls also ran
          end-to-end on Android with Moonshine Tiny STT and Azure Container Apps staging.
        </p>
      </div>
    </>
  );
}
