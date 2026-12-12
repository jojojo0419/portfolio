export function SideSection() {
  return (
    <section className="sec" id="side" aria-labelledby="side-title">
      <div className="phead">
        <h2 className="big" id="side-title">
          Contributions
        </h2>
        <ul className="tags">
          <li>Website</li>
          <li>Open source</li>
        </ul>
      </div>

      <div className="steps">
        <div className="step">
          <h3>
            <b>01</b>Uhak GPS · Multilingual Website
            <span className="sico" aria-hidden="true">
              <svg viewBox="0 0 12 12" shapeRendering="crispEdges">
                <rect x="0" y="1" width="12" height="1" fill="#151515" />
                <rect x="0" y="2" width="1" height="1" fill="#151515" />
                <rect x="1" y="2" width="1" height="1" fill="#ff5f57" />
                <rect x="2" y="2" width="1" height="1" fill="#151515" />
                <rect x="3" y="2" width="1" height="1" fill="#febc2e" />
                <rect x="4" y="2" width="1" height="1" fill="#151515" />
                <rect x="5" y="2" width="1" height="1" fill="#28c840" />
                <rect x="6" y="2" width="6" height="1" fill="#151515" />
                <rect x="0" y="3" width="12" height="1" fill="#151515" />
                <rect x="0" y="4" width="1" height="1" fill="#151515" />
                <rect x="1" y="4" width="10" height="1" fill="#fff" />
                <rect x="11" y="4" width="1" height="1" fill="#151515" />
                <rect x="0" y="5" width="1" height="1" fill="#151515" />
                <rect x="1" y="5" width="1" height="1" fill="#fff" />
                <rect x="2" y="5" width="5" height="1" fill="#25d366" />
                <rect x="7" y="5" width="4" height="1" fill="#fff" />
                <rect x="11" y="5" width="1" height="1" fill="#151515" />
                <rect x="0" y="6" width="1" height="1" fill="#151515" />
                <rect x="1" y="6" width="10" height="1" fill="#fff" />
                <rect x="11" y="6" width="1" height="1" fill="#151515" />
                <rect x="0" y="7" width="1" height="1" fill="#151515" />
                <rect x="1" y="7" width="1" height="1" fill="#fff" />
                <rect x="2" y="7" width="8" height="1" fill="#c9ccd0" />
                <rect x="10" y="7" width="1" height="1" fill="#fff" />
                <rect x="11" y="7" width="1" height="1" fill="#151515" />
                <rect x="0" y="8" width="1" height="1" fill="#151515" />
                <rect x="1" y="8" width="1" height="1" fill="#fff" />
                <rect x="2" y="8" width="6" height="1" fill="#c9ccd0" />
                <rect x="8" y="8" width="3" height="1" fill="#fff" />
                <rect x="11" y="8" width="1" height="1" fill="#151515" />
                <rect x="0" y="9" width="1" height="1" fill="#151515" />
                <rect x="1" y="9" width="10" height="1" fill="#fff" />
                <rect x="11" y="9" width="1" height="1" fill="#151515" />
                <rect x="0" y="10" width="12" height="1" fill="#151515" />
              </svg>
            </span>
          </h3>
          <div>
            <p>
              Designed and built a study-abroad information site in <span className="ph">[__ languages]</span>.
              Connected <span className="ph">[CMS]</span> so operators manage content themselves, and set up SEO for
              every language version.
            </p>
            <div className="frame f21" data-l="Same page in two languages, side by side" />
            <p className="clink">
              <a href="#side">
                <span className="ph">Live site</span> ↗
              </a>
            </p>
          </div>
        </div>

        <div className="step">
          <h3>
            <b>02</b>Open-Source TTS · Contribution
            <span className="sico" aria-hidden="true">
              <svg viewBox="0 0 24 24" shapeRendering="crispEdges">
                <rect x="1" y="1" width="12" height="1" fill="#cf3a2c" />
                <rect x="0" y="2" width="14" height="10" fill="#cf3a2c" />
                <rect x="1" y="12" width="12" height="1" fill="#cf3a2c" />
                <rect x="2" y="13" width="3" height="1" fill="#cf3a2c" />
                <rect x="2" y="14" width="2" height="1" fill="#cf3a2c" />
                <rect x="9" y="8" width="14" height="1" fill="#fff" />
                <rect x="8" y="9" width="16" height="12" fill="#fff" />
                <rect x="9" y="21" width="14" height="1" fill="#fff" />
                <rect x="10" y="9" width="12" height="1" fill="#151515" />
                <rect x="9" y="10" width="14" height="10" fill="#151515" />
                <rect x="10" y="20" width="12" height="1" fill="#151515" />
                <rect x="19" y="21" width="3" height="1" fill="#151515" />
                <rect x="20" y="22" width="2" height="1" fill="#151515" />
                <text
                  x="7"
                  y="7.4"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  fill="#fff"
                  fontFamily="'PingFang SC','Noto Sans SC','Microsoft YaHei',sans-serif"
                >
                  文
                </text>
                <text
                  x="16"
                  y="15.6"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="#fff"
                  fontFamily="Geist,Arial,sans-serif"
                >
                  A
                </text>
              </svg>
            </span>
          </h3>
          <div>
            <p>
              An open-source Chinese–Korean–English language-learning app. In <span className="ph">[project]</span>,
              fixed <span className="ph">[problem]</span> by <span className="ph">[how]</span>.
            </p>
            <div className="pterm">
              <div className="bar">
                <i />
                <i />
                <i />
              </div>
              <pre>
                <span className="d">$ git log --oneline -1</span>
                {"\n"}
                <span className="g">fix:</span> <span className="ph">[what it fixes]</span>
              </pre>
            </div>
            <p className="clink">
              <a href="#side">
                View PR <span className="ph">#___</span> ↗
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
