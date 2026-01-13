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
            <a href="#about" className="text-xs text-muted-foreground hover:text-foreground transition-colors" data-testid="link-about">About</a>
            <a href="#services" className="text-xs text-muted-foreground hover:text-foreground transition-colors" data-testid="link-services">Services</a>
            <a href="#geography" className="text-xs text-muted-foreground hover:text-foreground transition-colors" data-testid="link-geography">Geography</a>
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
              Building the foundational layer for digital systems.
            </h1>
            <p className="mt-8 md:mt-12 text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed" data-testid="text-hero-subtext">
              Layer Zero works with governments, institutions, and ecosystems to design regulatory, technical, and economic foundations for emerging technologies.
            </p>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

function Pillars() {
  const pillars = [
    {
      title: "Ecosystems",
      description: "Supporting responsible ecosystem growth and coordination"
    },
    {
      title: "Policy & Regulation",
      description: "Designing credible, future-ready regulatory frameworks"
    },
    {
      title: "Infrastructure",
      description: "Foundational digital and institutional architecture"
    }
  ];

  return (
    <section className="py-24 md:py-32 lg:py-40" data-testid="section-pillars">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-16">
          {pillars.map((pillar, index) => (
            <FadeInSection key={pillar.title} delay={index * 0.1}>
              <div className="space-y-4" data-testid={`pillar-${index}`}>
                <h3 className="text-lg md:text-xl font-medium text-foreground tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 md:py-32 lg:py-40" data-testid="section-about">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <FadeInSection>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-12" data-testid="text-about-label">
              About
            </h2>
            <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-foreground" data-testid="text-about-content">
              Layer Zero is a platform for system-level design. We operate at the intersection of technology, policy, and public infrastructure, helping emerging markets build credible, long-term foundations for innovation.
            </p>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    "Ecosystem design and coordination",
    "Regulatory and policy frameworks",
    "Institutional capacity-building",
    "Public-private infrastructure models",
    "Strategic advisory on frontier technologies"
  ];

  return (
    <section id="services" className="py-24 md:py-32 lg:py-40" data-testid="section-services">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="max-w-3xl">
          <FadeInSection>
            <h2 className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-12" data-testid="text-services-label">
              What We Do
            </h2>
          </FadeInSection>
          <ul className="space-y-6">
            {services.map((service, index) => (
              <FadeInSection key={service} delay={index * 0.08}>
                <li className="text-lg md:text-xl lg:text-2xl font-light text-foreground leading-relaxed" data-testid={`service-${index}`}>
                  {service}
                </li>
              </FadeInSection>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Geography() {
  return (
    <section id="geography" className="py-24 md:py-32 lg:py-40" data-testid="section-geography">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <FadeInSection>
          <div className="max-w-3xl">
            <h2 className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-12" data-testid="text-geography-label">
              Geography
            </h2>
            <p className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed text-foreground" data-testid="text-geography-content">
              Starting with Pakistan. Built for global relevance.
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
        <Pillars />
        <About />
        <Services />
        <Geography />
      </main>
      <Footer />
    </div>
  );
}
