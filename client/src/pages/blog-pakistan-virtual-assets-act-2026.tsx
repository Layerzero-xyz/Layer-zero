import { ArrowLeft } from "lucide-react";

const sections = [
  {
    heading: "What the Act actually does",
    paragraphs: [
      "The legislation grants PVARA authority to issue, suspend, and revoke licenses for all Virtual Asset Service Providers operating in or targeting Pakistan, including exchanges, custodians, wallet providers, token issuers, and investment platforms. The authority can now acquire property, enter contracts, levy fees, impose administrative sanctions, and maintain a dedicated regulatory fund.",
      "The Act also places PVARA at the center of Pakistan's AML and CFT architecture, requiring it to enforce compliance in line with the Anti-Money Laundering Act 2010 and FATF recommendations, in formal coordination with SBP, SECP, and the Financial Monitoring Unit.",
      "Criminal penalties are now in force. Operating without a license carries fines of up to PKR 50 million and imprisonment of up to five years. Promoting or distributing unauthorized digital assets carries fines up to PKR 25 million and prison terms of up to three years."
    ]
  },
  {
    heading: "Two provisions that deserve more attention than they are getting",
    paragraphs: [
      "The first is the Sharia compliance requirement. The Act mandates that VASP services comply with Islamic finance principles, overseen by a formally constituted Sharia Advisory Committee. Instruments involving interest payments, excessive uncertainty, or speculative structures will require substantive review before they can be offered in Pakistan.",
      "The second is the jurisdictional prerequisite for full licensing. PVARA has stipulated that applicants must already be recognized by a major regulatory jurisdiction, with the US, EU, and Singapore cited as reference markets."
    ]
  },
  {
    heading: "What has not changed yet",
    paragraphs: [
      "Full licensing regulations, including detailed capital requirements, application timelines, and ongoing supervisory obligations, have not yet been published. The Binance and HTX NOCs issued in December 2025 remain in preparatory status.",
      "Fiat on- and off-ramps remain structurally restricted pending SBP's formal response to the new legislative framework."
    ]
  },
  {
    heading: "What firms should do now",
    paragraphs: [
      "If you hold an NOC, the priority is completing goAML registration, incorporating your local entity through SECP, and ensuring your compliance architecture is ready for the full application process when detailed licensing rules are published.",
      "If you are assessing Pakistan entry and do not yet hold an NOC, the criminal penalty provisions in the Act apply from Gazette publication date. Unlicensed operation targeting Pakistani users is now a statutory offense."
    ]
  }
];

export default function BlogPakistanVirtualAssetsAct2026() {
  return (
    <main className="min-h-screen bg-background">
      <title>Pakistan Passes the Virtual Assets Act 2026 | Layer Zero</title>
      <div className="max-w-4xl mx-auto px-6 md:px-12 py-24 md:py-32">
        <a href="/" className="inline-flex items-center gap-2 text-sm text-black/55 hover:text-primary transition-colors mb-10" data-testid="link-back-home">
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </a>

        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-primary font-medium mb-4" data-testid="text-blog-category">Policy & Regulation</p>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight leading-[1.08] text-black" data-testid="text-blog-page-title">
            Pakistan Passes the Virtual Assets Act 2026: What Changes, What Doesn't, and What Firms Must Do Now
          </h1>
          <div className="flex items-center gap-4 mt-6 text-sm text-black/50">
            <span data-testid="text-blog-page-date">Published Date: 6th March 2026</span>
          </div>
        </div>

        <div className="rounded-2xl border border-black/[0.08] bg-black/[0.02] p-6 md:p-10 space-y-10">
          <p className="text-base md:text-lg text-black/70 leading-relaxed" data-testid="text-blog-intro">
            Pakistan's parliament passed the Virtual Assets Act 2026 on March 6, clearing both the Senate and the National Assembly before being signed into law by President Asif Ali Zardari. With that signature, the Pakistan Virtual Assets Regulatory Authority transitions from a temporary body created by presidential ordinance into a permanent, statutory regulator with full enforcement powers over the country's digital asset sector.
          </p>

          <p className="text-base md:text-lg text-black/70 leading-relaxed">
            This is the most consequential legislative development in Pakistan's financial history as it relates to digital assets. It deserves a careful reading, not a headline.
          </p>

          {sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-xl md:text-2xl font-medium text-black" data-testid={`text-section-${section.heading}`}>
                {section.heading}
              </h2>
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