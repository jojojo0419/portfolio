import type { Metadata } from "next";
import Link from "next/link";
import { InteractiveEffects } from "@/components/InteractiveEffects";
import { DesignSystemDeepDive } from "@/components/dost11/DesignSystemDeepDive";
import { DesignSystemHeaderAndSummary } from "@/components/dost11/DesignSystemHeaderAndSummary";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: `DOST11 · Design System Case Study — ${profile.name}`,
  description:
    "How DOST11 rebuilt its UI foundation on Tailwind CSS v4 and daisyUI v5 across Rails and React with hand-tuned OKLCH light/dark themes, cross-stack dark mode sync, and AI-assisted domain migration.",
};

export default function Dost11DesignSystemCasePage() {
  return (
    <>
      <section className="sec ds-case-page" id="dost11" aria-labelledby="dost11-ds-title">
        <div className="ds-crumb">
          <Link href="/#dost11" className="ds-back-link">
            ← Back to portfolio
          </Link>
          <span className="ds-crumb-meta">Engineering Case Study · 5 min read</span>
        </div>

        <DesignSystemHeaderAndSummary headingAs="h1" />
        <DesignSystemDeepDive />

        <div className="ds-case-foot">
          <Link href="/#dost11" className="ds-back-link">
            ← Back to portfolio
          </Link>
          <Link href="/#scanscam" className="ds-next-link">
            Next: ScanScam →
          </Link>
        </div>
      </section>
      <InteractiveEffects />
    </>
  );
}
