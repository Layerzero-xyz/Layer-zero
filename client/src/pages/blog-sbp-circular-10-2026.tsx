import { ArrowLeft } from "lucide-react";

const sections = [
  {
    heading: "What Circular No. 10 actually permits",
    paragraphs: [
      "The circular is precise. SBP-regulated entities, meaning banks and other financial institutions supervised by the central bank, may now open bank accounts for VASPs that hold a valid PVARA license.",
      "Before onboarding any VASP as a client, a bank must obtain a copy of the entity's valid PVARA license and independently verify its authenticity with the regulator. Regulated entities must open separate transactional accounts, described in the circular as Client Money Accounts (CMAs), to settle authorized VASP transactions.",
      "Banks may also open limited-purpose accounts for entities that hold PVARA NOCs, enabling them to complete the formal incorporation and AML registration steps required to progress toward a full license."
    ]
  },
  {
    heading: "Why this is structurally important",
    paragraphs: [
      "The SBP circular closes the most critical infrastructure gap in Pakistan's virtual asset framework. Legislation without banking access is regulatory architecture with no commercial floor.",
      "The Virtual Assets Act 2026 created the legal container. PVARA's sandbox and NOC framework created the entry pathway. The SBP circular provides the financial plumbing that makes compliant commercial operation actually possible."
    ]
  },
  {
    heading: "What remains unresolved",
    paragraphs: [
      "The circular applies to licensed VASPs. No exchange is yet fully licensed. Binance and HTX hold NOCs and are progressing through the preparatory phase, but full VASP licenses have not yet been issued and detailed licensing regulations have not yet been published.",
      "The practical question for the market is timing. When PVARA publishes its full licensing regulations and begins issuing VASP licenses, the banking framework created by Circular No. 10 becomes commercially operational."
    ]
  }
];

export default function BlogSbpCircular102026() {
  return (
    <main className="min-h-screen bg-background">
      <title>SBP Issues Circular No. 10 | Layer Zero</title>
      <div className="max-w-4xl mx-auto px-6 md:px-12 py-24 md:py-32">
        <a href="/" className="inline-flex items-center gap-2 text-sm text-black/55 hover:text-primary transition-colors mb-10" data-testid="link-back-home">
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </a>

        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-primary font-medium mb-4">Policy & Regulation</p>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight leading-[1.08] text-black" data-testid="text-blog-page-title">
            SBP Issues Circular No. 10: The Banking Ban Is Lifted. Here Is Exactly What That Means.
          </h1>
          <div className="flex items-center gap-4 mt-6 text-sm text-black/50">
            <span data-testid="text-blog-page-date">Published Date: 15th April 2026</span>
          </div>
        </div>

        <div className="rounded-2xl border border-black/[0.08] bg-black/[0.02] p-6 md:p-10 space-y-10">
          <p className="text-base md:text-lg text-black/70 leading-relaxed">
            On April 14, 2026, the State Bank of Pakistan issued Circular No. 10, formally rescinding its 2018 directive that had barred banks and financial institutions from dealing with virtual currencies and tokens. Effective immediately, regulated financial institutions may now open bank accounts for entities licensed by PVARA as Virtual Asset Service Providers.
          </p>
          <p className="text-base md:text-lg text-black/70 leading-relaxed">
            Eight years of banking exclusion, ended by a single circular. The significance is real. So are the conditions attached to it. Both deserve equal attention.
          </p>

          {sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-xl md:text-2xl font-medium text-black">{section.heading}</h2>
              <div className="space-y-4">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-base md:text-lg text-black/65 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}