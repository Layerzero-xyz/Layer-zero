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

function HeroWaves() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <svg
        className="absolute bottom-0 left-0 w-full h-[60%] md:h-[70%]"
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="waveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(17 82% 53%)" stopOpacity="0" />
            <stop offset="30%" stopColor="hsl(17 82% 53%)" stopOpacity="0.06" />
            <stop offset="50%" stopColor="hsl(17 82% 53%)" stopOpacity="0.1" />
            <stop offset="70%" stopColor="hsl(17 82% 53%)" stopOpacity="0.06" />
            <stop offset="100%" stopColor="hsl(17 82% 53%)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="waveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(17 82% 53%)" stopOpacity="0" />
            <stop offset="20%" stopColor="hsl(17 82% 53%)" stopOpacity="0.04" />
            <stop offset="50%" stopColor="hsl(17 82% 53%)" stopOpacity="0.08" />
            <stop offset="80%" stopColor="hsl(17 82% 53%)" stopOpacity="0.04" />
            <stop offset="100%" stopColor="hsl(17 82% 53%)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="waveGrad3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(17 82% 53%)" stopOpacity="0" />
            <stop offset="40%" stopColor="hsl(17 82% 53%)" stopOpacity="0.03" />
            <stop offset="60%" stopColor="hsl(17 82% 53%)" stopOpacity="0.06" />
            <stop offset="100%" stopColor="hsl(17 82% 53%)" stopOpacity="0" />
          </linearGradient>
          <filter id="waveBlur">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
          </filter>
        </defs>
        <g style={{ animation: "wave-flow 8s ease-in-out infinite" }}>
          <path
            d="M0,350 C120,280 240,320 360,300 C480,280 600,240 720,260 C840,280 960,340 1080,310 C1200,280 1320,250 1440,280 L1440,600 L0,600 Z"
            fill="url(#waveGrad1)"
            filter="url(#waveBlur)"
          />
        </g>
        <g style={{ animation: "wave-flow-alt 10s ease-in-out infinite" }}>
          <path
            d="M0,380 C180,340 300,400 480,370 C660,340 780,300 960,330 C1140,360 1260,400 1440,360 L1440,600 L0,600 Z"
            fill="url(#waveGrad2)"
            filter="url(#waveBlur)"
          />
        </g>
        <g style={{ animation: "wave-flow 12s ease-in-out infinite" }}>
          <path
            d="M0,420 C200,400 400,440 600,410 C800,380 1000,420 1200,400 C1300,390 1380,410 1440,400 L1440,600 L0,600 Z"
            fill="url(#waveGrad3)"
          />
        </g>
      </svg>
    </div>
  );
}

function HeroGeometric() {
  return (
    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[550px] md:h-[550px] pointer-events-none opacity-[0.15] md:opacity-[0.2]" aria-hidden="true">
      <svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(17 82% 53%)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="hsl(17 82% 53%)" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <circle cx="250" cy="250" r="200" fill="none" stroke="url(#arcGrad)" strokeWidth="0.5" style={{ animation: "spin-slow 60s linear infinite" }} />
        <circle cx="250" cy="250" r="160" fill="none" stroke="hsl(17 82% 53%)" strokeOpacity="0.15" strokeWidth="0.5" strokeDasharray="8 16" style={{ animation: "spin-slow-reverse 45s linear infinite" }} />
        <circle cx="250" cy="250" r="120" fill="none" stroke="hsl(17 82% 53%)" strokeOpacity="0.2" strokeWidth="0.5" />
        <circle cx="250" cy="250" r="80" fill="none" stroke="hsl(17 82% 53%)" strokeOpacity="0.1" strokeWidth="0.5" strokeDasharray="4 12" style={{ animation: "spin-slow 30s linear infinite" }} />

        <path d="M250,50 L250,80" stroke="hsl(17 82% 53%)" strokeOpacity="0.3" strokeWidth="1" />
        <path d="M250,420 L250,450" stroke="hsl(17 82% 53%)" strokeOpacity="0.3" strokeWidth="1" />
        <path d="M50,250 L80,250" stroke="hsl(17 82% 53%)" strokeOpacity="0.3" strokeWidth="1" />
        <path d="M420,250 L450,250" stroke="hsl(17 82% 53%)" strokeOpacity="0.3" strokeWidth="1" />

        <circle cx="250" cy="50" r="3" fill="hsl(17 82% 53%)" fillOpacity="0.4" style={{ animation: "node-pulse 3s ease-in-out infinite" }} />
        <circle cx="450" cy="250" r="3" fill="hsl(17 82% 53%)" fillOpacity="0.4" style={{ animation: "node-pulse 3s ease-in-out infinite 1s" }} />
        <circle cx="250" cy="450" r="3" fill="hsl(17 82% 53%)" fillOpacity="0.4" style={{ animation: "node-pulse 3s ease-in-out infinite 2s" }} />
        <circle cx="50" cy="250" r="3" fill="hsl(17 82% 53%)" fillOpacity="0.3" style={{ animation: "node-pulse 3s ease-in-out infinite 0.5s" }} />

        <path d="M110,110 L160,160" stroke="hsl(17 82% 53%)" strokeOpacity="0.15" strokeWidth="0.5" />
        <path d="M340,160 L390,110" stroke="hsl(17 82% 53%)" strokeOpacity="0.15" strokeWidth="0.5" />
        <path d="M160,340 L110,390" stroke="hsl(17 82% 53%)" strokeOpacity="0.15" strokeWidth="0.5" />
        <path d="M340,340 L390,390" stroke="hsl(17 82% 53%)" strokeOpacity="0.15" strokeWidth="0.5" />

        <circle cx="250" cy="250" r="4" fill="hsl(17 82% 53%)" fillOpacity="0.5" />
        <circle cx="250" cy="250" r="8" fill="none" stroke="hsl(17 82% 53%)" strokeOpacity="0.2" strokeWidth="0.5" />
      </svg>
    </div>
  );
}

function NetworkGraphic() {
  const nodes = [
    { cx: 80, cy: 60, r: 5, label: "Markets", delay: 0 },
    { cx: 220, cy: 40, r: 6, label: "Regulators", delay: 0.5 },
    { cx: 350, cy: 70, r: 5, label: "Institutions", delay: 1 },
    { cx: 150, cy: 150, r: 7, label: "Policy", delay: 1.5 },
    { cx: 280, cy: 160, r: 6, label: "Ecosystem", delay: 0.8 },
    { cx: 60, cy: 200, r: 4, delay: 0.3 },
    { cx: 380, cy: 180, r: 4, delay: 1.2 },
    { cx: 200, cy: 240, r: 5, delay: 0.6 },
    { cx: 320, cy: 250, r: 4, delay: 1.8 },
    { cx: 120, cy: 280, r: 3, delay: 0.9 },
  ];

  const connections = [
    [0, 1], [1, 2], [0, 3], [1, 4], [2, 4],
    [3, 4], [5, 0], [5, 3], [6, 2], [6, 4],
    [3, 7], [4, 7], [7, 8], [4, 8], [5, 9],
    [3, 9], [7, 9],
  ];

  return (
    <div className="absolute right-0 top-0 w-full h-full pointer-events-none overflow-hidden" aria-hidden="true">
      <svg
        viewBox="0 0 440 320"
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[300px] h-[220px] md:w-[440px] md:h-[320px] opacity-30 md:opacity-40"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="nodeGlow">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
          </filter>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(17 82% 53%)" stopOpacity="0.3" />
            <stop offset="50%" stopColor="hsl(17 82% 53%)" stopOpacity="0.15" />
            <stop offset="100%" stopColor="hsl(17 82% 53%)" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {connections.map(([from, to], i) => (
          <line
            key={`conn-${i}`}
            x1={nodes[from].cx}
            y1={nodes[from].cy}
            x2={nodes[to].cx}
            y2={nodes[to].cy}
            stroke="hsl(17 82% 53%)"
            strokeOpacity="0.15"
            strokeWidth="0.8"
            strokeDasharray="3 6"
            style={{ animation: `line-draw 3s ease-in-out infinite ${i * 0.2}s` }}
          />
        ))}

        {nodes.map((node, i) => (
          <g key={`node-${i}`}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r * 3}
              fill="hsl(17 82% 53%)"
              fillOpacity="0.05"
              filter="url(#nodeGlow)"
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r}
              fill="hsl(17 82% 53%)"
              fillOpacity="0.5"
              style={{ animation: `node-pulse 3s ease-in-out infinite ${node.delay}s` }}
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r={node.r + 3}
              fill="none"
              stroke="hsl(17 82% 53%)"
              strokeOpacity="0.2"
              strokeWidth="0.5"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

function EcosystemOrbital() {
  const groups = [
    { label: "Markets", angle: 0 },
    { label: "Regulators", angle: 120 },
    { label: "Institutions", angle: 240 },
  ];

  const r = 100;
  const cx = 160;
  const cy = 140;

  return (
    <div className="hidden lg:block absolute right-0 top-0 w-[320px] h-[280px] pointer-events-none opacity-40" aria-hidden="true">
      <svg viewBox="0 0 320 280" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <filter id="orbGlow">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" />
          </filter>
        </defs>

        <circle cx={cx} cy={cy} r={r} fill="none" stroke="hsl(17 82% 53%)" strokeOpacity="0.12" strokeWidth="0.8" strokeDasharray="4 8" style={{ animation: "spin-slow 40s linear infinite" }} />
        <circle cx={cx} cy={cy} r={r * 0.55} fill="none" stroke="hsl(17 82% 53%)" strokeOpacity="0.08" strokeWidth="0.5" style={{ animation: "spin-slow-reverse 30s linear infinite" }} />

        <circle cx={cx} cy={cy} r="6" fill="hsl(17 82% 53%)" fillOpacity="0.6" style={{ animation: "node-pulse 4s ease-in-out infinite" }} />
        <circle cx={cx} cy={cy} r="12" fill="none" stroke="hsl(17 82% 53%)" strokeOpacity="0.2" strokeWidth="0.5" />
        <circle cx={cx} cy={cy} r="20" fill="hsl(17 82% 53%)" fillOpacity="0.03" filter="url(#orbGlow)" />

        {groups.map((g, i) => {
          const rad = (g.angle * Math.PI) / 180;
          const nx = cx + r * Math.cos(rad);
          const ny = cy + r * Math.sin(rad);
          return (
            <g key={`orb-${i}`}>
              <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="hsl(17 82% 53%)" strokeOpacity="0.12" strokeWidth="0.8" strokeDasharray="3 5" />
              <circle cx={nx} cy={ny} r="16" fill="hsl(17 82% 53%)" fillOpacity="0.04" filter="url(#orbGlow)" />
              <circle cx={nx} cy={ny} r="5" fill="hsl(17 82% 53%)" fillOpacity="0.45" style={{ animation: `node-pulse 3s ease-in-out infinite ${i * 0.8}s` }} />
              <circle cx={nx} cy={ny} r="9" fill="none" stroke="hsl(17 82% 53%)" strokeOpacity="0.15" strokeWidth="0.5" />
              <text x={nx} y={ny + 20} textAnchor="middle" fill="hsl(17 82% 53%)" fillOpacity="0.4" fontSize="8" fontFamily="Inter, sans-serif" letterSpacing="0.05em">
                {g.label}
              </text>
            </g>
          );
        })}

        {groups.map((g, i) => {
          const rad1 = (g.angle * Math.PI) / 180;
          const rad2 = (groups[(i + 1) % 3].angle * Math.PI) / 180;
          const nx1 = cx + r * Math.cos(rad1);
          const ny1 = cy + r * Math.sin(rad1);
          const nx2 = cx + r * Math.cos(rad2);
          const ny2 = cy + r * Math.sin(rad2);
          return (
            <line key={`arc-${i}`} x1={nx1} y1={ny1} x2={nx2} y2={ny2} stroke="hsl(17 82% 53%)" strokeOpacity="0.08" strokeWidth="0.5" strokeDasharray="2 6" />
          );
        })}
      </svg>
    </div>
  );
}

function GeometricAccent() {
  return (
    <div className="absolute left-0 bottom-0 w-[200px] h-[200px] md:w-[300px] md:h-[300px] pointer-events-none opacity-[0.12]" aria-hidden="true">
      <svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <polygon points="150,20 280,170 20,170" fill="none" stroke="hsl(17 82% 53%)" strokeOpacity="0.3" strokeWidth="0.5" />
        <polygon points="150,50 250,160 50,160" fill="none" stroke="hsl(17 82% 53%)" strokeOpacity="0.2" strokeWidth="0.5" />
        <polygon points="150,80 220,150 80,150" fill="none" stroke="hsl(17 82% 53%)" strokeOpacity="0.15" strokeWidth="0.5" />

        <line x1="150" y1="20" x2="150" y2="170" stroke="hsl(17 82% 53%)" strokeOpacity="0.1" strokeWidth="0.5" />
        <line x1="20" y1="170" x2="280" y2="170" stroke="hsl(17 82% 53%)" strokeOpacity="0.1" strokeWidth="0.5" />

        <circle cx="150" cy="20" r="2.5" fill="hsl(17 82% 53%)" fillOpacity="0.35" style={{ animation: "node-pulse 4s ease-in-out infinite" }} />
        <circle cx="280" cy="170" r="2.5" fill="hsl(17 82% 53%)" fillOpacity="0.35" style={{ animation: "node-pulse 4s ease-in-out infinite 1.3s" }} />
        <circle cx="20" cy="170" r="2.5" fill="hsl(17 82% 53%)" fillOpacity="0.35" style={{ animation: "node-pulse 4s ease-in-out infinite 2.6s" }} />

        <path d="M50,200 Q100,250 50,300" fill="none" stroke="hsl(17 82% 53%)" strokeOpacity="0.1" strokeWidth="0.5" />
        <path d="M80,200 Q130,250 80,300" fill="none" stroke="hsl(17 82% 53%)" strokeOpacity="0.08" strokeWidth="0.5" />
      </svg>
    </div>
  );
}

function GradientDivider() {
  return <div className="gradient-divider" aria-hidden="true" />;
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
    <section className="min-h-screen flex items-center relative overflow-hidden" data-testid="section-hero">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.03] via-transparent to-transparent" />
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-[160px] pointer-events-none" style={{ background: "radial-gradient(circle, hsl(17 82% 53% / 0.1) 0%, transparent 70%)", animation: "glow-pulse 6s ease-in-out infinite, glow-drift 15s ease-in-out infinite" }} aria-hidden="true" />
      <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full blur-[180px] -translate-y-1/3 translate-x-1/4 pointer-events-none" style={{ background: "radial-gradient(circle, hsl(17 82% 53% / 0.07) 0%, transparent 60%)", animation: "glow-pulse 8s ease-in-out infinite 2s" }} aria-hidden="true" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full blur-[140px] pointer-events-none" style={{ background: "radial-gradient(circle, hsl(17 82% 53% / 0.06) 0%, transparent 70%)", animation: "glow-pulse 7s ease-in-out infinite 1s" }} aria-hidden="true" />
      <HeroWaves />
      <HeroGeometric />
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
    <section id="why" className="py-24 md:py-32 lg:py-40 relative overflow-hidden" data-testid="section-why">
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] via-transparent to-transparent" />
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full blur-[180px] pointer-events-none" style={{ background: "radial-gradient(circle, hsl(17 82% 53% / 0.05) 0%, transparent 70%)" }} aria-hidden="true" />
      <NetworkGraphic />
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
    <section id="who" className="py-24 md:py-32 lg:py-40 relative overflow-hidden" data-testid="section-who">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[200px] pointer-events-none" style={{ background: "radial-gradient(circle, hsl(17 82% 53% / 0.05) 0%, transparent 70%)" }} aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        <FadeInSection>
          <div className="flex items-center gap-3 mb-16 relative">
            <div className="h-[2px] w-8 bg-primary" />
            <h2 className="text-xs uppercase tracking-[0.25em] text-primary font-medium" data-testid="text-who-label">
              Who We Work With
            </h2>
            <EcosystemOrbital />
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
    <section id="what" className="py-24 md:py-32 lg:py-40 relative overflow-hidden" data-testid="section-what">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.015] to-transparent" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[160px] pointer-events-none" style={{ background: "radial-gradient(circle, hsl(17 82% 53% / 0.04) 0%, transparent 70%)" }} aria-hidden="true" />
      <GeometricAccent />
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
      <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.02] to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full blur-[200px] pointer-events-none" style={{ background: "radial-gradient(ellipse, hsl(17 82% 53% / 0.06) 0%, transparent 70%)", animation: "glow-pulse 8s ease-in-out infinite" }} aria-hidden="true" />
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
        <GradientDivider />
        <WhyWeExist />
        <GradientDivider />
        <WhoWeWorkWith />
        <GradientDivider />
        <WhatWeDo />
        <GradientDivider />
        <ClosingSection />
      </main>
      <Footer />
    </div>
  );
}
