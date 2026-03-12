import { useEffect, useRef, useState } from "react";
import { motion, useInView, useAnimation, AnimatePresence } from "framer-motion";
import { ArrowRight, Globe, Shield, Building2, Scale, Users, BookOpen, Layers, ChevronRight, Menu, X } from "lucide-react";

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

function WarmLightBand({ variant = "wide", flip = false }: { variant?: "wide" | "narrow" | "hero"; flip?: boolean }) {
  if (variant === "hero") {
    return (
      <div className="w-full py-4" data-testid="visual-light-hero">
        <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="w-full h-[100px] md:h-[160px] lg:h-[200px]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="heroLightGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(20 10% 7%)" stopOpacity="1" />
              <stop offset="15%" stopColor="hsl(17 82% 53%)" stopOpacity="0.15" />
              <stop offset="35%" stopColor="hsl(17 82% 53%)" stopOpacity="0.4" />
              <stop offset="50%" stopColor="hsl(17 82% 53%)" stopOpacity="0.5" />
              <stop offset="65%" stopColor="hsl(25 70% 45%)" stopOpacity="0.35" />
              <stop offset="85%" stopColor="hsl(17 82% 53%)" stopOpacity="0.1" />
              <stop offset="100%" stopColor="hsl(20 10% 7%)" stopOpacity="1" />
            </linearGradient>
            <radialGradient id="heroGlow" cx="50%" cy="40%" r="50%">
              <stop offset="0%" stopColor="hsl(17 82% 53%)" stopOpacity="0.6" />
              <stop offset="40%" stopColor="hsl(17 82% 53%)" stopOpacity="0.2" />
              <stop offset="100%" stopColor="hsl(17 82% 53%)" stopOpacity="0" />
            </radialGradient>
            <filter id="heroSoftBlur">
              <feGaussianBlur in="SourceGraphic" stdDeviation="8" />
            </filter>
            <filter id="heroEdgeBlur">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
            </filter>
          </defs>
          <rect x="0" y="60" width="1440" height="80" fill="url(#heroLightGrad)" filter="url(#heroSoftBlur)" />
          <ellipse cx="720" cy="100" rx="500" ry="60" fill="url(#heroGlow)" filter="url(#heroSoftBlur)" />
          <path d="M0,100 C200,70 400,110 720,80 C1040,50 1240,90 1440,100" stroke="hsl(17 82% 53%)" strokeOpacity="0.5" strokeWidth="2" fill="none" filter="url(#heroEdgeBlur)" />
          <path d="M0,105 C300,85 500,120 720,90 C940,60 1140,95 1440,105" stroke="hsl(25 70% 50%)" strokeOpacity="0.25" strokeWidth="1.5" fill="none" filter="url(#heroEdgeBlur)" />
        </svg>
      </div>
    );
  }

  if (variant === "narrow") {
    return (
      <div className="w-full py-2" data-testid="visual-light-narrow">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={`w-full h-[40px] md:h-[60px] ${flip ? "rotate-180" : ""}`} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id={`narrowGrad${flip ? "F" : ""}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(17 82% 53%)" stopOpacity="0" />
              <stop offset="20%" stopColor="hsl(17 82% 53%)" stopOpacity="0.08" />
              <stop offset="50%" stopColor="hsl(17 82% 53%)" stopOpacity="0.2" />
              <stop offset="80%" stopColor="hsl(17 82% 53%)" stopOpacity="0.08" />
              <stop offset="100%" stopColor="hsl(17 82% 53%)" stopOpacity="0" />
            </linearGradient>
            <filter id={`narrowBlur${flip ? "F" : ""}`}>
              <feGaussianBlur in="SourceGraphic" stdDeviation="4" />
            </filter>
          </defs>
          <path d={`M0,50 C240,30 480,60 720,35 C960,10 1200,45 1440,40`} stroke="hsl(17 82% 53%)" strokeOpacity="0.3" strokeWidth="1.5" fill="none" filter={`url(#narrowBlur${flip ? "F" : ""})`} />
          <rect x="0" y="35" width="1440" height="12" fill={`url(#narrowGrad${flip ? "F" : ""})`} filter={`url(#narrowBlur${flip ? "F" : ""})`} />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full py-3" data-testid="visual-light-wide">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className={`w-full h-[60px] md:h-[90px] lg:h-[120px] ${flip ? "rotate-180" : ""}`} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`wideGrad${flip ? "F" : ""}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(17 82% 53%)" stopOpacity="0" />
            <stop offset="20%" stopColor="hsl(17 82% 53%)" stopOpacity="0.1" />
            <stop offset="45%" stopColor="hsl(17 82% 53%)" stopOpacity="0.3" />
            <stop offset="55%" stopColor="hsl(25 70% 50%)" stopOpacity="0.25" />
            <stop offset="80%" stopColor="hsl(17 82% 53%)" stopOpacity="0.1" />
            <stop offset="100%" stopColor="hsl(17 82% 53%)" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={`wideGlow${flip ? "F" : ""}`} cx="50%" cy="50%" r="40%">
            <stop offset="0%" stopColor="hsl(17 82% 53%)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="hsl(17 82% 53%)" stopOpacity="0" />
          </radialGradient>
          <filter id={`wideBlur${flip ? "F" : ""}`}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
          </filter>
          <filter id={`wideEdge${flip ? "F" : ""}`}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
          </filter>
        </defs>
        <rect x="100" y="40" width="1240" height="40" fill={`url(#wideGrad${flip ? "F" : ""})`} filter={`url(#wideBlur${flip ? "F" : ""})`} />
        <ellipse cx="720" cy="60" rx="400" ry="35" fill={`url(#wideGlow${flip ? "F" : ""})`} filter={`url(#wideBlur${flip ? "F" : ""})`} />
        <path d={`M0,60 C200,40 500,75 720,50 C940,25 1240,55 1440,60`} stroke="hsl(17 82% 53%)" strokeOpacity="0.35" strokeWidth="1.5" fill="none" filter={`url(#wideEdge${flip ? "F" : ""})`} />
      </svg>
    </div>
  );
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex items-center justify-end h-16 md:h-20">
          <nav className="hidden md:flex items-center gap-10">
            <a href="#why" className="text-[13px] tracking-wide text-white/50 hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:underline transition-colors duration-300" data-testid="link-why">Why We Exist</a>
            <a href="#who" className="text-[13px] tracking-wide text-white/50 hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:underline transition-colors duration-300" data-testid="link-who">Who We Work With</a>
            <a href="#what" className="text-[13px] tracking-wide text-white/50 hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:underline transition-colors duration-300" data-testid="link-what">What We Do</a>
            <a href="mailto:contact@layer-zero.xyz" className="text-[13px] tracking-wide px-5 py-2 rounded-full border border-primary/40 text-primary hover:bg-primary/10 focus-visible:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 transition-all duration-300" data-testid="link-contact-nav">Contact</a>
          </nav>
          <button
            className="md:hidden p-2 text-white/60 hover:text-white focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-lg transition-colors"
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
            className="md:hidden border-t border-white/[0.06] bg-background/95 backdrop-blur-md overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              <a href="#why" onClick={() => setMobileOpen(false)} className="text-sm text-white/70 hover:text-primary focus-visible:text-primary focus-visible:outline-none transition-colors" data-testid="link-why-mobile">Why We Exist</a>
              <a href="#who" onClick={() => setMobileOpen(false)} className="text-sm text-white/70 hover:text-primary focus-visible:text-primary focus-visible:outline-none transition-colors" data-testid="link-who-mobile">Who We Work With</a>
              <a href="#what" onClick={() => setMobileOpen(false)} className="text-sm text-white/70 hover:text-primary focus-visible:text-primary focus-visible:outline-none transition-colors" data-testid="link-what-mobile">What We Do</a>
              <a href="mailto:contact@layer-zero.xyz" className="text-sm text-primary hover:brightness-110 focus-visible:outline-none focus-visible:underline transition-colors" data-testid="link-contact-mobile">Contact</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section className="min-h-screen flex items-center relative" data-testid="section-hero">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.03] via-transparent to-transparent" />
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-32 md:py-40 lg:py-48 relative z-10">
        <FadeInSection>
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-[2px] w-12 bg-primary" />
              <span className="text-primary text-xs uppercase tracking-[0.25em] font-medium">Layer Zero</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-light leading-[1.08] tracking-tight text-white" data-testid="text-hero-headline">
              Building credible pathways for emerging technologies in Pakistan
            </h1>
            <p className="mt-8 md:mt-10 text-base md:text-lg text-white/60 max-w-3xl leading-relaxed" data-testid="text-hero-subtext">
              Layer Zero is a Pakistan-based firm that supports the responsible entry, regulation, and development of emerging technology sectors. We work with market participants, regulators, and institutions to align innovation with regulatory clarity, ecosystem readiness, and long-term public value.
            </p>
            <div className="mt-10 flex items-center gap-6">
              <a href="mailto:contact@layer-zero.xyz" className="group inline-flex items-center gap-3 px-7 py-3.5 bg-primary text-white text-sm font-medium rounded-full hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-all duration-300" data-testid="button-get-in-touch">
                Get in touch
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a href="#why" className="group inline-flex items-center gap-2 text-sm text-white/50 hover:text-white/80 focus-visible:text-white/80 focus-visible:outline-none focus-visible:underline transition-colors duration-300" data-testid="link-learn-more">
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
    { text: "Exchanges struggle to localise responsibly.", icon: Globe },
    { text: "Regulators face capacity and communication gaps.", icon: Shield },
    { text: "Institutions lack sector-specific expertise.", icon: Building2 },
    { text: "Ecosystems grow without structure.", icon: Layers }
  ];

  return (
    <section id="why" className="py-24 md:py-32 lg:py-40 relative" data-testid="section-why">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        <FadeInSection>
          <div className="flex items-center gap-3 mb-12">
            <div className="h-[2px] w-8 bg-primary" />
            <h2 className="text-xs uppercase tracking-[0.25em] text-primary font-medium" data-testid="text-why-label">
              Why Layer Zero Exists
            </h2>
          </div>
        </FadeInSection>
        <div className="max-w-5xl">
          <FadeInSection delay={0.1}>
            <p className="text-2xl md:text-3xl lg:text-4xl font-light leading-[1.25] text-white mb-16" data-testid="text-why-intro">
              Emerging technology markets fail when participants, regulators, and institutions move in isolation.
            </p>
          </FadeInSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
            {problems.map((problem, index) => (
              <FadeInSection key={problem.text} delay={0.15 + index * 0.06}>
                <div className="card-glow group p-6 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-primary/20 transition-all duration-300" data-testid={`problem-${index}`}>
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0 mt-0.5">
                      <problem.icon className="w-5 h-5" />
                    </div>
                    <p className="text-[15px] md:text-base text-white/75 leading-relaxed">
                      {problem.text}
                    </p>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
          <FadeInSection delay={0.45}>
            <div className="pl-6 border-l-2 border-primary/30">
              <p className="text-base md:text-lg text-white/65 leading-relaxed" data-testid="text-why-conclusion">
                Layer Zero exists to close these gaps by working across the full system, enabling emerging technologies to develop within credible, well-governed, and locally grounded frameworks.
              </p>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}

function WhoWeWorkWith() {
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
          <div className="flex items-center gap-3 mb-16">
            <div className="h-[2px] w-8 bg-primary" />
            <h2 className="text-xs uppercase tracking-[0.25em] text-primary font-medium" data-testid="text-who-label">
              Who We Work With
            </h2>
          </div>
        </FadeInSection>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {audiences.map((audience, index) => (
            <FadeInSection key={audience.title} delay={index * 0.1}>
              <div className="card-glow group h-full p-8 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:border-primary/20 transition-all duration-500" data-testid={`audience-${index}`}>
                <div className="p-3 rounded-lg bg-primary/10 text-primary w-fit mb-6">
                  <audience.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg md:text-xl font-medium text-white mb-4 tracking-tight">
                  {audience.title}
                </h3>
                <p className="text-sm text-white/55 leading-relaxed mb-6">
                  {audience.description}
                </p>
                <div className="mb-6">
                  <p className="text-xs uppercase tracking-[0.15em] text-primary/80 mb-4 font-medium">Our work includes</p>
                  <ul className="space-y-2.5">
                    {audience.services.map((service, serviceIndex) => (
                      <li key={serviceIndex} className="text-sm text-white/65 pl-5 relative before:content-[''] before:absolute before:left-0 before:top-[0.55em] before:w-1.5 before:h-1.5 before:border before:border-primary/40 before:rounded-full">
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-5 border-t border-white/[0.06]">
                  <p className="text-sm text-white/50 italic leading-relaxed">
                    {audience.closing}
                  </p>
                </div>
              </div>
            </FadeInSection>
          ))}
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
          <div className="flex items-center gap-3 mb-16">
            <div className="h-[2px] w-8 bg-primary" />
            <h2 className="text-xs uppercase tracking-[0.25em] text-primary font-medium" data-testid="text-what-label">
              What We Do
            </h2>
          </div>
        </FadeInSection>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <FadeInSection key={service.title} delay={index * 0.08}>
              <div className="card-glow group relative p-8 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:border-primary/20 transition-all duration-500 overflow-hidden" data-testid={`service-${index}`}>
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary/60 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="flex items-start gap-5">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary shrink-0">
                    <service.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white mb-2.5 tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-sm text-white/55 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            </FadeInSection>
          ))}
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
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 mb-10">
              <div className="h-[1px] w-10 bg-primary/40" />
              <div className="w-2 h-2 rounded-full bg-primary" />
              <div className="h-[1px] w-10 bg-primary/40" />
            </div>
            <p className="text-2xl md:text-3xl lg:text-4xl font-light leading-[1.3] text-white mb-8" data-testid="text-closing-primary">
              Layer Zero operates where markets, regulation, and institutions meet.
            </p>
            <p className="text-base md:text-lg text-white/55 leading-relaxed max-w-3xl mx-auto mb-10" data-testid="text-closing-secondary">
              Our role is not to promote technology for its own sake, but to ensure that innovation in Pakistan develops within frameworks that are credible, governable, and aligned with long-term economic and public interest.
            </p>
            <a href="mailto:contact@layer-zero.xyz" className="group inline-flex items-center gap-3 px-7 py-3.5 bg-primary text-white text-sm font-medium rounded-full hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-all duration-300" data-testid="button-contact-closing">
              Start a conversation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 md:py-20 border-t border-white/[0.06]" data-testid="section-footer">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="text-sm font-medium text-white tracking-wide" data-testid="text-footer-logo">
                Layer Zero
              </span>
            </div>
            <span className="text-xs text-white/40" data-testid="text-copyright">
              © {currentYear} Layer Zero. All rights reserved.
            </span>
          </div>
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-white/40 block mb-3 font-medium">Address</span>
            <p className="text-sm text-white/65 leading-relaxed" data-testid="text-address">
              35, Defence Raya Commercial,<br />
              DHA Phase 6, Lahore
            </p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-white/40 block mb-3 font-medium">Contact</span>
            <a
              href="mailto:contact@layer-zero.xyz"
              className="text-sm text-primary hover:brightness-125 focus-visible:outline-none focus-visible:underline transition-all duration-300"
              data-testid="link-email"
            >
              contact@layer-zero.xyz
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
        <WarmLightBand variant="hero" />
        <WhyWeExist />
        <WarmLightBand variant="wide" />
        <WhoWeWorkWith />
        <WarmLightBand variant="narrow" />
        <WhatWeDo />
        <WarmLightBand variant="wide" flip />
        <ClosingSection />
      </main>
      <Footer />
    </div>
  );
}
