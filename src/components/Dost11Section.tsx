export function Dost11Section() {
  return (
    <section className="sec" id="dost11" aria-labelledby="dost11-title">
      <div className="phead">
        <p className="num">Project 01</p>
        <h2 className="big" id="dost11-title">
          DOST11 · Interactive Onboarding &amp; Design System
        </h2>
        <ul className="tags">
          <li>AI video editing product</li>
          <li>Industry project</li>
          <li>
            <span className="ph">[Role title]</span>
          </li>
          <li>
            <span className="ph">[Period]</span>
          </li>
          <li>
            <span className="ph">[React · Tailwind CSS · daisyUI]</span>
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
              New users started from a search screen before they ever touched the editor. Usage data showed a large
              share of them dropped off at that first step, so they never experienced what the product actually does.
            </p>
            <p className="flowlbl">Before</p>
            <ul className="pipe">
              <li>Sign up</li>
              <li className="ar">→</li>
              <li>Search</li>
              <li className="ar">→</li>
              <li className="drop">drop-off</li>
              <li className="ar">→</li>
              <li className="ghost">Editor</li>
            </ul>
          </div>
        </div>

        <div className="step">
          <h3>
            <b>02</b>My role
          </h3>
          <div>
            <ul>
              <li>Implemented the interactive demo and the in-editor guided tour.</li>
              <li>Built the design system on top of daisyUI, including light/dark themes and dark mode.</li>
            </ul>
            <p>
              <span className="ph">
                [Scope: what I owned alone vs. with whom, e.g. &quot;sole frontend engineer on onboarding, with 1
                designer&quot;]
              </span>
            </p>
          </div>
        </div>

        <div className="step">
          <h3>
            <b>03</b>Key decisions &amp; implementation
          </h3>
          <div>
            <h4>Let users edit before they search</h4>
            <p>
              Instead of asking new users to find content first, the first screen became an interactive demo where they
              try core editing actions directly: <span className="ph">[trim, AI captions, ___]</span>.
            </p>
            <div className="pair">
              <figure>
                <div className="frame f43" data-l="Old: search entry" />
                <figcaption>Before: search first</figcaption>
              </figure>
              <figure>
                <div className="frame f43 pcw" data-l="New: interactive demo entry">
                  <span className="pco" data-d="28,54" data-l="52,22" data-a="r">
                    edit before you search
                  </span>
                </div>
                <figcaption>After: edit first</figcaption>
              </figure>
            </div>

            <h4>Teach inside the real editor, not in a separate tutorial</h4>
            <p>
              Once users reach the actual editor, a guided tour points out the controls they need for a first result.{" "}
              <span className="ph">[__ steps]</span>{" "}
              <span className="ph">[first visit only / skippable / resumable]</span>{" "}
              <span className="ph">[library or custom]</span>
            </p>

            <p className="flowlbl">Where each piece sits in the first-use flow</p>
            <ul className="pipe">
              <li>Sign up</li>
              <li className="ar">→</li>
              <li className="new">Interactive demo</li>
              <li className="ar">→</li>
              <li>
                Editor + <b>guided tour</b>
              </li>
              <li className="ar">→</li>
              <li>
                <span className="ph">[first export]</span>
              </li>
            </ul>
            <p className="hand">try editing first → then learn the real UI</p>

            <h4>Design system: what I built</h4>
            <p>
              I studied how daisyUI structures its components and themes, then customised the colour system for the
              product and set up light and dark themes. This is how dark mode came into the product.
            </p>
            <ul>
              <li>
                <span className="ph">__</span> semantic colour tokens
              </li>
              <li>
                Light and dark themes, switched via <span className="ph">[data-theme / system pref]</span>
              </li>
              <li>
                <span className="ph">__</span> components themed
              </li>
            </ul>
            <p>
              <span className="ph">[What I implemented myself vs. daisyUI defaults vs. teammates]</span>
            </p>
            <div className="pair pcw">
              <span className="pco" data-d="26,48;74,48" data-l="50,16" data-a="c">
                same tokens → two themes
              </span>
              <figure>
                <div className="frame f43" data-l="Component · light" />
                <figcaption>Same component, light</figcaption>
              </figure>
              <figure>
                <div className="frame f43" data-l="Component · dark" />
                <figcaption>Same component, dark</figcaption>
              </figure>
            </div>
          </div>
        </div>

        <div className="step">
          <h3>
            <b>04</b>What I verified
          </h3>
          <div>
            <div className="metrics">
              <div className="m">
                <b>
                  <span className="ph">__% → __%</span>
                </b>
                <span>drop-off before → after</span>
              </div>
              <div className="m">
                <b>
                  <span className="ph">__ / __</span>
                </b>
                <span>screens on shared tokens</span>
              </div>
              <div className="m">
                <b>
                  <span className="ph">[date]</span>
                </b>
                <span>dark mode shipped</span>
              </div>
            </div>
            <p className="note">
              Measured with <span className="ph">[tool]</span> over <span className="ph">[period]</span>, n ={" "}
              <span className="ph">[users]</span>. If numbers can&apos;t be confirmed, state what shipped and how it was
              checked instead.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
