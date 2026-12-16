export function SystemArchitectureDiagram() {
  return (
    <figure className="ss-diag">
      <div className="ss-diag-head">
        <b>Figure 01 · System Context &amp; Privacy Boundary</b>
        <span>Android orchestrates · Backend &amp; Tier 2 never talk</span>
      </div>
      <div className="ss-diag-scroll">
        <svg
          className="ss-diag-svg"
          viewBox="0 0 900 374"
          role="img"
          aria-label="ScanScam 3-tier system architecture: Android orchestrates on-device Tier 1, stateless Tier 2 MiniLM, PII-masked Tier 3 Jev, and Backend risk storage without sending transcripts to Backend."
        >
          <defs>
            <marker id="ss-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--ink)" />
            </marker>
            <marker
              id="ss-arr-red"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--red)" />
            </marker>
          </defs>

          {/* Column 1: Incoming call + Android Orchestrator */}
          <rect
            x="18"
            y="20"
            width="224"
            height="68"
            rx="6"
            fill="var(--soft)"
            stroke="var(--line)"
            strokeWidth="1.2"
          />
          <text x="32" y="42" fontFamily="var(--mono)" fontSize="9.5" fill="var(--mute)">
            CARRIER → TWILIO → FCM
          </text>
          <text x="32" y="61" fontFamily="var(--sans)" fontSize="13" fontWeight="600" fill="var(--ink)">
            Forwarded Live Call
          </text>
          <text x="32" y="77" fontFamily="var(--sans)" fontSize="10.5" fill="var(--mute)">
            Audio stream + backend call_id
          </text>

          <line x1="130" y1="88" x2="130" y2="120" stroke="var(--ink)" strokeWidth="1.3" markerEnd="url(#ss-arr)" />

          {/* Android App Box */}
          <rect
            x="18"
            y="124"
            width="224"
            height="200"
            rx="8"
            fill="var(--card)"
            stroke="var(--ink)"
            strokeWidth="1.6"
          />
          <text x="32" y="146" fontFamily="var(--mono)" fontSize="9.5" fontWeight="600" fill="var(--red)">
            ON-DEVICE ORCHESTRATOR
          </text>
          <text x="32" y="166" fontFamily="var(--sans)" fontSize="13.5" fontWeight="700" fill="var(--ink)">
            Android App (Kotlin)
          </text>

          <rect x="32" y="180" width="196" height="36" rx="5" fill="var(--soft)" stroke="var(--line)" />
          <text x="42" y="196" fontFamily="var(--sans)" fontSize="11" fontWeight="600" fill="var(--ink)">
            Moonshine Tiny STT
          </text>
          <text x="42" y="210" fontFamily="var(--sans)" fontSize="9.5" fill="var(--mute)">
            Transcribes both sides locally
          </text>

          <rect x="32" y="224" width="196" height="44" rx="5" fill="var(--soft)" stroke="var(--line)" />
          <text x="42" y="242" fontFamily="var(--sans)" fontSize="11" fontWeight="600" fill="var(--ink)">
            Tier 1 Gate + Policy Engine
          </text>
          <text x="42" y="257" fontFamily="var(--sans)" fontSize="9.5" fill="var(--mute)">
            LR (0.26) + critical rules · 60s / 30s
          </text>

          <rect x="32" y="276" width="196" height="34" rx="5" fill="var(--ink)" />
          <text x="42" y="297" fontFamily="var(--sans)" fontSize="10.5" fontWeight="600" fill="var(--bg)">
            In-Call Card: Continue · Watch · Alert
          </text>

          {/* Arrow: Android -> Tier 2 */}
          <path
            d="M 242 184 L 350 96"
            fill="none"
            stroke="var(--red)"
            strokeWidth="1.6"
            markerEnd="url(#ss-arr-red)"
          />
          <rect x="248" y="114" width="104" height="28" rx="4" fill="var(--bg)" />
          <text x="252" y="126" fontFamily="var(--mono)" fontSize="9.5" fontWeight="600" fill="var(--red)">
            POST /v1/analyse
          </text>
          <text x="252" y="138" fontFamily="var(--sans)" fontSize="9.5" fill="var(--mute)">
            last 240s text only
          </text>

          {/* Arrow: Tier 2 -> Android */}
          <path
            d="M 352 120 L 246 208"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="1.3"
            strokeDasharray="4 3"
            markerEnd="url(#ss-arr)"
          />
          <rect x="262" y="170" width="84" height="16" rx="3" fill="var(--bg)" />
          <text x="266" y="181" fontFamily="var(--mono)" fontSize="9.5" fill="var(--ink)">
            score + verdict
          </text>

          {/* Column 2: Tier 2 + Tier 3 */}
          <rect
            x="356"
            y="20"
            width="256"
            height="134"
            rx="8"
            fill="var(--card)"
            stroke="var(--ink)"
            strokeWidth="1.4"
          />
          <text x="372" y="42" fontFamily="var(--mono)" fontSize="9.5" fill="var(--mute)">
            STATELESS · NO LOGS / NO DB
          </text>
          <text x="372" y="61" fontFamily="var(--sans)" fontSize="13.5" fontWeight="700" fill="var(--ink)">
            Tier 2 · FastAPI (:8001)
          </text>
          <text x="372" y="78" fontFamily="var(--sans)" fontSize="10.5" fill="var(--mute)">
            MiniLM-L6 (512 tokens, kept from end)
          </text>

          <rect x="372" y="90" width="224" height="52" rx="5" fill="var(--soft)" stroke="var(--line)" />
          <text x="382" y="107" fontFamily="var(--mono)" fontSize="10" fill="var(--ink)">
            ≥ 0.99 → scam (ALERT)
          </text>
          <text x="382" y="121" fontFamily="var(--mono)" fontSize="10" fill="var(--red)">
            0.06–0.99 → uncertain (Tier 3)
          </text>
          <text x="382" y="135" fontFamily="var(--mono)" fontSize="10" fill="var(--mute)">
            &lt; 0.06 → benign (keep listening)
          </text>

          {/* Arrow: Tier 2 -> Tier 3 */}
          <line x1="484" y1="154" x2="484" y2="194" stroke="var(--red)" strokeWidth="1.4" markerEnd="url(#ss-arr-red)" />
          <rect x="412" y="162" width="144" height="22" rx="4" fill="var(--bg)" />
          <text x="418" y="176" fontFamily="var(--mono)" fontSize="9.5" fill="var(--red)">
            only if uncertain · 3s cap
          </text>

          {/* Tier 3 Box */}
          <rect
            x="356"
            y="198"
            width="256"
            height="112"
            rx="8"
            fill="var(--soft)"
            stroke="var(--ink)"
            strokeWidth="1.2"
            strokeDasharray="5 4"
          />
          <text x="372" y="219" fontFamily="var(--mono)" fontSize="9.5" fill="var(--mute)">
            OPTIONAL REFINE · PII MASKED
          </text>
          <text x="372" y="238" fontFamily="var(--sans)" fontSize="13.5" fontWeight="700" fill="var(--ink)">
            Tier 3 · TypeSafe Jev
          </text>
          <text x="372" y="256" fontFamily="var(--sans)" fontSize="10.5" fill="var(--mute)">
            Masks OTPs, accounts &amp; names first
          </text>
          <text x="372" y="272" fontFamily="var(--sans)" fontSize="10.5" fill="var(--mute)">
            4 Noul checks (impersonation / threat)
          </text>
          <text x="372" y="294" fontFamily="var(--mono)" fontSize="9.5" fill="var(--ink)">
            Error / timeout → keeps WATCH
          </text>

          {/* Arrow: Android -> Backend routed cleanly below Tier 3 */}
          <path
            d="M 130 324 L 130 346 L 774 346 L 774 328"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="1.4"
            markerEnd="url(#ss-arr)"
          />
          <rect x="336" y="336" width="232" height="18" rx="3" fill="var(--bg)" />
          <text x="344" y="349" fontFamily="var(--mono)" fontSize="9.5" fill="var(--ink)">
            on hang-up → PATCH final risk_level
          </text>

          {/* Column 3: Backend + DB */}
          <rect
            x="664"
            y="138"
            width="218"
            height="186"
            rx="8"
            fill="var(--card)"
            stroke="var(--line)"
            strokeWidth="1.4"
          />
          <text x="680" y="160" fontFamily="var(--mono)" fontSize="9.5" fill="var(--mute)">
            NO TRANSCRIPTS STORED
          </text>
          <text x="680" y="180" fontFamily="var(--sans)" fontSize="13.5" fontWeight="700" fill="var(--ink)">
            Backend · FastAPI (:8000)
          </text>
          <text x="680" y="198" fontFamily="var(--sans)" fontSize="10.5" fill="var(--mute)">
            Auth, Twilio routing, call history
          </text>

          <rect x="680" y="212" width="186" height="44" rx="5" fill="var(--soft)" stroke="var(--line)" />
          <text x="690" y="230" fontFamily="var(--mono)" fontSize="10" fill="var(--ink)">
            PATCH /v1/calls/&#123;id&#125;
          </text>
          <text x="690" y="245" fontFamily="var(--sans)" fontSize="9.5" fill="var(--mute)">
            Saves final risk (no downgrade)
          </text>

          <rect x="680" y="266" width="186" height="42" rx="5" fill="var(--soft)" stroke="var(--line)" />
          <text x="690" y="284" fontFamily="var(--sans)" fontSize="10.5" fontWeight="600" fill="var(--ink)">
            PostgreSQL 16 + Redis 7
          </text>
          <text x="690" y="299" fontFamily="var(--sans)" fontSize="9.5" fill="var(--mute)">
            Metadata &amp; JWT sessions only
          </text>

          {/* Explicit isolation badge between Tier 2 and Backend */}
          <line
            x1="612"
            y1="88"
            x2="720"
            y2="134"
            stroke="var(--line)"
            strokeWidth="1.2"
            strokeDasharray="3 4"
          />
          <rect x="646" y="48" width="204" height="38" rx="5" fill="var(--soft)" stroke="var(--line)" />
          <text x="658" y="64" fontFamily="var(--mono)" fontSize="9.5" fontWeight="600" fill="var(--red)">
            ISOLATED BY DESIGN
          </text>
          <text x="658" y="78" fontFamily="var(--sans)" fontSize="10" fill="var(--mute)">
            Tier 2 &amp; Backend never talk directly
          </text>
        </svg>
      </div>
      <figcaption className="ss-diag-cap">
        Audio stays inside the phone except for the standard Twilio call stream. Recent transcript text leaves the device
        only when Tier 1 escalates to Tier 2, and Tier 2 discards it immediately after scoring.
      </figcaption>
    </figure>
  );
}

export function EscalationFlowDiagram() {
  return (
    <figure className="ss-diag">
      <div className="ss-diag-head">
        <b>Figure 02 · Policy Engine Decision Flow (S1–S9)</b>
        <span>One caller-utterance loop · Zero alert on Tier 1 alone</span>
      </div>
      <div className="ss-diag-scroll">
        <svg
          className="ss-diag-svg"
          viewBox="0 0 860 392"
          role="img"
          aria-label="Escalation policy flowchart: caller utterance runs Tier 1, policy checks for new warning signal or 60s/30s checkpoint, calls Tier 2, and maps scam, uncertain, benign, or unavailable to Alert, Watch, or Continue."
        >
          <defs>
            <marker id="es-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--ink)" />
            </marker>
            <marker
              id="es-arr-red"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--red)" />
            </marker>
          </defs>

          {/* Node 1: Caller utterance + Tier 1 */}
          <rect x="20" y="140" width="154" height="84" rx="7" fill="var(--soft)" stroke="var(--ink)" strokeWidth="1.3" />
          <text x="32" y="160" fontFamily="var(--mono)" fontSize="9.5" fill="var(--mute)">
            ON CALLER SPEECH
          </text>
          <text x="32" y="179" fontFamily="var(--sans)" fontSize="12.5" fontWeight="700" fill="var(--ink)">
            Tier 1 On-Device
          </text>
          <text x="32" y="196" fontFamily="var(--sans)" fontSize="10.5" fill="var(--mute)">
            LR score (≥ 0.26 sticky)
          </text>
          <text x="32" y="211" fontFamily="var(--sans)" fontSize="10.5" fill="var(--mute)">
            + critical rules + negated
          </text>

          <line x1="174" y1="182" x2="206" y2="182" stroke="var(--ink)" strokeWidth="1.3" markerEnd="url(#es-arr)" />

          {/* Node 2: Guard */}
          <rect x="210" y="146" width="136" height="72" rx="7" fill="var(--card)" stroke="var(--line)" strokeWidth="1.3" />
          <text x="222" y="167" fontFamily="var(--sans)" fontSize="11.5" fontWeight="600" fill="var(--ink)">
            Already ALERT or
          </text>
          <text x="222" y="182" fontFamily="var(--sans)" fontSize="11.5" fontWeight="600" fill="var(--ink)">
            request in flight?
          </text>
          <text x="222" y="203" fontFamily="var(--mono)" fontSize="10" fill="var(--mute)">
            Yes → keep listening
          </text>

          <line x1="346" y1="182" x2="380" y2="182" stroke="var(--ink)" strokeWidth="1.3" markerEnd="url(#es-arr)" />
          <text x="352" y="174" fontFamily="var(--mono)" fontSize="9.5" fill="var(--ink)">
            No
          </text>

          {/* Node 3: Policy Engine trigger */}
          <rect x="384" y="120" width="174" height="124" rx="8" fill="var(--card)" stroke="var(--ink)" strokeWidth="1.6" />
          <text x="398" y="142" fontFamily="var(--mono)" fontSize="9.5" fontWeight="600" fill="var(--red)">
            POLICY ENGINE
          </text>
          <text x="398" y="162" fontFamily="var(--sans)" fontSize="12.5" fontWeight="700" fill="var(--ink)">
            Should we ask Tier 2?
          </text>
          <text x="398" y="184" fontFamily="var(--sans)" fontSize="10.5" fill="var(--ink)">
            • New warning fingerprint
          </text>
          <text x="398" y="200" fontFamily="var(--sans)" fontSize="10.5" fill="var(--ink)">
            • Or 60s checkpoint
          </text>
          <text x="406" y="214" fontFamily="var(--sans)" fontSize="10" fill="var(--red)">
            (30s once warning seen)
          </text>
          <text x="398" y="233" fontFamily="var(--mono)" fontSize="9.5" fill="var(--mute)">
            Records attempt at dispatch
          </text>

          {/* Loop back down for "Neither" */}
          <path
            d="M 471 244 L 471 296 L 97 296 L 97 228"
            fill="none"
            stroke="var(--mute)"
            strokeWidth="1.2"
            strokeDasharray="4 3"
            markerEnd="url(#es-arr)"
          />
          <rect x="234" y="286" width="144" height="18" rx="3" fill="var(--bg)" />
          <text x="240" y="299" fontFamily="var(--mono)" fontSize="9.5" fill="var(--mute)">
            Neither → keep listening
          </text>

          {/* Branch lines to 4 Tier 2 verdicts */}
          <path d="M 558 152 L 598 58" fill="none" stroke="var(--red)" strokeWidth="1.4" markerEnd="url(#es-arr-red)" />
          <path d="M 558 172 L 598 144" fill="none" stroke="var(--ink)" strokeWidth="1.3" markerEnd="url(#es-arr)" />
          <path d="M 558 192 L 598 232" fill="none" stroke="var(--ink)" strokeWidth="1.3" markerEnd="url(#es-arr)" />
          <path
            d="M 558 212 L 598 320"
            fill="none"
            stroke="var(--mute)"
            strokeWidth="1.3"
            strokeDasharray="4 3"
            markerEnd="url(#es-arr)"
          />

          {/* Outcome 1: SCAM */}
          <rect x="602" y="24" width="238" height="68" rx="7" fill="var(--card)" stroke="var(--red)" strokeWidth="1.6" />
          <text x="616" y="45" fontFamily="var(--mono)" fontSize="10.5" fontWeight="600" fill="var(--red)">
            verdict = scam (≥ 0.99)
          </text>
          <text x="616" y="65" fontFamily="var(--sans)" fontSize="12.5" fontWeight="700" fill="var(--ink)">
            ALERT (sticky until hang-up)
          </text>
          <text x="616" y="81" fontFamily="var(--sans)" fontSize="10" fill="var(--mute)">
            Stops further Tier 2 calls
          </text>

          {/* Outcome 2: UNCERTAIN */}
          <rect x="602" y="106" width="238" height="78" rx="7" fill="var(--soft)" stroke="var(--ink)" strokeWidth="1.2" />
          <text x="616" y="126" fontFamily="var(--mono)" fontSize="10.5" fontWeight="600" fill="var(--ink)">
            verdict = uncertain (0.06–0.99)
          </text>
          <text x="616" y="145" fontFamily="var(--sans)" fontSize="11.5" fontWeight="600" fill="var(--ink)">
            Server asks Tier 3 Jev (masked)
          </text>
          <text x="616" y="161" fontFamily="var(--sans)" fontSize="10" fill="var(--mute)">
            scam → ALERT · still unsettled → WATCH
          </text>
          <text x="616" y="175" fontFamily="var(--sans)" fontSize="10" fill="var(--mute)">
            Re-checks at 30s checkpoint
          </text>

          {/* Outcome 3: BENIGN */}
          <rect x="602" y="198" width="238" height="68" rx="7" fill="var(--card)" stroke="var(--line)" strokeWidth="1.2" />
          <text x="616" y="219" fontFamily="var(--mono)" fontSize="10.5" fontWeight="600" fill="var(--ink)">
            verdict = benign (&lt; 0.06)
          </text>
          <text x="616" y="238" fontFamily="var(--sans)" fontSize="12" fontWeight="600" fill="var(--ink)">
            CONTINUE (keep monitoring)
          </text>
          <text x="616" y="254" fontFamily="var(--sans)" fontSize="10" fill="var(--mute)">
            &ldquo;No scam yet&rdquo;, not &ldquo;safe forever&rdquo;
          </text>

          {/* Outcome 4: UNAVAILABLE */}
          <rect
            x="602"
            y="280"
            width="238"
            height="84"
            rx="7"
            fill="var(--soft)"
            stroke="var(--line)"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          <text x="616" y="301" fontFamily="var(--mono)" fontSize="10.5" fontWeight="600" fill="var(--mute)">
            unavailable (10s timeout / offline)
          </text>
          <text x="616" y="320" fontFamily="var(--sans)" fontSize="11.5" fontWeight="600" fill="var(--ink)">
            Critical rule active?
          </text>
          <text x="616" y="336" fontFamily="var(--sans)" fontSize="10" fill="var(--ink)">
            Yes → WATCH (local soft warning)
          </text>
          <text x="616" y="351" fontFamily="var(--sans)" fontSize="10" fill="var(--mute)">
            No → unchanged (never alert on LR alone)
          </text>
        </svg>
      </div>
      <figcaption className="ss-diag-cap">
        Executable reference in <code>escalation.py</code> (unit-tested for scenarios S1–S9, stale reply drops, and
        outages) and ported directly into Kotlin <code>EscalationPolicy.kt</code>.
      </figcaption>
    </figure>
  );
}

export function SharedEvaluatorDiagram() {
  return (
    <figure className="ss-diag">
      <div className="ss-diag-head">
        <b>Figure 03 · Shared Evaluation &amp; Utterance-Replay Contract</b>
        <span>Same splits · Same 4-column CSV · One evaluator</span>
      </div>
      <div className="ss-diag-scroll">
        <svg
          className="ss-diag-svg"
          viewBox="0 0 860 206"
          role="img"
          aria-label="Shared ML collaboration pipeline: immutable mix-v2 snapshot feeds four model families into a 4-column CSV contract scored by one model-independent evaluator."
        >
          <defs>
            <marker id="ev-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--ink)" />
            </marker>
          </defs>

          <rect x="20" y="34" width="184" height="136" rx="7" fill="var(--soft)" stroke="var(--line)" strokeWidth="1.2" />
          <text x="32" y="56" fontFamily="var(--mono)" fontSize="9.5" fill="var(--mute)">
            1 · IMMUTABLE DATA
          </text>
          <text x="32" y="76" fontFamily="var(--sans)" fontSize="12.5" fontWeight="700" fill="var(--ink)">
            mix-v2 Snapshot
          </text>
          <text x="32" y="96" fontFamily="var(--sans)" fontSize="10.5" fill="var(--mute)">
            2,423 calls · SHA-256 verified
          </text>
          <text x="32" y="113" fontFamily="var(--sans)" fontSize="10.5" fill="var(--mute)">
            Source-stratified fixed split
          </text>
          <text x="32" y="132" fontFamily="var(--mono)" fontSize="9.5" fill="var(--ink)">
            198 hard-neg · 76 late-reveal
          </text>
          <text x="32" y="148" fontFamily="var(--mono)" fontSize="9.5" fill="var(--mute)">
            checkpoints: 10s – 240s
          </text>

          <line x1="204" y1="102" x2="232" y2="102" stroke="var(--ink)" strokeWidth="1.3" markerEnd="url(#ev-arr)" />

          <rect x="236" y="34" width="182" height="136" rx="7" fill="var(--card)" stroke="var(--line)" strokeWidth="1.2" />
          <text x="248" y="56" fontFamily="var(--mono)" fontSize="9.5" fill="var(--mute)">
            2 · CANDIDATE MODELS
          </text>
          <text x="248" y="76" fontFamily="var(--sans)" fontSize="12.5" fontWeight="700" fill="var(--ink)">
            4 Isolated Pipelines
          </text>
          <text x="248" y="98" fontFamily="var(--sans)" fontSize="11" fill="var(--ink)">
            • Heuristic Rules (Mac)
          </text>
          <text x="248" y="115" fontFamily="var(--sans)" fontSize="11" fill="var(--ink)">
            • TF-IDF + LR (Danny)
          </text>
          <text x="248" y="132" fontFamily="var(--sans)" fontSize="11" fill="var(--ink)">
            • MiniLM-L6 512 (Jin)
          </text>
          <text x="248" y="149" fontFamily="var(--sans)" fontSize="11" fill="var(--ink)">
            • MobileBERT (Danny)
          </text>

          <line x1="418" y1="102" x2="446" y2="102" stroke="var(--ink)" strokeWidth="1.3" markerEnd="url(#ev-arr)" />

          <rect x="450" y="34" width="184" height="136" rx="7" fill="var(--card)" stroke="var(--ink)" strokeWidth="1.5" />
          <text x="462" y="56" fontFamily="var(--mono)" fontSize="9.5" fill="var(--red)">
            3 · COMMON CONTRACT
          </text>
          <text x="462" y="76" fontFamily="var(--sans)" fontSize="12.5" fontWeight="700" fill="var(--ink)">
            4-Column Prediction CSV
          </text>
          <text x="462" y="100" fontFamily="var(--mono)" fontSize="10.5" fill="var(--ink)">
            call_id
          </text>
          <text x="462" y="116" fontFamily="var(--mono)" fontSize="10.5" fill="var(--ink)">
            prefix_end_sec
          </text>
          <text x="462" y="132" fontFamily="var(--mono)" fontSize="10.5" fill="var(--ink)">
            score · predicted_label
          </text>
          <text x="462" y="153" fontFamily="var(--sans)" fontSize="10" fill="var(--mute)">
            No model code imported
          </text>

          <line x1="634" y1="102" x2="662" y2="102" stroke="var(--ink)" strokeWidth="1.3" markerEnd="url(#ev-arr)" />

          <rect x="666" y="34" width="174" height="136" rx="7" fill="var(--soft)" stroke="var(--ink)" strokeWidth="1.3" />
          <text x="678" y="56" fontFamily="var(--mono)" fontSize="9.5" fill="var(--mute)">
            4 · ONE EVALUATOR
          </text>
          <text x="678" y="76" fontFamily="var(--sans)" fontSize="12.5" fontWeight="700" fill="var(--ink)">
            evaluate.py + Replay
          </text>
          <text x="678" y="98" fontFamily="var(--sans)" fontSize="10.5" fill="var(--ink)">
            • Call &amp; prefix F1 / recall
          </text>
          <text x="678" y="115" fontFamily="var(--sans)" fontSize="10.5" fill="var(--ink)">
            • Benign &amp; hard-neg FPR
          </text>
          <text x="678" y="132" fontFamily="var(--sans)" fontSize="10.5" fill="var(--ink)">
            • Time-to-alert (10w steps)
          </text>
          <text x="678" y="149" fontFamily="var(--sans)" fontSize="10.5" fill="var(--ink)">
            • Tier 2 calls / min cost
          </text>
        </svg>
      </div>
      <figcaption className="ss-diag-cap">
        Every teammate runs their own training code in <code>candidates/&lt;name&gt;/</code>, while{" "}
        <code>evaluate.py</code> and <code>escalation_replay.py</code> guarantee apples-to-apples comparisons.
      </figcaption>
    </figure>
  );
}
