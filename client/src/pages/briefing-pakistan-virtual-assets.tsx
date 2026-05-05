import { ArrowLeft } from "lucide-react";

export default function BriefingPakistanVirtualAssets() {
  return (
    <main className="min-h-screen bg-background">
      <title>Pakistan Virtual Assets Regulatory Briefing | Layer Zero</title>
      <div className="max-w-5xl mx-auto px-6 md:px-12 py-24 md:py-32">
        <a href="/" className="inline-flex items-center gap-2 text-sm text-black/55 hover:text-primary transition-colors mb-10" data-testid="link-back-home">
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </a>
        <div className="mb-12 space-y-6">
          <p className="text-xs uppercase tracking-[0.25em] text-primary font-medium">Briefing</p>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight leading-[1.08] text-black" data-testid="text-briefing-title">
            Pakistan Virtual Assets Regulatory Briefing
          </h1>
          <p className="text-base md:text-lg text-black/60 leading-relaxed max-w-4xl" data-testid="text-briefing-summary">
            A structured briefing on Pakistan's virtual asset regulatory framework from July 2025 to April 2026, prepared for compliance teams, legal counsel, and market entry leads at virtual asset service providers.
          </p>
          <div className="text-sm text-black/45">April 2026 · Prepared by Layer Zero · info@layer-zero.xyz | layer-zero.xyz</div>
        </div>

        <div className="space-y-10">
          <section className="rounded-2xl border border-black/[0.08] bg-black/[0.02] p-6 md:p-10 space-y-5">
            <p className="text-xs uppercase tracking-[0.25em] text-primary font-medium">01</p>
            <h2 className="text-2xl md:text-3xl font-medium text-black">Why This Briefing Exists</h2>
            <p className="text-base md:text-lg text-black/70 leading-relaxed">
              Pakistan has undergone a significant regulatory shift in its approach to virtual assets. Between February 2025 and April 2026, the country moved from a position where its Finance Ministry stated crypto would "never be legalized" to a jurisdiction with permanent virtual asset legislation, an active regulator, a functioning sandbox, and a central bank circular permitting banks to serve licensed crypto firms.
            </p>
            <p className="text-base md:text-lg text-black/70 leading-relaxed">
              That shift happened fast. The implications of this shift are still being understood by international compliance and legal teams.
            </p>
            <p className="text-base md:text-lg text-black/70 leading-relaxed">
              This briefing exists to close that gap. It is not a promotional document. It is a structured account of what happened, in sequence, with a clear read on what each development means for virtual asset service providers considering or actively pursuing Pakistan market entry.
            </p>
            <div className="rounded-xl border border-black/[0.06] bg-white p-5">
              <p className="text-sm md:text-base text-black/70 leading-relaxed">
                Pakistan ranks third globally in crypto adoption. Annual digital asset trading volumes linked to the country exceed $300 billion. A large portion of this activity has historically taken place through informal channels. The regulatory framework now exists to change that.
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-black/[0.08] bg-black/[0.02] p-6 md:p-10 space-y-5">
            <p className="text-xs uppercase tracking-[0.25em] text-primary font-medium">02</p>
            <h2 className="text-2xl md:text-3xl font-medium text-black">Pakistan Crypto Council Established</h2>
            <div className="text-sm text-black/45">February 2025</div>
            <p className="text-base md:text-lg text-black/70 leading-relaxed">
              The Pakistan Crypto Council was officially announced by the Finance Ministry in late February 2025 and formally launched on 14 March 2025. It operates under the Ministry of Finance with input from the State Bank of Pakistan, SECP, and other federal agencies.
            </p>
            <p className="text-base md:text-lg text-black/70 leading-relaxed">
              Finance Minister Muhammad Aurangzeb was appointed head of the council, with Bilal Bin Saqib serving as CEO. On 7 April 2025, Binance co-founder Changpeng Zhao was appointed strategic adviser. On 26 May 2025, Bilal Bin Saqib was appointed Special Assistant to the Prime Minister on Blockchain and Cryptocurrency, with the rank of Minister of State.
            </p>
            <div className="rounded-xl border border-black/[0.06] bg-white p-5">
              <p className="text-sm font-medium text-black mb-2">What this meant for the market</p>
              <p className="text-sm text-black/65 leading-relaxed">
                The PCC represented the first time Pakistan had a coordinated, multi-agency body with a mandate to develop policy and regulation for digital assets. It signaled political will at the highest level. Previous regulatory activity had been fragmented across SBP, SECP, and FIA with no unified direction.
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-black/[0.08] bg-black/[0.02] p-6 md:p-10 space-y-5">
            <p className="text-xs uppercase tracking-[0.25em] text-primary font-medium">03</p>
            <h2 className="text-2xl md:text-3xl font-medium text-black">PVARA Established by Ordinance</h2>
            <div className="text-sm text-black/45">July 8, 2025</div>
            <p className="text-base md:text-lg text-black/70 leading-relaxed">
              On July 8, 2025, President Asif Ali Zardari promulgated the Pakistan Virtual Assets Ordinance 2025, creating the Pakistan Virtual Assets Regulatory Authority as an autonomous federal regulator for the virtual asset sector.
            </p>
            <div className="grid gap-4">
              <div className="rounded-xl border border-black/[0.06] bg-white p-5">
                <p className="text-sm font-medium text-black mb-2">Structure of the authority</p>
                <p className="text-sm text-black/65 leading-relaxed">
                  PVARA is governed by an 11-member board comprising the SBP Governor, SECP Chairman, FBR, FIA Director General, Digital Pakistan Authority, key federal secretaries from Finance, Law, and IT, and two independent directors. This structure ensures coordination across key regulatory and enforcement bodies including SBP, SECP, FBR, and FIA.
                </p>
              </div>
              <div className="rounded-xl border border-black/[0.06] bg-white p-5">
                <p className="text-sm font-medium text-black mb-2">Scope and definitions</p>
                <p className="text-sm text-black/65 leading-relaxed">
                  The Ordinance defines virtual assets as digital representations of value that can be traded, transferred, or used for payment or investment. Virtual assets are explicitly not legal tender. All VASPs, including exchanges, custodians, wallet providers, token issuers, and investment platforms, are required to obtain a PVARA license.
                </p>
              </div>
              <div className="rounded-xl border border-black/[0.06] bg-white p-5">
                <p className="text-sm font-medium text-black mb-2">Critical provisions requiring attention</p>
                <ul className="space-y-2 text-sm text-black/65 leading-relaxed">
                  <li>Sharia compliance: All VASP services must comply with Islamic finance principles, overseen by a formal Sharia Advisory Committee.</li>
                  <li>Jurisdictional prerequisite: PVARA requires applicants to already hold recognition from a major regulatory jurisdiction.</li>
                  <li>Criminal penalties: Unlicensed operation carries fines of up to PKR 50 million and imprisonment of up to five years.</li>
                </ul>
              </div>
            </div>
            <div className="rounded-xl border border-black/[0.06] bg-white p-5">
              <p className="text-sm text-black/65 leading-relaxed">
                As a presidential ordinance, the legislation was initially valid for 120 days. It was subsequently extended by the Senate and ultimately converted into permanent statute through the Virtual Assets Act 2026 in March 2026.
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-black/[0.08] bg-black/[0.02] p-6 md:p-10 space-y-5">
            <p className="text-xs uppercase tracking-[0.25em] text-primary font-medium">04</p>
            <h2 className="text-2xl md:text-3xl font-medium text-black">First NOCs Issued to Binance and HTX</h2>
            <div className="text-sm text-black/45">December 12, 2025</div>
            <p className="text-base md:text-lg text-black/70 leading-relaxed">
              On December 12, 2025, PVARA issued No Objection Certificates to Binance and HTX following a formal review of their governance structures, compliance frameworks, and risk management controls. Separately, the Finance Ministry announced an MoU with Binance to explore the tokenization of up to $2 billion in sovereign assets.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-black/[0.06] bg-white p-5">
                <p className="text-sm font-medium text-black mb-2">What an NOC permits</p>
                <ul className="space-y-2 text-sm text-black/65 leading-relaxed">
                  <li>Registration on the Financial Monitoring Unit's goAML anti-money laundering system</li>
                  <li>Incorporation of a regulated local subsidiary through SECP</li>
                  <li>Submission of a full VASP license application once detailed licensing regulations are finalized</li>
                </ul>
              </div>
              <div className="rounded-xl border border-black/[0.06] bg-white p-5">
                <p className="text-sm font-medium text-black mb-2">What an NOC does not permit</p>
                <ul className="space-y-2 text-sm text-black/65 leading-relaxed">
                  <li>Offering services to Pakistani users</li>
                  <li>Processing transactions through local banking rails</li>
                  <li>Any form of commercial operations</li>
                </ul>
              </div>
            </div>
            <div className="rounded-xl border border-black/[0.06] bg-white p-5">
              <p className="text-sm text-black/65 leading-relaxed">
                PVARA has been explicit on the distinction. The NOC phase is a compliance filter, not a market entry confirmation. Chairman Bilal Bin Saqib stated that compliance strength will be the determining factor for which exchanges advance toward full licensing.
              </p>
            </div>
            <div className="rounded-xl border border-black/[0.06] bg-white p-5">
              <p className="text-sm font-medium text-black mb-2">Marketing Activities Directive</p>
              <p className="text-sm text-black/65 leading-relaxed">
                PVARA issued a directive requiring all virtual asset promotional and marketing activities targeting Pakistan to obtain prior NOC from PVARA during the transition period. This applies to geo-targeted advertising, local social media campaigns, and any Pakistan-facing marketing. Any such activity without prior clearance is considered non-compliant.
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-black/[0.08] bg-black/[0.02] p-6 md:p-10 space-y-5">
            <p className="text-xs uppercase tracking-[0.25em] text-primary font-medium">05</p>
            <h2 className="text-2xl md:text-3xl font-medium text-black">Virtual Assets Act 2026 Passed</h2>
            <div className="text-sm text-black/45">March 6, 2026</div>
            <p className="text-base md:text-lg text-black/70 leading-relaxed">
              Pakistan's parliament passed the Virtual Assets Act 2026 on March 6, clearing both the Senate and the National Assembly before being signed into law by President Asif Ali Zardari. PVARA transitioned from a temporary ordinance-based body into a permanent statutory regulator with full enforcement powers.
            </p>
            <div className="rounded-xl border border-black/[0.06] bg-white p-5 space-y-3">
              <p className="text-sm font-medium text-black">What the Act changes</p>
              <p className="text-sm text-black/65 leading-relaxed">
                PVARA now has statutory authority to issue, suspend, and revoke licenses for all VASPs operating in or targeting Pakistan. The authority can acquire property, enter contracts, levy fees, impose administrative sanctions, and maintain a dedicated regulatory fund. It is formally mandated to enforce AML and CFT compliance in coordination with SBP, SECP, and the FMU.
              </p>
              <p className="text-sm font-medium text-black">The Sharia Advisory Committee</p>
              <p className="text-sm text-black/65 leading-relaxed">
                The Act formally constitutes a Sharia Advisory Committee with oversight over VASP product compliance. Exchanges must demonstrate that their Pakistan-facing products meet Islamic finance standards. Engaging with Sharia compliance at the product design stage, rather than the license application stage, is essential.
              </p>
              <p className="text-sm font-medium text-black">Enforcement posture</p>
              <p className="text-sm text-black/65 leading-relaxed">
                The criminal penalty provisions apply from the date of Gazette publication. The legal gray zone that previously allowed unlicensed platforms to operate without clear legal consequence is now closed by statute.
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-black/[0.08] bg-black/[0.02] p-6 md:p-10 space-y-5">
            <p className="text-xs uppercase tracking-[0.25em] text-primary font-medium">06</p>
            <h2 className="text-2xl md:text-3xl font-medium text-black">PVARA Regulatory Sandbox Launched</h2>
            <div className="text-sm text-black/45">April 2026</div>
            <p className="text-base md:text-lg text-black/70 leading-relaxed">
              PVARA opened applications for its regulatory sandbox in April 2026, providing a structured testing environment for firms to operate with real users under defined limits and regulatory supervision before committing to the full compliance burden of a VASP license.
            </p>
            <div className="grid gap-4">
              <div className="rounded-xl border border-black/[0.06] bg-white p-5">
                <p className="text-sm font-medium text-black mb-2">Phase one focus</p>
                <p className="text-sm text-black/65 leading-relaxed">
                  The first phase centers on asset-referenced token issuance, specifically digital tokens backed by real-world assets such as commodities, real estate, currencies, or financial instruments. These must be fully backed at all times and cannot derive value from other virtual assets.
                </p>
              </div>
              <div className="rounded-xl border border-black/[0.06] bg-white p-5">
                <p className="text-sm font-medium text-black mb-2">Also in scope</p>
                <ul className="space-y-2 text-sm text-black/65 leading-relaxed">
                  <li>Tokenization of physical and financial assets</li>
                  <li>Stablecoin infrastructure and fiat-referenced token issuance</li>
                  <li>Remittance and cross-border payment rails</li>
                  <li>On- and off-ramp infrastructure</li>
                </ul>
              </div>
              <div className="rounded-xl border border-black/[0.06] bg-white p-5">
                <p className="text-sm font-medium text-black mb-2">Eligibility criteria</p>
                <p className="text-sm text-black/65 leading-relaxed">
                  The sandbox is open to blockchain startups, fintech companies, financial institutions, technology providers, and international digital asset firms. Applicants must demonstrate operational readiness, governance and risk management strength, cybersecurity architecture, and KYC and AML compliance posture.
                </p>
              </div>
            </div>
            <div className="rounded-xl border border-black/[0.06] bg-white p-5">
              <p className="text-sm text-black/65 leading-relaxed">
                Successful participants may progress toward full VASP licensing. The sandbox currently serves as one of the most accessible entry pathways into the regulated market.
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-black/[0.08] bg-black/[0.02] p-6 md:p-10 space-y-5">
            <p className="text-xs uppercase tracking-[0.25em] text-primary font-medium">07</p>
            <h2 className="text-2xl md:text-3xl font-medium text-black">SBP Circular No. 10 — Banking Ban Lifted</h2>
            <div className="text-sm text-black/45">April 14, 2026</div>
            <p className="text-base md:text-lg text-black/70 leading-relaxed">
              On April 14, 2026, the State Bank of Pakistan issued Circular No. 10, formally rescinding its 2018 directive that had barred banks and financial institutions from dealing with virtual currencies. The circular takes effect immediately.
            </p>
            <p className="text-base md:text-lg text-black/70 leading-relaxed">
              This is the most operationally significant development in Pakistan's crypto regulatory history. Without banking access, regulatory frameworks remain operationally limited. The SBP circular provides the financial plumbing that makes compliant commercial operation possible.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-black/[0.06] bg-white p-5">
                <p className="text-sm font-medium text-black mb-2">What the circular permits</p>
                <ul className="space-y-2 text-sm text-black/65 leading-relaxed">
                  <li>SBP-regulated entities may open rupee bank accounts for PVARA-licensed VASPs</li>
                  <li>Limited-purpose accounts available for NOC holders during licensing preparation</li>
                  <li>Client Money Accounts for settling authorized VASP transactions</li>
                </ul>
              </div>
              <div className="rounded-xl border border-black/[0.06] bg-white p-5">
                <p className="text-sm font-medium text-black mb-2">Strict conditions attached</p>
                <ul className="space-y-2 text-sm text-black/65 leading-relaxed">
                  <li>Banks must obtain and verify a copy of the entity's valid PVARA license before onboarding</li>
                  <li>Client Money Accounts are rupee-denominated and non-remunerative. No interest.</li>
                  <li>Cash deposits and cash withdrawals are prohibited in CMAs</li>
                  <li>VASP own funds and client funds must remain strictly segregated at all times</li>
                  <li>Banks cannot invest in, trade, or hold virtual assets using their own funds or customer deposits</li>
                </ul>
              </div>
            </div>
            <div className="rounded-xl border border-black/[0.06] bg-white p-5">
              <p className="text-sm font-medium text-black mb-2">Current operational status</p>
              <p className="text-sm text-black/65 leading-relaxed">
                No exchange is yet fully licensed. Binance and HTX hold NOCs and are progressing through the preparatory phase. The publication of detailed PVARA licensing regulations remains the critical milestone to monitor.
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-black/[0.08] bg-black/[0.02] p-6 md:p-10 space-y-5">
            <p className="text-xs uppercase tracking-[0.25em] text-primary font-medium">08</p>
            <h2 className="text-2xl md:text-3xl font-medium text-black">What Firms Must Do Now</h2>
            <p className="text-base md:text-lg text-black/70 leading-relaxed">
              The regulatory framework is in place. The operational gap is between framework and full licensing. Firms that use this period to prepare will be positioned to move quickly when PVARA issues its full licensing regulations.
            </p>
            <div className="overflow-hidden rounded-xl border border-black/[0.06] bg-white">
              <table className="w-full text-sm">
                <thead className="bg-black/[0.03]">
                  <tr>
                    <th className="text-left p-4 font-medium text-black">Situation</th>
                    <th className="text-left p-4 font-medium text-black">Immediate priority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.06]">
                  <tr>
                    <td className="p-4 text-black/70">No NOC, assessing Pakistan entry</td>
                    <td className="p-4 text-black/65">Review PVARA eligibility criteria. Confirm jurisdictional recognition prerequisite is met. Map Sharia compliance implications for your product suite.</td>
                  </tr>
                  <tr>
                    <td className="p-4 text-black/70">NOC application in progress</td>
                    <td className="p-4 text-black/65">Ensure goAML registration and SECP local entity incorporation are underway. Review the marketing activities directive — any Pakistan-facing campaigns require prior PVARA NOC.</td>
                  </tr>
                  <tr>
                    <td className="p-4 text-black/70">NOC held, awaiting full licensing</td>
                    <td className="p-4 text-black/65">Complete goAML registration. Incorporate local entity. Build out Sharia-compliant product variants. Ensure compliance architecture is ready for full application submission.</td>
                  </tr>
                  <tr>
                    <td className="p-4 text-black/70">Sandbox applicant</td>
                    <td className="p-4 text-black/65">Prepare detailed proposal covering product, risk framework, testing plan, and licensing transition strategy. Confirm product falls within phase one scope.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-2xl border border-black/[0.08] bg-black/[0.02] p-6 md:p-10 space-y-5">
            <p className="text-xs uppercase tracking-[0.25em] text-primary font-medium">09</p>
            <h2 className="text-2xl md:text-3xl font-medium text-black">About Layer Zero</h2>
            <p className="text-base md:text-lg text-black/70 leading-relaxed">
              Layer Zero is a Pakistan-based advisory firm that supports the responsible entry, regulation, and development of emerging technology sectors. We work with market participants, regulators, and institutions to align innovation with regulatory clarity, ecosystem readiness, and long-term public value.
            </p>
            <p className="text-base md:text-lg text-black/70 leading-relaxed">
              We work with international and domestic virtual asset platforms seeking compliant and sustainable presence in Pakistan, with regulators and public sector bodies on communication strategy and stakeholder coordination, and with legal and professional firms building deeper capability in the sector.
            </p>
            <p className="text-base md:text-lg text-black/70 leading-relaxed">
              We also work closely on ecosystem development through industry engagement, partnerships, events, and capacity-building initiatives to support practical market growth. Our role is not to promote technology for its own sake. It is to ensure that innovation in Pakistan develops within frameworks that are credible, governable, and aligned with long-term economic and public interest.
            </p>
            <div className="rounded-xl border border-black/[0.06] bg-white p-5 text-sm text-black/70">
              35, Defence Raya Commercial, DHA Phase 6, Lahore | info@layer-zero.xyz | layer-zero.xyz
            </div>
            <p className="text-xs text-black/45">
              This briefing is provided for informational purposes only. It does not constitute legal advice. Recipients should seek independent legal and compliance counsel before making market entry decisions.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}