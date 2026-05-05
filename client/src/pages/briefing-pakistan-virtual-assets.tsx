import { ArrowLeft } from "lucide-react";

export default function BriefingPakistanVirtualAssets() {
  return (
    <main className="min-h-screen bg-background">
      <title>Pakistan Virtual Assets Regulatory Briefing | Layer Zero</title>
      <div className="max-w-4xl mx-auto px-6 md:px-12 py-24 md:py-32">
        <a href="/" className="inline-flex items-center gap-2 text-sm text-black/55 hover:text-primary transition-colors mb-10" data-testid="link-back-home">
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </a>
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-primary font-medium mb-4">Briefing</p>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight leading-[1.08] text-black" data-testid="text-briefing-title">
            Pakistan Virtual Assets Regulatory Briefing
          </h1>
          <p className="mt-6 text-base md:text-lg text-black/60 leading-relaxed max-w-3xl" data-testid="text-briefing-summary">
            A structured briefing on Pakistan's virtual asset regulatory framework from July 2025 to April 2026, prepared for compliance teams, legal counsel, and market entry leads.
          </p>
        </div>
        <div className="rounded-2xl border border-black/[0.08] bg-black/[0.02] p-6 md:p-10 space-y-8">
          <p className="text-base md:text-lg text-black/70 leading-relaxed">
            This briefing is best presented as a dedicated reference page rather than a blog post because it is a structured document with sections, tables, and a timeline.
          </p>
          <div className="grid gap-4">
            <div className="rounded-xl border border-black/[0.06] p-4">
              <p className="text-sm font-medium text-black">01 — Why This Briefing Exists</p>
              <p className="text-sm text-black/60 mt-2">Pakistan moved from a restrictive posture to permanent legislation, an active regulator, a sandbox, and banking access for licensed firms.</p>
            </div>
            <div className="rounded-xl border border-black/[0.06] p-4">
              <p className="text-sm font-medium text-black">02 — Timeline Overview</p>
              <p className="text-sm text-black/60 mt-2">Crypto Council, PVARA ordinance, NOCs, Virtual Assets Act 2026, sandbox launch, and SBP Circular No. 10.</p>
            </div>
            <div className="rounded-xl border border-black/[0.06] p-4">
              <p className="text-sm font-medium text-black">03 — What Firms Must Do Now</p>
              <p className="text-sm text-black/60 mt-2">NOC holders, sandbox applicants, and market entry teams all have different immediate priorities before full licensing begins.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}