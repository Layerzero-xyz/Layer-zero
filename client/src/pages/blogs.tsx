import { ArrowLeft, Clock, ArrowUpRight } from "lucide-react";

const articles = [
  {
    category: "Policy & Regulation",
    title: "PVARA Opens Pakistan's First Virtual Asset Licensing Framework for Public Consultation",
    date: "15th June 2026",
    readTime: "12 min read",
    excerpt: "PVARA has released the draft Virtual Asset Services Regulations, 2026 with Activity-Specific Handbooks for public consultation. This is the clearest view yet of how VASPs will be licensed and regulated in Pakistan.",
    href: "/blog/pvara-licensing-framework-consultation-2026",
  },
  {
    category: "Policy & Regulation",
    title: "What VASPs Must Prepare Before Applying in Pakistan",
    date: "23rd April 2026",
    readTime: "8 min read",
    excerpt: "Pakistan now expects VASPs to show governance, compliance, custody, and operational readiness before applying for authorization.",
    href: "/blog/what-vasps-must-prepare-before-applying-in-pakistan-2026",
  },
  {
    category: "Briefing",
    title: "Pakistan Virtual Assets Regulatory Briefing",
    date: "16th April 2026",
    readTime: "12 min read",
    excerpt: "A structured briefing on Pakistan's virtual asset regulatory framework, with a timeline, key milestones, and practical implications for market entry teams.",
    href: "/briefing/pakistan-virtual-assets",
  },
  {
    category: "Policy & Regulation",
    title: "SBP Issues Circular No. 10: The Banking Ban Is Lifted. Here Is Exactly What That Means.",
    date: "15th April 2026",
    readTime: "10 min read",
    excerpt: "SBP's Circular No. 10 lifts the banking ban for licensed VASPs, adds strict account rules, and makes the banking framework commercially viable once licensing begins.",
    href: "/blog/sbp-circular-10-banking-ban-lifted-2026",
  },
  {
    category: "Policy & Regulation",
    title: "PVARA Opens Its Regulatory Sandbox",
    date: "7th April 2026",
    readTime: "8 min read",
    excerpt: "Pakistan's sandbox is the first supervised entry point for virtual asset firms. Here's what it covers, who can apply, and why the new transition rules matter.",
    href: "/blog/pvara-opens-regulatory-sandbox-2026",
  },
  {
    category: "Policy & Regulation",
    title: "Pakistan Passes the Virtual Assets Act 2026",
    date: "6th March 2026",
    readTime: "9 min read",
    excerpt: "Pakistan's new law turns PVARA into a permanent regulator with license, enforcement, and AML powers. Here's what changed, what still needs rules, and what firms should do now.",
    href: "/blog/pakistan-virtual-assets-act-2026",
  },
  {
    category: "Layer Zero",
    title: "What Is Layer Zero? Building Pakistan's Blockchain and Digital Asset Ecosystem",
    date: "20th February 2026",
    readTime: "7 min read",
    excerpt: "Layer Zero explains its role in market entry support, regulatory engagement, ecosystem development, and education for Pakistan's digital asset economy.",
    href: "/blog/what-is-layer-zero-building-pakistans-blockchain-and-digital-asset-ecosystem-2026",
  },
];

export default function Blogs() {
  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-24 md:py-32">
        <a href="/" className="inline-flex items-center gap-2 text-sm text-black/55 hover:text-primary transition-colors mb-10" data-testid="link-back-home">
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </a>

        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.25em] text-primary font-medium mb-4">Blogs</p>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight leading-[1.08] text-black" data-testid="text-blogs-title">
            All blogs
          </h1>
          <p className="mt-6 text-base md:text-lg text-black/60 leading-relaxed max-w-3xl" data-testid="text-blogs-summary">
            A complete archive of Layer Zero writing, ordered from newest to oldest.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {articles.map((article, index) => (
            <article key={article.title} className="group relative h-full" data-testid={`blog-post-${index}`}>
              <a href={article.href} className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-2xl transition-shadow duration-300" data-testid={`link-blog-card-${index}`}>
                <div className="h-full rounded-2xl border border-black/[0.06] bg-black/[0.02] p-8 md:p-10 flex flex-col justify-between">
                  <div>
                    <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-primary font-semibold px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-6" data-testid={`text-blog-category-${index}`}>
                      {article.category}
                    </span>
                    <h2 className="text-xl md:text-2xl font-medium text-black leading-snug tracking-tight mb-4" data-testid={`text-blog-title-${index}`}>
                      {article.title}
                    </h2>
                    <p className="text-sm md:text-base text-black/55 leading-[1.8] mb-6" data-testid={`text-blog-excerpt-${index}`}>
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-6 border-t border-black/[0.06]">
                    <div className="flex items-center gap-3 text-black/45">
                      <span className="text-xs font-medium" data-testid={`text-blog-date-${index}`}>{article.date}</span>
                      <div className="w-1 h-1 rounded-full bg-black/20" />
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3 h-3" />
                        <span className="text-xs" data-testid={`text-blog-readtime-${index}`}>{article.readTime}</span>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-2 text-sm text-primary" data-testid={`text-read-more-${index}`}>
                      Read article
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}