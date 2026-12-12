export function ScanScamSection() {
  return (
    <section className="sec" id="scanscam" aria-labelledby="scanscam-title">
      <div className="phead">
        <p className="num">Project 02</p>
        <h2 className="big" id="scanscam-title">
          ScanScam · Real-Time Scam Detection Architecture
        </h2>
        <ul className="tags">
          <li>Capstone with an industry client</li>
          <li>Team lead, 4 people</li>
          <li>
            <span className="ph">[Client]</span>
          </li>
          <li>
            <span className="ph">[Period]</span>
          </li>
          <li>
            <span className="ph">[Stack]</span>
          </li>
        </ul>
      </div>

      <div className="steps">
        <div className="step">
          <h3>
            <b>01</b>The problem
          </h3>
          <div>
            <p>
              During a live phone call, the app has to judge on its own whether the call looks like a scam, and decide
              when it is worth asking the server for a second opinion. It has to stay fast, and still behave sensibly
              when the server is slow or unsure.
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
                  <th>Team</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Designed the 3-tier detection architecture</td>
                  <td>Data collection</td>
                </tr>
                <tr>
                  <td>Implemented Tier 1 → Tier 2 request → backend alert</td>
                  <td>Augmenting failure cases</td>
                </tr>
                <tr>
                  <td>Measured end-to-end latency</td>
                  <td>Comparing Tier 2 models</td>
                </tr>
              </tbody>
            </table>
            <p>
              <span className="ph">[Lead duties: client meetings, task split, sprint cadence]</span>
            </p>
          </div>
        </div>

        <div className="step">
          <h3>
            <b>03</b>Key decisions &amp; implementation
          </h3>
          <div>
            <ul className="pipe">
              <li className="new">Tier 1 · on-device</li>
              <li className="ar">→</li>
              <li className="new">Tier 2 · server verdict</li>
              <li className="ar">→</li>
              <li className="new">Backend alert</li>
            </ul>
            <p className="hand">filled = the path I built</p>
            <div className="frame f169 pcw" data-l="Full architecture diagram, my path highlighted">
              <span className="pco" data-d="28,58" data-l="48,22" data-a="r">
                the path I built
              </span>
              <span className="pco" data-d="84,36" data-l="64,72" data-a="l">
                timeout → falls back to Tier 1
              </span>
            </div>

            <h4>When the app asks the server</h4>
            <p>
              Tier 1 handles clear cases on the phone. Only uncertain scores trigger a Tier 2 request, so most of the
              call never leaves the device and the server isn&apos;t hit continuously.
            </p>
            <table>
              <thead>
                <tr>
                  <th>Tier 1 score</th>
                  <th>What happens</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    below <span className="ph">[low]</span>
                  </td>
                  <td>Keep listening</td>
                </tr>
                <tr>
                  <td>
                    <span className="ph">[low]</span> – <span className="ph">[high]</span>
                  </td>
                  <td>
                    Request Tier 2 (at most every <span className="ph">[__ s]</span>, sends{" "}
                    <span className="ph">[what]</span>)
                  </td>
                </tr>
                <tr>
                  <td>
                    above <span className="ph">[high]</span>
                  </td>
                  <td>Warn the user immediately</td>
                </tr>
              </tbody>
            </table>

            <h4>When Tier 2 is slow or unsure</h4>
            <table>
              <thead>
                <tr>
                  <th>Situation</th>
                  <th>App behaviour</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Responds in time</td>
                  <td>
                    <span className="ph">[use server verdict; alert if scam]</span>
                  </td>
                </tr>
                <tr>
                  <td>
                    No response in <span className="ph">[__ ms]</span>
                  </td>
                  <td>
                    <span className="ph">[fall back to Tier 1 / soft warning / retry once]</span>
                    <span className="rco">
                      <i />
                      user is never left unprotected
                    </span>
                  </td>
                </tr>
                <tr>
                  <td>Also uncertain</td>
                  <td>
                    <span className="ph">[keep monitoring, re-check next chunk]</span>
                  </td>
                </tr>
                <tr>
                  <td>No network</td>
                  <td>
                    <span className="ph">[on-device only]</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="step">
          <h3>
            <b>04</b>What I verified
          </h3>
          <div>
            <table>
              <thead>
                <tr>
                  <th>Stage</th>
                  <th>Median</th>
                  <th>p95</th>
                  <th>n</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Tier 1 on-device</td>
                  <td>
                    <span className="ph">__ ms</span>
                  </td>
                  <td>
                    <span className="ph">__ ms</span>
                  </td>
                  <td>
                    <span className="ph">__</span>
                  </td>
                </tr>
                <tr>
                  <td>Tier 2 round trip</td>
                  <td>
                    <span className="ph">__ ms</span>
                  </td>
                  <td>
                    <span className="ph">__ ms</span>
                  </td>
                  <td>
                    <span className="ph">__</span>
                  </td>
                </tr>
                <tr>
                  <td>Detection → alert</td>
                  <td>
                    <span className="ph">__ ms</span>
                  </td>
                  <td>
                    <span className="ph">__ ms</span>
                  </td>
                  <td>
                    <span className="ph">__</span>
                  </td>
                </tr>
              </tbody>
            </table>
            <p className="note">
              Conditions: <span className="ph">[device]</span> · <span className="ph">[Wi-Fi / 4G]</span> ·{" "}
              <span className="ph">[server region]</span> · <span className="ph">[input length]</span>
            </p>
            <p className="note">
              <span className="ph">[Detection result: metric, test set size and source]</span> ·{" "}
              <span className="ph">[Client outcome / feedback]</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
