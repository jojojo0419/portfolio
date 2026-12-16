import Image from "next/image";
import { isSideProjectVisible } from "@/content/projects";
import { TrackPayIcon, TtsIcon, UhakIcon } from "./ContributionIcons";

export function SideSection() {
  return (
    <section className="sec" id="side" aria-labelledby="side-title">
      <div className="phead">
        <p className="num">Beyond the case studies</p>
        <h2 className="big" id="side-title">
          Contributions
        </h2>
        <ul className="tags">
          <li>Website</li>
          <li>Full-stack · ML</li>
          <li>Open source</li>
        </ul>
      </div>

      <div className="clist">
        <article className="citem" id="uhak-gps">
          <ul className="cmeta">
            <li>Website</li>
            <li>Nov 2026</li>
            <li>Astro · React · Tailwind · Netlify</li>
          </ul>
          <h3>
            Uhak GPS · Multilingual Website
            <span className="sico" aria-hidden="true">
              <UhakIcon />
            </span>
          </h3>
          <div>
            <p>
              Designed and built a study-abroad site in English and Japanese. Language switch without a full reload,
              booking through Netlify Forms, and share cards for each page.
            </p>
            <div className="frame f169 shot">
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/uhak-gps-zine.png`}
                alt="Uhak GPS zine page: navigation and the “Talk before you decide” hero"
                fill
                sizes="(max-width: 700px) 100vw, 50vw"
              />
            </div>
            <p className="clink">
              <a href="https://uhak-gps.netlify.app/zine" target="_blank" rel="noopener noreferrer">
                Live site ↗
              </a>{" "}
              <a href="https://github.com/jojojo0419/UHAK-GPS" target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            </p>
          </div>
        </article>

        <article className="citem" id="trackpay">
          <ul className="cmeta">
            <li>Full-stack · ML</li>
            <li>Apr – Jul 2026</li>
            <li>React · FastAPI · PaddleOCR</li>
          </ul>
          <h3>
            TrackPay · Receipt OCR &amp; Bill-Splitting
            <span className="sico" aria-hidden="true">
              <TrackPayIcon />
            </span>
          </h3>
          <div>
            <p>
              Team-built receipt expense tracker and bill-splitting app. Migrated the receipt worker to PaddleOCR v3
              (PP-OCRv6 tiny) and trimmed redundant preprocessing (~9s → ~6.55s per scan), added an opt-in multimodal
              vision-LLM extraction path benchmarking Gemini vs. Claude, fixed parenthetical amount double-counting and
              fee-sorting edge cases, and wired up Google OAuth.
            </p>
            <div className="pterm">
              <div className="bar">
                <i />
                <i />
                <i />
              </div>
              <pre>
                <span className="d">$ git log --oneline -3</span>
                {"\n"}
                <span className="g">fix:</span> clarify parenthetical amounts are never a separate priced row (#132)
                {"\n"}
                <span className="g">feat:</span> multimodal receipt extraction spike, opt-in alternative to OCR (#113)
                {"\n"}
                <span className="g">perf:</span> migrate receipt OCR to PP-OCRv6 tiny, ~9s → 6.55s (#96)
              </pre>
            </div>
            <p className="clink">
              <a href="https://github.com/BB-CodingFest/TrackPay-Web" target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            </p>
          </div>
        </article>

        {isSideProjectVisible("tts-contribution") && (
          <article className="citem" id="tts-contribution">
            <ul className="cmeta">
              <li>Open source</li>
              <li>
                <span className="ph">[Period]</span>
              </li>
              <li>
                <span className="ph">[Repo]</span>
              </li>
            </ul>
            <h3>
              Open-Source TTS · Contribution
              <span className="sico" aria-hidden="true">
                <TtsIcon />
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
          </article>
        )}
      </div>
    </section>
  );
}
