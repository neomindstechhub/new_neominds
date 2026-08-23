import { useRef, useState } from "react";
import {
  GraduationCap,
  Smartphone,
  Settings,
  Code,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  Globe,
  Zap,
  Brain,
  Shield,
  Layers,
  Plus,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useInView, AnimatePresence } from "framer-motion";
import SEO from "@/components/SEO";
import { getBreadcrumbSchema } from "@/lib/structuredData";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PortfolioShowcaseContainer } from "@/components/ui/portfolio-showcase-container";
import { BorderBeam } from "@/components/ui/border-beam";

/* ─── Service data ──────────────────────────────────────────────── */
const services = [
  {
    icon: Brain,
    tag: "Most Popular",
    title: "Custom AI Projects",
    description:
      "LLM agents, RAG pipelines, fine-tuned models, and agentic automation systems engineered for your exact business objectives.",
    features: [
      "Multi-agent systems with LangGraph & CrewAI",
      "Generative AI & RAG deployment on production",
      "Fine-tuned domain-specific language models",
      "Predictive analytics & intelligent dashboards",
      "Edge AI & secure local model hosting",
    ],
    accent: "#FF6B35",
  },
  {
    icon: Zap,
    tag: "High ROI",
    title: "Automation Solutions",
    description:
      "Intelligent n8n & agentic workflows that eliminate repetitive work, connect your tools, and run 24/7 without human intervention.",
    features: [
      "Robotic process automation & agentic workflows",
      "Custom API connectors & data pipelines",
      "Enterprise CRM & ERP integration",
      "Real-time event processing & monitoring",
      "Cost optimization & workflow auditing",
    ],
    accent: "#FF8C42",
  },
  {
    icon: Code,
    tag: "Full Stack",
    title: "Web Development",
    description:
      "Production-grade web applications built on React, Next.js, and modern stacks — optimized for Core Web Vitals and scale.",
    features: [
      "React, Next.js, Vite — modern frameworks",
      "Fully responsive & mobile-first UI",
      "Core Web Vitals & performance optimization",
      "Advanced SEO & Structured JSON-LD",
      "Cloud deployment & CI/CD automation",
    ],
    accent: "#FF6B35",
  },
  {
    icon: Briefcase,
    tag: "Enterprise",
    title: "Product Development",
    description:
      "End-to-end digital product builds from concept to launch — with scalable architecture, design systems, and agile delivery.",
    features: [
      "Full lifecycle product engineering",
      "UI/UX prototyping & design systems",
      "Scalable microservice & API architecture",
      "Agile sprint delivery & continuous testing",
      "Enterprise security & cloud compliance",
    ],
    accent: "#FF8C42",
  },
  {
    icon: Smartphone,
    tag: "Cross-Platform",
    title: "Mobile Development",
    description:
      "High-performance iOS & Android apps with native capabilities, offline-first design, and seamless app store distribution.",
    features: [
      "iOS & Android cross-platform development",
      "Offline-first PWA & native capabilities",
      "Push notifications & real-time analytics",
      "App Store & Google Play optimization",
      "Biometric security & payment integration",
    ],
    accent: "#FF6B35",
  },
  {
    icon: GraduationCap,
    tag: "Corporate",
    title: "Custom Training Programs",
    description:
      "Bespoke upskilling programs for teams and institutions — built on your tech stack, mentored by active engineers.",
    features: [
      "Curriculum aligned with your company stack",
      "Hands-on real-client capstone projects",
      "1-on-1 mentorship & code reviews",
      "Certification prep & talent assessment",
      "Hybrid, online, or on-premise delivery",
    ],
    accent: "#FF8C42",
  },
];

/* ─── Process steps ─────────────────────────────────────────────── */
const processSteps = [
  {
    number: "01",
    title: "Discovery & Scoping",
    description:
      "We run a structured 1–2 day discovery sprint to understand your goals, tech stack, and constraints. Output: a clear scope doc and cost estimate.",
    icon: Globe,
  },
  {
    number: "02",
    title: "Architecture & Design",
    description:
      "Our engineers design the system architecture, API contracts, and UI/UX prototypes. You review and sign off before a single line of production code is written.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Build & Ship",
    description:
      "Agile 2-week sprints with weekly demos. You always know what's being built and why. CI/CD pipelines ensure zero-downtime deployments from day one.",
    icon: Zap,
  },
  {
    number: "04",
    title: "Scale & Support",
    description:
      "Post-launch monitoring, SLA-backed support, and iterative improvements. We stay on as your technical partner as your product grows.",
    icon: Shield,
  },
];

/* ─── Accordion row ─────────────────────────────────────────────── */
const ServiceRow = ({
  service,
  index,
  isOpen,
  onToggle,
}: {
  service: (typeof services)[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) => {
  const Icon = service.icon;
  const rowRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rowRef, { once: true, margin: "-5% 0px" });

  return (
    <motion.div
      ref={rowRef}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      className={`border-b transition-colors duration-300 ${
        isOpen ? "border-[#FF6B35]/25" : "border-white/8 hover:border-white/15"
      }`}
    >
      {/* Row header — always visible */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-4 sm:gap-6 py-6 sm:py-8 text-left group cursor-pointer"
        aria-expanded={isOpen}
      >
        {/* Number */}
        <span className="font-mono text-xs text-white/20 w-7 shrink-0 select-none">
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Icon */}
        <div
          className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 ${
            isOpen ? "scale-110" : "group-hover:scale-105"
          }`}
          style={{
            backgroundColor: `${service.accent}15`,
            border: `1.5px solid ${service.accent}${isOpen ? "50" : "28"}`,
          }}
        >
          <Icon
            className="w-4 h-4 sm:w-5 sm:h-5"
            style={{ color: service.accent }}
          />
        </div>

        {/* Title */}
        <span
          className={`flex-1 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black leading-tight tracking-tight transition-colors duration-300 ${
            isOpen ? "text-white" : "text-white/70 group-hover:text-white/90"
          }`}
        >
          {service.title}
        </span>

        {/* Tag — hidden on mobile */}
        <span
          className="hidden sm:inline-block font-mono text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full border shrink-0"
          style={{
            color: service.accent,
            borderColor: `${service.accent}35`,
            backgroundColor: `${service.accent}10`,
          }}
        >
          {service.tag}
        </span>

        {/* Plus / close icon */}
        <div
          className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
            isOpen
              ? "border-[#FF6B35]/40 bg-[#FF6B35]/10 rotate-45"
              : "border-white/15 bg-white/[0.03] group-hover:border-white/25"
          }`}
        >
          <Plus
            className={`w-4 h-4 transition-colors duration-300 ${
              isOpen ? "text-[#FF6B35]" : "text-white/40"
            }`}
          />
        </div>
      </button>

      {/* Expandable content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-8 pl-0 sm:pl-11 md:pl-[4.5rem] grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-6 md:gap-16">
              {/* Description + CTA */}
              <div className="space-y-6">
                <p className="text-white/55 text-base sm:text-lg leading-relaxed">
                  {service.description}
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 group/btn"
                  style={{
                    color: service.accent,
                    border: `1.5px solid ${service.accent}35`,
                    backgroundColor: `${service.accent}10`,
                  }}
                >
                  Discuss this service
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform duration-200" />
                </Link>
              </div>

              {/* Feature list */}
              <ul className="space-y-3">
                {service.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-4 h-4 mt-[3px] shrink-0"
                      style={{ color: service.accent }}
                    />
                    <span className="text-white/65 text-sm sm:text-base leading-relaxed">
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

/* ─── Page ──────────────────────────────────────────────────────── */
const Services = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const processRef = useRef<HTMLDivElement>(null);
  const processInView = useInView(processRef, { once: true, margin: "-10% 0px" });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
  ]);

  const handleToggle = (i: number) => {
    setOpenIndex(openIndex === i ? -1 : i);
  };

  return (
    <>
      <SEO
        title="AI Services | Web Dev, Automation & Custom AI | NeoMinds TechHub"
        description="Custom AI products, automation pipelines, web development, and mobile apps — engineered by NeoMinds TechHub's active production engineers in Hyderabad."
        keywords="AI services Hyderabad, custom AI development India, automation solutions, web development agency, LLM agents, NeoMinds TechHub services"
        url="/services"
        structuredData={breadcrumbSchema}
      />

      <div className="min-h-screen bg-transparent pt-24 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16">
          <Breadcrumb items={[{ label: "Services", href: "/services" }]} />

          {/* ── Header ─────────────────────────────────────────── */}
          <div className="relative space-y-6 mb-20 sm:mb-24 pt-4">
            <div className="absolute -top-20 -left-20 w-96 h-96 bg-[#FF6B35]/8 rounded-full blur-[120px] pointer-events-none" />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-mono text-xs sm:text-sm tracking-[0.3em] uppercase text-[#FF6B35]/80"
            >
              What We Build
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight max-w-4xl"
            >
              Enterprise AI &amp;
              <br />
              <span className="text-white/25">Technology Solutions</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-white/50 max-w-2xl leading-relaxed"
            >
              From custom AI products and agentic automation to web platforms and mobile apps — we engineer solutions that move fast and scale further.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#FF6B35] hover:bg-[#FF8C42] text-white rounded-xl font-semibold text-base transition-all duration-200 shadow-[0_0_40px_rgba(255,107,53,0.35)] hover:shadow-[0_0_60px_rgba(255,107,53,0.55)]"
              >
                Discuss Your Project
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/15 hover:border-white/30 text-white/70 hover:text-white rounded-xl font-semibold text-base transition-all duration-200"
              >
                Explore Training
              </Link>
            </motion.div>
          </div>

          {/* ── Stats strip ────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="grid grid-cols-2 sm:grid-cols-4 mb-20 sm:mb-24 border-t border-b border-white/8 divide-y sm:divide-y-0 divide-x-0 sm:divide-x divide-white/8"
          >
            {[
              { value: "100+", label: "Projects Delivered" },
              { value: "50+", label: "Enterprise Clients" },
              { value: "5+", label: "Years Experience" },
              { value: "24/7", label: "Support & SLAs" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex-1 basis-[calc(50%-1px)] sm:basis-auto text-center px-4 sm:px-8 py-5 sm:py-8"
              >
                <div className="text-3xl sm:text-4xl md:text-5xl font-black text-[#FF6B35]">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-xs sm:text-sm text-white/45 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* ── Services accordion ──────────────────────────────── */}
          <div className="mb-24 sm:mb-32">
            <div className="mb-10 sm:mb-14">
              <p className="font-mono text-xs sm:text-sm tracking-[0.3em] uppercase text-[#FF6B35]/80 mb-3">
                Core Offerings
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight tracking-tight">
                Six ways we can
                <span className="text-white/25"> help you ship</span>
              </h2>
            </div>

            {/* Top border */}
            <div className="border-t border-white/8">
              {services.map((service, i) => (
                <ServiceRow
                  key={service.title}
                  service={service}
                  index={i}
                  isOpen={openIndex === i}
                  onToggle={() => handleToggle(i)}
                />
              ))}
            </div>
          </div>

          {/* ── How We Work — vertical timeline ─────────────────── */}
          <div ref={processRef} className="mb-24 sm:mb-32">
            <div className="mb-12 sm:mb-16">
              <p className="font-mono text-xs sm:text-sm tracking-[0.3em] uppercase text-[#FF6B35]/80 mb-3">
                Our Process
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight tracking-tight">
                How we work
                <span className="text-white/25"> with you</span>
              </h2>
            </div>

            <div className="relative">
              {/* Vertical connector line */}
              <div className="absolute left-[2.25rem] top-10 bottom-10 w-px bg-gradient-to-b from-[#FF6B35]/40 via-[#FF6B35]/15 to-transparent hidden sm:block" />

              <div className="space-y-0">
                {processSteps.map((step, i) => {
                  const StepIcon = step.icon;
                  return (
                    <motion.div
                      key={step.number}
                      initial={{ opacity: 0, x: -20 }}
                      animate={processInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: i * 0.13 }}
                      className="relative flex gap-8 sm:gap-12 py-8 sm:py-10 border-b border-white/8 last:border-b-0 group"
                    >
                      {/* Icon node on the line */}
                      <div className="shrink-0 flex flex-col items-center">
                        <div className="w-[4.5rem] h-[4.5rem] rounded-2xl flex items-center justify-center bg-black border border-white/10 group-hover:border-[#FF6B35]/30 transition-colors duration-300 relative z-10">
                          <StepIcon className="w-5 h-5 text-[#FF6B35]" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 pt-3">
                        <div className="flex items-baseline gap-4 mb-3">
                          <span className="font-mono text-xs text-white/20 tracking-widest">
                            {step.number}
                          </span>
                          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white group-hover:text-[#FF6B35] transition-colors duration-300">
                            {step.title}
                          </h3>
                        </div>
                        <p className="text-white/45 text-sm sm:text-base leading-relaxed max-w-xl">
                          {step.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ── Portfolio Showcase ──────────────────────────────── */}
          <div className="mb-24 sm:mb-32">
            <div className="mb-10 sm:mb-14">
              <p className="font-mono text-xs sm:text-sm tracking-[0.3em] uppercase text-[#FF6B35]/80 mb-3">
                Our Work
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Projects we've shipped
              </h2>
            </div>
            <PortfolioShowcaseContainer />
          </div>

          {/* ── CTA ─────────────────────────────────────────────── */}
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent p-10 sm:p-14 md:p-20 backdrop-blur-md">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(255,107,53,0.2),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(255,140,66,0.12),transparent_50%)]" />
            <BorderBeam colorFrom="#FF6B35" colorTo="transparent" duration={8} size={100} opacity={0.5} />

            <div className="max-w-3xl">
              <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#FF6B35]/80 mb-4">
                Let's Build Together
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-5">
                Ready to ship your
                <br />
                <span className="text-white/25">next AI product?</span>
              </h2>
              <p className="text-base sm:text-lg text-white/55 max-w-xl leading-relaxed mb-8">
                Schedule a 30-minute consultation with our engineering leads. We'll scope your requirements and tell you exactly what's achievable and at what cost.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#FF6B35] hover:bg-[#FF8C42] text-white rounded-xl font-bold text-base transition-all duration-200 shadow-[0_0_50px_rgba(255,107,53,0.4)] hover:shadow-[0_0_70px_rgba(255,107,53,0.6)]"
                >
                  Discuss Your Project
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="https://wa.me/message/66JOVUC6IVP3G1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 border border-white/15 hover:border-white/30 text-white/70 hover:text-white rounded-xl font-semibold text-base transition-all duration-200"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;
