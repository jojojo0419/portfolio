import type { Metadata } from "next";
import Link from "next/link";
import { InteractiveEffects } from "@/components/InteractiveEffects";
import { ScanScamDeepDive } from "@/components/scanscam/ScanScamDeepDive";
import { ScanScamHeaderAndSummary } from "@/components/scanscam/ScanScamHeaderAndSummary";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: `ScanScam · ML Architecture Case Study — ${profile.name}`,
  description:
    "How ScanScam detects phone scams in real time using an on-device Tier 1 gate, an adaptive 60s/30s escalation policy, MiniLM + PII-masked Tier 3 verification, and a shared ML evaluator.",
};

export default function ScanScamCasePage() {
  return (
    <>
      <section className="sec ds-case-page" id="scanscam" aria-labelledby="scanscam-title">
        <div className="ds-crumb">
          <Link href="/#scanscam" className="ds-back-link">
            ← Back to portfolio
          </Link>
          <span className="ds-crumb-meta">ML Architecture Case Study · 4 min read</span>
        </div>

        <ScanScamHeaderAndSummary headingAs="h1" />
        <ScanScamDeepDive />

        <div className="ds-case-foot">
          <Link href="/#scanscam" className="ds-back-link">
            ← Back to portfolio
          </Link>
          <Link href="/#side" className="ds-next-link">
            Next: Contributions →
          </Link>
        </div>
      </section>
      <InteractiveEffects />
    </>
  );
}
