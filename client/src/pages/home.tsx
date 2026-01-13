import { useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";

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

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex items-center justify-between h-16 md:h-20">
          <span className="text-sm font-medium tracking-tight text-foreground" data-testid="text-logo">
            Layer Zero
          </span>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#why" className="text-xs text-muted-foreground hover:text-foreground transition-colors" data-testid="link-why">Why We Exist</a>
            <a href="#who" className="text-xs text-muted-foreground hover:text-foreground transition-colors" data-testid="link-who">Who We Work With</a>
            <a href="#what" className="text-xs text-muted-foreground hover:text-foreground transition-colors" data-testid="link-what">What We Do</a>
          </nav>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20" data-testid="section-hero">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-24 md:py-32 lg:py-40">
        <FadeInSection>
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light leading-[1.1] tracking-tight text-foreground" data-testid="text-hero-headline">
              Building credible pathways for emerging technologies in Pakistan
            </h1>
            <p className="mt-8 md:mt-12 text-base md:text-lg text-muted-foreground max-w-3xl leading-relaxed" data-testid="text-hero-subtext">
              Layer Zero is a Pakistan-based firm that supports the responsible entry, regulation, and development of emerging technology sectors. We work with market participants, regulators, and institutions to align innovation with regulatory clarity, ecosystem readiness, and long-term public value.
            </p>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

function WhyWeExist() {
  const problems = [
    "Exchanges struggle to localise responsibly.",
    "Regulators face capacity and communication gaps.",
    "Institutions lack sector-specific expertise.",
    "Ecosystems grow without structure."
  ];

  return (
    <section id="why" className="py-24 md:py-32 lg:py-40" data-testid="section-why">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <FadeInSection>
          <h2 className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-8" data-testid="text-why-label">
            Why Layer Zero Exists
          </h2>
        </FadeInSection>
        <div className="max-w-4xl">
          <FadeInSection delay={0.1}>
            <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-foreground mb-12" data-testid="text-why-intro">
              Emerging technology markets fail when participants, regulators, and institutions move in isolation.
            </p>
          </FadeInSection>
          <div className="space-y-4 mb-12">
            {problems.map((problem, index) => (
              <FadeInSection key={problem} delay={0.15 + index * 0.05}>
                <p className="text-base md:text-lg text-muted-foreground" data-testid={`problem-${index}`}>
                  {problem}
                </p>
              </FadeInSection>
            ))}
          </div>
          <FadeInSection delay={0.4}>
            <p className="text-base md:text-lg text-foreground leading-relaxed" data-testid="text-why-conclusion">
              Layer Zero exists to close these gaps by working across the full system, enabling emerging technologies to develop within credible, well-governed, and locally grounded frameworks.
            </p>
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
    <section id="who" className="py-24 md:py-32 lg:py-40" data-testid="section-who">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <FadeInSection>
          <h2 className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-16" data-testid="text-who-label">
            Who We Work With
          </h2>
        </FadeInSection>
        <div className="space-y-20 md:space-y-24">
          {audiences.map((audience, index) => (
            <FadeInSection key={audience.title} delay={index * 0.1}>
              <div className="max-w-3xl" data-testid={`audience-${index}`}>
                <h3 className="text-xl md:text-2xl font-medium text-foreground mb-4 tracking-tight">
                  {audience.title}
                </h3>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8">
                  {audience.description}
                </p>
                <div className="mb-8">
                  <p className="text-sm text-muted-foreground mb-4">Our work includes:</p>
                  <ul className="space-y-2">
                    {audience.services.map((service, serviceIndex) => (
                      <li key={serviceIndex} className="text-sm md:text-base text-foreground pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-1 before:h-1 before:bg-muted-foreground before:rounded-full">
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-sm md:text-base text-muted-foreground italic">
                  {audience.closing}
                </p>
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
      description: "Supporting compliant entry and sustainable local engagement for emerging technology firms."
    },
    {
      title: "Regulatory and Policy Support",
      description: "Assisting in the design, interpretation, and communication of regulatory and policy frameworks."
    },
    {
      title: "Ecosystem and Sector Development",
      description: "Enabling structured ecosystem growth through coordination between public and private stakeholders."
    },
    {
      title: "Institutional Capacity-Building",
      description: "Strengthening institutional understanding and readiness across regulators, legal professionals, and ecosystem actors."
    }
  ];

  return (
    <section id="what" className="py-24 md:py-32 lg:py-40" data-testid="section-what">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <FadeInSection>
          <h2 className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-16" data-testid="text-what-label">
            What We Do
          </h2>
        </FadeInSection>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {services.map((service, index) => (
            <FadeInSection key={service.title} delay={index * 0.08}>
              <div data-testid={`service-${index}`}>
                <h3 className="text-lg md:text-xl font-medium text-foreground mb-3 tracking-tight">
                  {service.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function FocusAndScope() {
  return (
    <section className="py-24 md:py-32 lg:py-40" data-testid="section-focus">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <FadeInSection>
          <div className="max-w-3xl">
            <h2 className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-8" data-testid="text-focus-label">
              Focus and Scope
            </h2>
            <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-foreground mb-6" data-testid="text-focus-primary">
              Layer Zero's current focus is Pakistan.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed" data-testid="text-focus-secondary">
              Our work is designed to be locally grounded, institutionally credible, and informed by global regulatory and market experience.
            </p>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

function ClosingSection() {
  return (
    <section className="py-24 md:py-32 lg:py-40 border-t border-border" data-testid="section-closing">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <FadeInSection>
          <div className="max-w-4xl">
            <p className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed text-foreground mb-8" data-testid="text-closing-primary">
              Layer Zero operates where markets, regulation, and institutions meet.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed" data-testid="text-closing-secondary">
              Our role is not to promote technology for its own sake, but to ensure that innovation in Pakistan develops within frameworks that are credible, governable, and aligned with long-term economic and public interest.
            </p>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-16 md:py-24 border-t border-border" data-testid="section-footer">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <span className="text-sm font-medium text-foreground" data-testid="text-footer-logo">
            Layer Zero
          </span>
          <span className="text-xs text-muted-foreground" data-testid="text-copyright">
            {currentYear} Layer Zero. All rights reserved.
          </span>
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
        <WhyWeExist />
        <WhoWeWorkWith />
        <WhatWeDo />
        <FocusAndScope />
        <ClosingSection />
      </main>
      <Footer />
    </div>
  );
}
