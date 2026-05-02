import { ArrowLeft } from "lucide-react";

const sections = [
  {
    heading: "What the sandbox is and what it is not",
    paragraphs: [
      "A regulatory sandbox is a structured testing environment, not a licensing shortcut. It allows approved participants to operate with real users, within defined limits, under active PVARA oversight, before committing to the full compliance burden of a VASP license.",
      "Participants are required to submit regular progress reports, maintain governance and cybersecurity standards throughout the testing phase, and demonstrate a credible exit or transition strategy.",
      "PVARA has been deliberate about what the sandbox covers. The first phase focuses on asset-referenced token issuance, tokenization of physical and financial assets, stablecoin infrastructure, remittances and cross-border payment rails, and on- and off-ramp infrastructure connecting fiat and digital asset systems."
    ]
  },
  {
    heading: "Who can participate",
    paragraphs: [
      "PVARA has designed eligibility to be inclusive by type but demanding by readiness. The sandbox is open to blockchain startups, fintech companies, financial institutions, technology providers, and international digital asset firms.",
      "What the regulator is assessing is operational readiness, the strength of governance and risk management frameworks, cybersecurity architecture, and KYC and AML compliance posture.",
      "Applicants must submit a detailed proposal covering their product, risk framework, testing plan, and exit or licensing transition strategy."
    ]
  },
  {
    heading: "The promotional activities directive",
    paragraphs: [
      "PVARA issued a directive requiring all virtual asset promotional and marketing activities during the transition period to obtain prior NOC from PVARA. This applies immediately.",
      "Exchanges, token issuers, and digital asset platforms cannot run Pakistan-facing marketing campaigns without prior regulatory clearance, regardless of whether they hold an NOC or are in the sandbox pipeline."
    ]
  },
  {
    heading: "The institutional signals from the April 7 meeting",
    paragraphs: [
      "PVARA's first formal authority meeting brought together the Deputy Governor of SBP, the SECP Chairman, the Additional Secretary of Finance, the Secretary of Law and Justice, and the Chairman of the National AML-CFT Authority. Finance Minister Aurangzeb attended on special invitation and called explicitly for fast-tracking the licensing regime.",
      "The composition of that meeting is itself a signal. PVARA is not operating as an isolated regulator. It is functioning as the coordination point for a whole-of-government framework."
    ]
  }
];

export default function BlogPvaraSandbox2026() {
  return (
    <main className="min-h-screen bg-background">
      <title>PVARA Opens Its Regulatory Sandbox | Layer Zero</title>
      <div className="max-w-4xl mx-auto px-6 md:px-12 py-24 md:py-32">
        <a href="/" className="inline-flex items-center gap-2 text-sm text-black/55 hover:text-primary transition-colors mb-10" data-testid="link-back-home">
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </a>

        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-primary font-medium mb-4">Policy & Regulation</p>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight leading-[1.08] text-black" data-testid="text-blog-page-title">
            PVARA Opens Its Regulatory Sandbox: What It Covers, Who Can Apply, and Why It Matters
          </h1>
          <div className="flex items-center gap-4 mt-6 text-sm text-black/50">
            <span data-testid="text-blog-page-date">Published Date: 7th April 2026</span>
          </div>
        </div>

        <div className="rounded-2xl border border-black/[0.08] bg-black/[0.02] p-6 md:p-10 space-y-10">
          <p className="text-base md:text-lg text-black/70 leading-relaxed">
            On April 7, 2026, PVARA convened its first formal authority meeting under the Virtual Assets Act 2026 and confirmed the launch of Pakistan's regulatory sandbox for virtual assets. The sandbox had been announced in late February and formally opened for applications in the weeks following.
          </p>
          <p className="text-base md:text-lg text-black/70 leading-relaxed">
            Taken together with the passage of the Act, this represents the shift from legislative design to operational execution. For firms that have been watching Pakistan's regulatory trajectory, the sandbox is the first concrete mechanism through which market participation under supervision becomes possible.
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