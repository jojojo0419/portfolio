import { ShowNote } from "@/components/ShowNote";

export function ScanScamSection() {
  return (
    <section id="scanscam" className="case-study case-section" aria-labelledby="scanscam-title">
      <header className="case-header">
        <h2 id="scanscam-title">ScanScam · Real-Time Scam Detection Architecture</h2>
        <p className="muted">
          Capstone with an industry client · Team lead (4 people) · <span className="ph">[Client / university]</span> ·{" "}
          <span className="ph">[Period]</span> · <span className="ph">[Stack]</span>
        </p>
      </header>

      <div className="case-block">
        <h3>01 · The problem</h3>
        <p>
          During a live phone call, the app has to judge on its own whether the call looks like a scam, and decide when
          it is worth asking the server for a second opinion. It must stay fast, and still behave sensibly when the
          server is slow or unsure.
        </p>
      </div>

      <div className="case-block">
        <h3>02 · My role</h3>
        <table className="case-table">
          <thead>
            <tr>
              <th>Me</th>
              <th>Team</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                Designed the 3-tier detection architecture
                <br />
                Implemented the Tier 1 → Tier 2 request → backend alert flow
                <br />
                Measured end-to-end latency
              </td>
              <td>
                Data collection
                <br />
                Augmenting failure cases
                <br />
                Comparing Tier 2 models
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          <span className="ph">[Team lead responsibilities, e.g. client meetings, task split, sprint cadence]</span>
        </p>
      </div>

      <div className="case-block">
        <h3>03 · Key decisions &amp; implementation</h3>

        <div className="decision-item">
          <h4>The 3-tier flow</h4>
          <pre className="flow-diagram">
            {`Tier 1  On-device check    every `}
            <span className="ph">[__ s of transcript / audio]</span>
            {`
          │ score < `}
            <span className="ph">[low]</span>
            {`  → keep listening
          │ score > `}
            <span className="ph">[high]</span>
            {` → warn user immediately
          │ in between     → ask Tier 2
          ▼
Tier 2  Server verdict     `}
            <span className="ph">[model / what is sent]</span>
            {`
          ▼
Backend Alert              `}
            <span className="ph">[who is notified: user / guardian / log]</span>
          </pre>
          <ShowNote>
            Full architecture diagram with the path I implemented highlighted (Tier 1 → Tier 2 request → backend alert).
          </ShowNote>
        </div>

        <div className="decision-item">
          <h4>Decision 1 — When the app asks the server</h4>
          <p>
            Tier 1 handles clear cases on the phone. Only uncertain scores trigger a Tier 2 request, so most of the call
            never leaves the device and the server isn&apos;t hit continuously.
          </p>
          <p>
            <span className="ph">[Escalation rule: score band, minimum interval between requests, what data is sent]</span>
          </p>
        </div>

        <div className="decision-item">
          <h4>Decision 2 — What happens when Tier 2 is slow or unsure</h4>
          <table className="case-table">
            <thead>
              <tr>
                <th>Situation</th>
                <th>App behaviour</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Tier 2 responds in time</td>
                <td>
                  <span className="ph">[Use server verdict; alert if scam]</span>
                </td>
              </tr>
              <tr>
                <td>
                  No response within <span className="ph">[__ ms]</span>
                </td>
                <td>
                  <span className="ph">[Fall back to Tier 1 verdict / soft warning / retry once]</span>
                </td>
              </tr>
              <tr>
                <td>Tier 2 is also uncertain</td>
                <td>
                  <span className="ph">[e.g. keep monitoring, re-check after next chunk]</span>
                </td>
              </tr>
              <tr>
                <td>No network</td>
                <td>
                  <span className="ph">[On-device only]</span>
                </td>
              </tr>
            </tbody>
          </table>
          <ShowNote>Sequence diagram or timeline of a single call showing one escalation and one timeout fallback.</ShowNote>
        </div>
      </div>

      <div className="case-block">
        <h3>04 · What I verified</h3>
        <p>Latency (measured by me):</p>
        <table className="case-table">
          <thead>
            <tr>
              <th>Stage</th>
              <th>Median</th>
              <th>p95</th>
              <th>Samples (n)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tier 1 on-device</td>
              <td>
                <span className="ph">[ ]</span>
              </td>
              <td>
                <span className="ph">[ ]</span>
              </td>
              <td>
                <span className="ph">[ ]</span>
              </td>
            </tr>
            <tr>
              <td>Tier 2 round trip</td>
              <td>
                <span className="ph">[ ]</span>
              </td>
              <td>
                <span className="ph">[ ]</span>
              </td>
              <td>
                <span className="ph">[ ]</span>
              </td>
            </tr>
            <tr>
              <td>Detection → alert</td>
              <td>
                <span className="ph">[ ]</span>
              </td>
              <td>
                <span className="ph">[ ]</span>
              </td>
              <td>
                <span className="ph">[ ]</span>
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          Conditions: <span className="ph">[device model, network (Wi-Fi / 4G), server location, input length]</span>
        </p>
        <p>
          <span className="ph">[Detection result if shown: metric, test set size and source]</span> ·{" "}
          <span className="ph">[Client feedback / outcome]</span>
        </p>
      </div>
    </section>
  );
}
