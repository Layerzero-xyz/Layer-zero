import { useEffect, useRef, useState } from "react";
import { motion, useInView, useAnimation, AnimatePresence } from "framer-motion";
import { ArrowRight, Globe, Shield, Building2, Scale, Users, BookOpen, Layers, ChevronRight, Menu, X, Clock, ArrowUpRight, GraduationCap } from "lucide-react";

function FadeInSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0 }
      }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionDivider() {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-black/[0.08] to-transparent" />
        <div className="w-1 h-1 rounded-full bg-primary/40" />
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-black/[0.08] to-transparent" />
      </div>
    </div>
  );
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-black/[0.06]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex items-center justify-end h-16 md:h-20">
          <nav className="hidden md:flex items-center gap-10">
            <a href="#why" className="text-[13px] tracking-wide text-black/50 hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:underline transition-colors duration-300" data-testid="link-why">Why We Exist</a>
            <a href="#who" className="text-[13px] tracking-wide text-black/50 hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:underline transition-colors duration-300" data-testid="link-who">Who We Work With</a>
            <a href="#what" className="text-[13px] tracking-wide text-black/50 hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:underline transition-colors duration-300" data-testid="link-what">What We Do</a>
            <a href="mailto:info@layer-zero.xyz" className="text-[13px] tracking-wide px-5 py-2 rounded-full border border-primary/40 text-primary hover:bg-primary/10 focus-visible:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 transition-all duration-300" data-testid="link-contact-nav">Contact</a>
          </nav>
          <button
            className="md:hidden p-2 text-black/60 hover:text-black focus-visible:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-lg transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            data-testid="button-mobile-menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden border-t border-black/[0.06] bg-background/95 backdrop-blur-md overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              <a href="#why" onClick={() => setMobileOpen(false)} className="text-sm text-black/70 hover:text-primary focus-visible:text-primary focus-visible:outline-none transition-colors" data-testid="link-why-mobile">Why We Exist</a>
              <a href="#who" onClick={() => setMobileOpen(false)} className="text-sm text-black/70 hover:text-primary focus-visible:text-primary focus-visible:outline-none transition-colors" data-testid="link-who-mobile">Who We Work With</a>
              <a href="#what" onClick={() => setMobileOpen(false)} className="text-sm text-black/70 hover:text-primary focus-visible:text-primary focus-visible:outline-none transition-colors" data-testid="link-what-mobile">What We Do</a>
              <a href="mailto:info@layer-zero.xyz" className="text-sm text-primary hover:brightness-110 focus-visible:outline-none focus-visible:underline transition-colors" data-testid="link-contact-mobile">Contact</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden" data-testid="section-hero">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.03] via-transparent to-transparent" />
      <div className="absolute top-1/2 -right-20 md:right-0 -translate-y-1/2 select-none pointer-events-none" aria-hidden="true">
        <span className="text-[12rem] sm:text-[16rem] md:text-[22rem] lg:text-[28rem] font-extralight tracking-tighter text-black/[0.03] leading-none">
          LZ
        </span>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-32 md:py-40 lg:py-48 relative z-10 w-full">
        <FadeInSection>
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-[2px] w-12 bg-primary" />
              <span className="text-primary text-xs uppercase tracking-[0.25em] font-medium">Layer Zero</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-light leading-[1.08] tracking-tight text-black" data-testid="text-hero-headline">
              Building credible pathways for emerging technologies in Pakistan
            </h1>
            <div className="mt-8 md:mt-10 max-w-3xl space-y-4" data-testid="text-hero-subtext">
              <p className="text-base md:text-lg text-black/60 leading-relaxed">
                Layer Zero is a Pakistan-based initiative focused on the responsible growth of blockchain, Web3, and digital asset ecosystems.
              </p>
              <p className="text-base md:text-lg text-black/60 leading-relaxed">
                We work with companies, regulators, universities, and institutions to align innovation with regulatory clarity, ecosystem development, and long-term public value.
              </p>
              <p className="text-base md:text-lg text-black/60 leading-relaxed">
                Through education, partnerships, ecosystem programs, and regulatory engagement, Layer Zero helps emerging technologies develop within credible and sustainable frameworks.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-6">
              <a href="mailto:info@layer-zero.xyz" className="group inline-flex items-center gap-3 px-7 py-3.5 bg-primary text-black text-sm font-medium rounded-full hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-all duration-300" data-testid="button-get-in-touch">
                Get in touch
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a href="#why" className="group inline-flex items-center gap-2 text-sm text-black/50 hover:text-black/80 focus-visible:text-black/80 focus-visible:outline-none focus-visible:underline transition-colors duration-300" data-testid="link-learn-more">
                Learn more
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

function WhyWeExist() {
  const problems = [
    { text: "Companies struggling to localize responsibly", icon: Globe },
    { text: "Regulators facing capacity and communication gaps", icon: Shield },
    { text: "Institutions lacking sector-specific expertise", icon: Building2 },
    { text: "Ecosystems growing without structure", icon: Layers },
    { text: "Limited platforms for education and industry collaboration", icon: GraduationCap }
  ];

  return (
    <section id="why" className="py-24 md:py-32 lg:py-40 relative" data-testid="section-why">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        <FadeInSection>
          <div className="flex items-center gap-3 mb-16 md:mb-20">
            <div className="h-[2px] w-8 bg-primary" />
            <h2 className="text-xs uppercase tracking-[0.25em] text-primary font-medium" data-testid="text-why-label">
              Why Layer Zero Exists
            </h2>
          </div>
        </FadeInSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20">
          <div className="lg:col-span-5">
            <FadeInSection delay={0.1}>
              <p className="text-2xl md:text-3xl lg:text-4xl font-light leading-[1.25] text-black lg:sticky lg:top-32" data-testid="text-why-intro">
                Emerging technology sectors often grow without coordination between builders, regulators, and institutions.
              </p>
              <p className="text-base md:text-lg text-black/60 mt-6 lg:sticky lg:top-32" data-testid="text-why-challenges">
                This creates challenges such as:
              </p>
            </FadeInSection>
          </div>

          <div className="lg:col-span-7">
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-primary/10 to-transparent hidden md:block" />
              <div className="space-y-0">
                {problems.map((problem, index) => (
                  <FadeInSection key={problem.text} delay={0.15 + index * 0.08}>
                    <div className="group flex items-start gap-6 md:gap-8 py-6 md:py-8 md:pl-12 relative" data-testid={`problem-${index}`}>
                      <div className="absolute left-[13px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-primary/40 bg-background group-hover:border-primary group-hover:bg-primary/20 transition-all duration-300 hidden md:block" />
                      <span className="text-3xl md:text-4xl font-extralight text-primary/20 group-hover:text-primary/40 transition-colors duration-300 select-none shrink-0 tabular-nums w-12 text-right">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="flex items-start gap-4 flex-1 min-w-0">
                        <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0 mt-0.5 group-hover:bg-primary/15 transition-colors duration-300">
                          <problem.icon className="w-5 h-5" />
                        </div>
                        <p className="text-[15px] md:text-base text-black/70 leading-relaxed group-hover:text-black/90 transition-colors duration-300">
                          {problem.text}
                        </p>
                      </div>
                    </div>
                    {index < problems.length - 1 && (
                      <div className="h-px bg-black/[0.04] md:ml-12" />
                    )}
                  </FadeInSection>
                ))}
              </div>
            </div>
          </div>
        </div>

        <FadeInSection delay={0.5}>
          <div className="relative max-w-4xl">
            <div className="absolute -left-4 md:-left-6 top-0 bottom-0 w-1 rounded-full bg-gradient-to-b from-primary/50 to-primary/10" />
            <div className="pl-6 md:pl-10">
              <p className="text-base md:text-lg lg:text-xl text-black/65 leading-relaxed" data-testid="text-why-conclusion">
                Layer Zero works across these stakeholders to help build well-governed and sustainable technology ecosystems.
              </p>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

function WhoWeWorkWith() {
  const [activeIndex, setActiveIndex] = useState(0);

  const audiences = [
    {
      title: "Market Participants and Exchanges",
      icon: Globe,
      description: "We support international and domestic technology platforms, including cryptocurrency exchanges, seeking to establish a compliant and sustainable presence in Pakistan.",
      services: [
        "Market entry strategy and local positioning",
        "Regulatory navigation and coordination",
        "Ecosystem and community development",
        "Strategic partnerships with local stakeholders",
        "Public sector engagement and alignment"
      ],
      closing: "We help firms move beyond transactional entry toward long-term participation in Pakistan's technology ecosystem."
    },
    {
      title: "Regulatory and Public Institutions",
      icon: Scale,
      description: "We work with regulators and public sector bodies involved in the oversight of emerging technologies.",
      services: [
        "Regulatory communication and public engagement strategies",
        "Sector-specific policy articulation",
        "Stakeholder coordination and consultation frameworks",
        "Institutional capacity-building and knowledge transfer",
        "Alignment with international standards and best practices"
      ],
      closing: "Our role is to support clarity, credibility, and confidence in regulatory approaches as new sectors emerge."
    },
    {
      title: "Legal, Advisory, and Professional Firms",
      icon: Users,
      description: "We work alongside law firms, advisors, and professional service providers seeking to build deeper capability in emerging technology sectors.",
      services: [
        "Technical and sectoral capacity-building",
        "Regulatory and market briefings",
        "Framework development and applied knowledge transfer",
        "Joint support for complex market-entry or policy matters"
      ],
      closing: "Layer Zero acts as a bridge between legal, technical, and regulatory domains."
    }
  ];

  return (
    <section id="who" className="py-24 md:py-32 lg:py-40 relative" data-testid="section-who">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        <FadeInSection>
          <div className="flex items-center gap-3 mb-16 md:mb-20">
            <div className="h-[2px] w-8 bg-primary" />
            <h2 className="text-xs uppercase tracking-[0.25em] text-primary font-medium" data-testid="text-who-label">
              Who We Work With
            </h2>
          </div>
        </FadeInSection>

        <div className="border-t border-black/[0.06]">
          {audiences.map((audience, index) => {
            const isActive = activeIndex === index;
            const Icon = audience.icon;
            return (
              <FadeInSection key={audience.title} delay={0.1 + index * 0.08}>
                <div
                  className="border-b border-black/[0.06]"
                  data-testid={`audience-${index}`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className="w-full text-left py-6 md:py-8 flex items-center gap-5 md:gap-8 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-lg"
                    data-testid={`button-audience-${index}`}
                    aria-expanded={isActive}
                  >
                    <div className={`p-3 rounded-lg transition-colors duration-300 shrink-0 ${isActive ? "bg-primary/15 text-primary" : "bg-black/[0.04] text-black/40 group-hover:bg-primary/10 group-hover:text-primary"}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className={`text-lg md:text-xl font-medium tracking-tight transition-colors duration-300 ${isActive ? "text-black" : "text-black/70 group-hover:text-black"}`}>
                        {audience.title}
                      </h3>
                      <p className={`text-sm mt-1 leading-relaxed transition-colors duration-300 line-clamp-1 md:line-clamp-none ${isActive ? "text-black/55" : "text-black/35 group-hover:text-black/50"}`}>
                        {audience.description}
                      </p>
                    </div>
                    <div className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${isActive ? "border-primary/40 bg-primary/10" : "border-black/[0.08] group-hover:border-primary/30"}`}>
                      <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${isActive ? "rotate-90 text-primary" : "text-black/40 group-hover:text-primary/60"}`} />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 md:pb-10 pl-0 md:pl-[4.5rem]">
                          <div className="rounded-xl border border-black/[0.06] bg-black/[0.02] p-6 md:p-8">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                              <div>
                                <p className="text-xs uppercase tracking-[0.15em] text-primary/80 mb-5 font-medium">Our work includes</p>
                                <ul className="space-y-3">
                                  {audience.services.map((service, serviceIndex) => (
                                    <li key={serviceIndex} className="flex items-start gap-3">
                                      <div className="w-1.5 h-1.5 rounded-full border border-primary/40 mt-[0.5em] shrink-0" />
                                      <span className="text-sm text-black/65 leading-relaxed">{service}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div className="flex items-end">
                                <div className="pt-5 lg:pt-0 lg:pl-8 lg:border-l border-t lg:border-t-0 border-black/[0.06] w-full">
                                  <p className="text-sm text-black/50 italic leading-relaxed pt-5 lg:pt-0">
                                    {audience.closing}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeInSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WhatWeDo() {
  const services = [
    {
      title: "Market Entry and Localisation",
      icon: Globe,
      description: "Supporting compliant entry and sustainable local engagement for emerging technology firms."
    },
    {
      title: "Regulatory and Policy Support",
      icon: Shield,
      description: "Assisting in the design, interpretation, and communication of regulatory and policy frameworks."
    },
    {
      title: "Ecosystem and Sector Development",
      icon: Layers,
      description: "Enabling structured ecosystem growth through coordination between public and private stakeholders."
    },
    {
      title: "Institutional Capacity-Building",
      icon: BookOpen,
      description: "Strengthening institutional understanding and readiness across regulators, legal professionals, and ecosystem actors."
    }
  ];

  return (
    <section id="what" className="py-24 md:py-32 lg:py-40 relative" data-testid="section-what">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        <FadeInSection>
          <div className="flex items-center gap-3 mb-16 md:mb-20">
            <div className="h-[2px] w-8 bg-primary" />
            <h2 className="text-xs uppercase tracking-[0.25em] text-primary font-medium" data-testid="text-what-label">
              What We Do
            </h2>
          </div>
        </FadeInSection>

        <div className="space-y-0">
          {services.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <FadeInSection key={service.title} delay={index * 0.1}>
                <div
                  className="group relative py-10 md:py-14 lg:py-16"
                  data-testid={`service-${index}`}
                >
                  {index > 0 && (
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-black/[0.06] to-transparent" />
                  )}
                  <div className={`flex flex-col md:flex-row items-start gap-6 md:gap-10 lg:gap-16 ${!isEven ? "md:flex-row-reverse" : ""}`}>
                    <div className="flex items-baseline gap-4 md:gap-6 shrink-0 md:w-48 lg:w-56">
                      <span className="text-5xl md:text-6xl lg:text-7xl font-extralight text-primary/15 group-hover:text-primary/30 transition-colors duration-500 tabular-nums leading-none select-none">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/15 transition-colors duration-300">
                        <service.icon className="w-5 h-5" />
                      </div>
                    </div>
                    <div className={`flex-1 min-w-0 ${!isEven ? "md:text-right" : ""}`}>
                      <h3 className="text-xl md:text-2xl font-medium text-black mb-3 tracking-tight group-hover:text-black transition-colors">
                        {service.title}
                      </h3>
                      <p className={`text-sm md:text-base text-black/55 leading-relaxed max-w-xl group-hover:text-black/65 transition-colors duration-300 ${!isEven ? "md:ml-auto" : ""}`}>
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeInSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function InsightsSection() {
  const articles = [
    {
      category: "Policy & Regulation",
      title: "PVARA Opens Pakistan's First Virtual Asset Licensing Framework for Public Consultation",
      date: "15th June 2026",
      readTime: "12 min read",
      excerpt: "PVARA has released the draft Virtual Asset Services Regulations, 2026 with Activity-Specific Handbooks for public consultation. This is the clearest view yet of how VASPs will be licensed and regulated in Pakistan.",
      author: "Layer Zero",
      href: "/blog/pvara-licensing-framework-consultation-2026",
    },
    {
      category: "Policy & Regulation",
      title: "What VASPs Must Prepare Before Applying in Pakistan",
      date: "23rd April 2026",
      readTime: "8 min read",
      excerpt: "Pakistan now expects VASPs to show governance, compliance, custody, and operational readiness before applying for authorization.",
      author: "Layer Zero",
      href: "/blog/what-vasps-must-prepare-before-applying-in-pakistan-2026",
    },
    {
      category: "Briefing",
      title: "Pakistan Virtual Assets Regulatory Briefing",
      date: "16th April 2026",
      readTime: "12 min read",
      excerpt: "A structured briefing on Pakistan's virtual asset regulatory framework, with a timeline, key milestones, and practical implications for market entry teams.",
      author: "Layer Zero",
      href: "/briefing/pakistan-virtual-assets",
    },
    {
      category: "Policy & Regulation",
      title: "SBP Issues Circular No. 10: The Banking Ban Is Lifted. Here Is Exactly What That Means.",
      date: "15th April 2026",
      readTime: "10 min read",
      excerpt: "SBP's Circular No. 10 lifts the banking ban for licensed VASPs, adds strict account rules, and makes the banking framework commercially viable once licensing begins.",
      author: "Layer Zero",
      href: "/blog/sbp-circular-10-banking-ban-lifted-2026",
    },
    {
      category: "Policy & Regulation",
      title: "PVARA Opens Its Regulatory Sandbox",
      date: "7th April 2026",
      readTime: "8 min read",
      excerpt: "Pakistan's sandbox is the first supervised entry point for virtual asset firms. Here's what it covers, who can apply, and why the new transition rules matter.",
      author: "Layer Zero",
      href: "/blog/pvara-opens-regulatory-sandbox-2026",
    },
    {
      category: "Policy & Regulation",
      title: "Pakistan Passes the Virtual Assets Act 2026",
      date: "6th March 2026",
      readTime: "9 min read",
      excerpt: "Pakistan's new law turns PVARA into a permanent regulator with license, enforcement, and AML powers. Here's what changed, what still needs rules, and what firms should do now.",
      author: "Layer Zero",
      href: "/blog/pakistan-virtual-assets-act-2026",
    }
  ];

  return (
    <section className="py-24 md:py-32 lg:py-40 relative" data-testid="section-insights">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        <FadeInSection>
          <div className="flex items-center justify-between mb-16 md:mb-20">
            <div className="flex items-center gap-3">
              <div className="h-[2px] w-8 bg-primary" />
              <h2 className="text-xs uppercase tracking-[0.25em] text-primary font-medium" data-testid="text-insights-label">
                Insights
              </h2>
            </div>
          </div>
        </FadeInSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {articles.map((article, index) => (
            <FadeInSection key={article.title} delay={0.1 + index * 0.08}>
              <article className="group relative h-full" data-testid={`blog-post-${index}`}>
                <a href={article.href} className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-2xl transition-shadow duration-300" data-testid={`link-blog-card-${index}`}>
                  <div className="h-full rounded-2xl border border-black/[0.06] bg-black/[0.02] p-8 md:p-10 flex flex-col justify-between">
                    <div>
                      <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-primary font-semibold px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-6" data-testid={`text-blog-category-${index}`}>
                        {article.category}
                      </span>
                      <h3 className="text-xl md:text-2xl font-medium text-black leading-snug tracking-tight mb-4" data-testid={`text-blog-title-${index}`}>
                        {article.title}
                      </h3>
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
            </FadeInSection>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href="/blogs" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-black/10 text-sm font-medium text-black hover:border-primary hover:text-primary transition-colors" data-testid="button-view-all-blogs">
            View all blogs
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function ClosingSection() {
  return (
    <section className="py-24 md:py-32 lg:py-40 relative" data-testid="section-closing">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        <FadeInSection>
          <div className="relative rounded-2xl border border-black/[0.06] bg-black/[0.02] p-10 md:p-16 lg:p-20">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-3 mb-10">
                <div className="h-[1px] w-10 bg-primary/40" />
                <div className="w-2 h-2 rounded-full bg-primary" />
                <div className="h-[1px] w-10 bg-primary/40" />
              </div>
              <p className="text-2xl md:text-3xl lg:text-[2.75rem] font-light leading-[1.25] text-black mb-8" data-testid="text-closing-primary">
                Layer Zero operates where markets, regulation, and institutions meet.
              </p>
              <p className="text-base md:text-lg text-black/55 leading-relaxed max-w-3xl mx-auto mb-12" data-testid="text-closing-secondary">
                Our role is not to promote technology for its own sake, but to ensure that innovation in Pakistan develops within frameworks that are credible, governable, and aligned with long-term economic and public interest.
              </p>
              <a href="mailto:info@layer-zero.xyz" className="group inline-flex items-center gap-3 px-8 py-4 bg-primary text-black text-sm font-medium rounded-full hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-all duration-300" data-testid="button-contact-closing">
                Start a conversation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 md:py-20 border-t border-black/[0.06]" data-testid="section-footer">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="text-sm font-medium text-black tracking-wide" data-testid="text-footer-logo">
                Layer Zero
              </span>
            </div>
            <span className="text-xs text-black/40" data-testid="text-copyright">
              © {currentYear} Layer Zero. All rights reserved.
            </span>
          </div>
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-black/40 block mb-3 font-medium">Address</span>
            <p className="text-sm text-black/65 leading-relaxed" data-testid="text-address">
              35, Defence Raya Commercial,<br />
              DHA Phase 6, Lahore
            </p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-black/40 block mb-3 font-medium">Contact</span>
            <a
              href="mailto:info@layer-zero.xyz"
              className="text-sm text-primary hover:brightness-125 focus-visible:outline-none focus-visible:underline transition-all duration-300"
              data-testid="link-email"
            >
              info@layer-zero.xyz
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <SectionDivider />
        <WhyWeExist />
        <SectionDivider />
        <WhoWeWorkWith />
        <SectionDivider />
        <WhatWeDo />
        <SectionDivider />
        <InsightsSection />
        <SectionDivider />
        <ClosingSection />
      </main>
      <Footer />
    </div>
  );
}
