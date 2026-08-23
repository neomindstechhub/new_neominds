import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Timeline } from "@/components/ui/timeline";
import ScrollReveal from "@/components/ScrollReveal";
import { ScrollRevealItem } from "@/components/ScrollRevealItem";
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from "framer-motion";
import React, { useRef, useState } from "react";
import {
  Target,
  FileText,
  Users,
  Building2,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  Rocket,
  Brain,
  Award,
  Shield,
  Zap,
  Heart,
  ArrowRight,
  Check
} from "lucide-react";
import { Link } from "react-router-dom";
import TeamCarousel from "@/components/TeamCarousel";
import SEO from "@/components/SEO";
import { getOrganizationSchema, getBreadcrumbSchema } from "@/lib/structuredData";
import { Breadcrumb } from "@/components/Breadcrumb";

/* ── Vision / Mission interactive tilt card ── */
interface VisionMissionCardProps {
  accent: string;
  accentRgb: string;
  badge: string;
  title: string;
  icon: React.ReactNode;
  headline: string;
  body: string;
  pillars: { icon: React.ReactNode; label: string }[];
  stats: { value: string; label: string }[];
  hoverItems: string[];
  delay?: number;
}

function VisionMissionCard({
  accent,
  accentRgb,
  badge,
  title,
  icon,
  headline,
  body,
  pillars,
  stats,
  hoverItems,
  delay = 0,
}: VisionMissionCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 25 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
    setHovered(false);
  }

  return (
    <ScrollRevealItem delay={delay} duration={0.8} enableBlur blurStrength={5} threshold={0.2} className="block w-full h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
        className="relative rounded-3xl overflow-hidden cursor-default h-full"
      >
        {/* Animated gradient border */}
        <div
          className="absolute inset-0 rounded-3xl z-0 opacity-60"
          style={{
            padding: "1.5px",
            background: `linear-gradient(135deg, rgba(${accentRgb},0.7), rgba(${accentRgb},0.1) 40%, transparent 60%, rgba(${accentRgb},0.5))`,
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />

        {/* Card body */}
        <div
          className="relative z-10 rounded-3xl p-6 sm:p-8 h-full flex flex-col gap-5 backdrop-blur-xl"
          style={{
            background: `linear-gradient(145deg, rgba(${accentRgb},0.1) 0%, rgba(0,0,0,0.6) 50%, rgba(${accentRgb},0.05) 100%)`,
            border: `1px solid rgba(${accentRgb},0.18)`,
          }}
        >
          {/* Moving spotlight that follows cursor */}
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-3xl z-0"
            animate={{
              background: hovered
                ? `radial-gradient(400px circle at var(--mx, 50%) var(--my, 50%), rgba(${accentRgb},0.13), transparent 70%)`
                : "none",
            }}
            style={{ opacity: hovered ? 1 : 0 }}
          />

          {/* Ambient glow orb */}
          <div
            className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl pointer-events-none transition-opacity duration-500"
            style={{
              background: `radial-gradient(circle, rgba(${accentRgb},0.25), transparent 70%)`,
              opacity: hovered ? 1 : 0.4,
            }}
          />

          {/* Header row */}
          <div className="relative z-10 flex items-start justify-between gap-3">
            <div className="flex items-center gap-4">
              {/* Animated icon with pulsing ring */}
              <div className="relative flex-shrink-0">
                <motion.div
                  animate={{ scale: hovered ? 1.1 : 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="relative p-3.5 rounded-2xl"
                  style={{
                    background: `rgba(${accentRgb},0.15)`,
                    border: `1px solid rgba(${accentRgb},0.4)`,
                    color: accent,
                    boxShadow: hovered ? `0 0 24px rgba(${accentRgb},0.5)` : "none",
                  }}
                >
                  {icon}
                </motion.div>
                {/* Pulsing ring on hover */}
                <AnimatePresence>
                  {hovered && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: [0.6, 0], scale: [1, 1.7] }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: "easeOut" }}
                      className="absolute inset-0 rounded-2xl pointer-events-none"
                      style={{ border: `1.5px solid rgba(${accentRgb},0.6)` }}
                    />
                  )}
                </AnimatePresence>
              </div>

              <div>
                <span
                  className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase mb-1"
                  style={{
                    background: `rgba(${accentRgb},0.12)`,
                    border: `1px solid rgba(${accentRgb},0.3)`,
                    color: accent,
                  }}
                >
                  {badge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">{title}</h3>
              </div>
            </div>
          </div>

          {/* Body text */}
          <div className="relative z-10 space-y-2">
            <p className="text-white font-semibold text-sm sm:text-base leading-relaxed">
              {headline}
            </p>
            <p className="text-white/60 text-sm sm:text-base leading-relaxed">
              {body}
            </p>
          </div>

          {/* Hover-reveal items */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="relative z-10 overflow-hidden"
              >
                <div className="space-y-2 pt-1">
                  {hoverItems.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06, duration: 0.2 }}
                      className="flex items-center gap-2.5 text-xs text-white/75"
                    >
                      <div
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: accent }}
                      />
                      {item}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Pillars row */}
          <div className="relative z-10 flex flex-wrap gap-2 mt-auto">
            {pillars.map((p, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, y: -1 }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200"
                style={{
                  background: `rgba(${accentRgb},0.1)`,
                  border: `1px solid rgba(${accentRgb},0.25)`,
                  color: accent,
                }}
              >
                {p.icon}
                {p.label}
              </motion.div>
            ))}
          </div>

          {/* Stats strip */}
          <div
            className="relative z-10 flex divide-x rounded-2xl overflow-hidden mt-1"
            style={{ borderColor: `rgba(${accentRgb},0.15)`, border: `1px solid rgba(${accentRgb},0.15)` }}
          >
            {stats.map((s, i) => (
              <div
                key={i}
                className="flex-1 text-center py-3 px-2"
                style={{ background: `rgba(${accentRgb},0.05)` }}
              >
                <div className="text-base sm:text-lg font-black" style={{ color: accent }}>
                  {s.value}
                </div>
                <div className="text-[10px] text-white/45 font-medium mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </ScrollRevealItem>
  );
}

const About = () => {
  const organizationSchema = getOrganizationSchema();
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "About", url: "/about" }
  ]);

  const whyChooseUsFeatures = [
    {
      icon: Briefcase,
      title: "Real Client Projects, Real Deadlines",
      description: "Forget dummy projects. You work on actual client deliverables with real stakeholders, production repos, and deployment pipelines. Build a portfolio hiring managers take seriously.",
      highlight: "100% Live Client Work",
      color: "255,107,53",
    },
    {
      icon: Brain,
      title: "Active AI Engineers as Mentors",
      description: "Learn from lead engineers who ship production AI systems daily. Our mentors work at top product teams building multi-agent systems, RAG, and fine-tuned LLMs.",
      highlight: "Active Industry Leads",
      color: "255,140,66",
    },
    {
      icon: Target,
      title: "Domain Specializations That Pay More",
      description: "Healthcare AI, FinTech AI, E-Commerce AI, Agentic Automations—pick your specialized track. Niche AI engineers command 30–50% higher salaries than generalists.",
      highlight: "Higher Pay Tracks",
      color: "255,107,53",
    },
    {
      icon: Shield,
      title: "Production Engineering Standards",
      description: "We focus on building genuine engineering confidence with real client requirements, industry-standard tools (LangGraph, MCP, n8n, Claude Code), and continuous code reviews.",
      highlight: "Industry Standards",
      color: "255,140,66",
    },
    {
      icon: Users,
      title: "Small Cohorts, 1-on-1 Mentorship",
      description: "Strictly capped small batches per program. No getting lost in crowds of hundreds. Get direct 1-on-1 code reviews, architectural feedback, and personal interview strategy.",
      highlight: "Capped Batch Size",
      color: "255,107,53",
    },
    {
      icon: Building2,
      title: "Corporate Office Environment",
      description: "Train inside a real corporate setting in Basheerbagh, Hyderabad. Experience team standups, sprint reviews, and corporate client dynamics before your first day on the job.",
      highlight: "Real Office Dynamics",
      color: "255,140,66",
    },
    {
      icon: Rocket,
      title: "Curriculum Updated Monthly",
      description: "AI moves fast. Our curriculum is updated every month based on real HR intel and live client tech stacks. You learn what's hired for today—not last year's tools.",
      highlight: "Monthly Tech Refresh",
      color: "255,107,53",
    },
    {
      icon: Award,
      title: "Dual-Layer Certifications",
      description: "Receive NeoMinds TechHub verified badges plus free global external certifications (AWS Machine Learning, Google Cloud, Microsoft Learn, Anthropic Academy).",
      highlight: "Global Credentials",
      color: "255,140,66",
    },
    {
      icon: Heart,
      title: "Lifetime Alumni & Referral Network",
      description: "Join 5000+ community members who support each other with job referrals, technical collaboration, and hiring recommendations long after graduation.",
      highlight: "5000+ Alumni Circle",
      color: "255,107,53",
    },
  ];

  // Map features to Timeline entries
  const timelineData = whyChooseUsFeatures.map((feature) => {
    const Icon = feature.icon;
    return {
      title: feature.title,
      content: (
        <div className="space-y-3">
          <div className="flex items-center gap-2 flex-wrap">
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold"
              style={{
                backgroundColor: `rgba(${feature.color}, 0.12)`,
                border: `1px solid rgba(${feature.color}, 0.3)`,
                color: `rgb(${feature.color})`,
              }}
            >
              <Icon className="w-3.5 h-3.5" />
              {feature.highlight}
            </div>
          </div>
          <p className="text-sm sm:text-base text-white/60 leading-relaxed">
            {feature.description}
          </p>
        </div>
      ),
    };
  });

  return (
    <>
      <SEO
        title="About Us | AI Product Studio & Bootcamp | NeoMinds TechHub"
        description="NeoMinds TechHub is India's premier AI product studio and bootcamp. Learn AI, multi-agent systems, and full-stack engineering through real client projects."
        keywords="about NeoMinds TechHub, AI bootcamp India, real client projects, AI product studio, hands-on AI training, NeoMinds TechHub team, AI institute Hyderabad"
        url="/about"
        structuredData={[organizationSchema, breadcrumbSchema]}
      />

      <div className="min-h-screen bg-transparent pt-24 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16 space-y-16 sm:space-y-24">
          <Breadcrumb items={[{ label: "About", href: "/about" }]} />

          {/* ── Hero Section ── */}
          <div className="space-y-6 max-w-4xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="font-mono text-xs sm:text-sm tracking-[0.3em] uppercase text-[#FF6B35]/80"
            >
              AI Product Studio &amp; Bootcamp
            </motion.p>

            {/* ScrollReveal heading — word-by-word blur+slide */}
            <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight">
              <ScrollReveal
                size="2xl"
                align="left"
                enableBlur
                blurStrength={6}
                staggerDelay={0.08}
                duration={0.9}
                baseOpacity={0}
                baseRotation={0}
                containerClassName="my-0"
                textClassName="font-black tracking-tight leading-[1.05] text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white"
              >
                Pioneering the next
              </ScrollReveal>
              <ScrollReveal
                size="2xl"
                align="left"
                enableBlur
                blurStrength={6}
                staggerDelay={0.08}
                duration={0.9}
                baseOpacity={0}
                baseRotation={0}
                containerClassName="my-0"
                textClassName="font-black tracking-tight leading-[1.05] text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white/30"
              >
                era of AI engineers
              </ScrollReveal>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
              className="text-base sm:text-lg text-white/55 max-w-2xl leading-relaxed"
            >
              India's first dual-model AI ecosystem — we deliver real AI products for enterprise clients while training the next generation of engineers on those exact live systems.
            </motion.p>

            {/* Quick Hero Metrics — staggered entrance */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-b border-white/8 divide-y sm:divide-y-0 divide-x-0 sm:divide-x divide-white/8 mt-6">
              {[
                { value: "100+", label: "Live Client Builds" },
                { value: "5000+", label: "Engineers & Alumni" },
                { value: "1,445%", label: "Agent Skill Surge" },
                { value: "15 max", label: "Batch Size" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.7 + i * 0.1, ease: "easeOut" }}
                  className="text-center px-3 sm:px-6 py-4 sm:py-5"
                >
                  <div className="text-2xl sm:text-3xl font-black text-[#FF6B35]">{stat.value}</div>
                  <div className="text-xs text-white/50 font-medium mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── Vision & Mission Interactive Cards ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <VisionMissionCard
              accent="#FF6B35"
              accentRgb="255,107,53"
              badge="Our Future Impact"
              title="Our Vision"
              icon={<Target className="w-6 h-6" />}
              headline="A tech hub where everyone learns, teaches, and grows together."
              body="We envision NeoMinds TechHub as a thriving global community where members build real products, share knowledge, and continuously upgrade their skills in tandem with industry demands."
              pillars={[
                { icon: <Users className="w-4 h-4" />, label: "Collaborative Learning" },
                { icon: <Zap className="w-4 h-4" />, label: "Live Production" },
                { icon: <Rocket className="w-4 h-4" />, label: "Infinite Growth" },
              ]}
              stats={[
                { value: "5000+", label: "Community" },
                { value: "Global", label: "Reach" },
                { value: "Lifetime", label: "Access" },
              ]}
              hoverItems={[
                "Build real AI products alongside peers",
                "Share knowledge across 5000+ alumni",
                "Grow with an always-updated curriculum",
              ]}
              delay={0}
            />

            <VisionMissionCard
              accent="#FF8C42"
              accentRgb="255,140,66"
              badge="Our Daily Commitment"
              title="Our Mission"
              icon={<FileText className="w-6 h-6" />}
              headline="Bridge the gap between theoretical learning and industry execution."
              body="At NeoMinds TechHub, we eliminate generic tutorials. We build production AI systems for real businesses and train developers through direct involvement in live sprints and client deliverables."
              pillars={[
                { icon: <Briefcase className="w-4 h-4" />, label: "Real Client Work" },
                { icon: <Brain className="w-4 h-4" />, label: "Industry Mentors" },
                { icon: <Shield className="w-4 h-4" />, label: "Production Repos" },
              ]}
              stats={[
                { value: "100%", label: "Live Projects" },
                { value: "Zero", label: "Theory-Only" },
                { value: "Day-1", label: "Job-Ready" },
              ]}
              hoverItems={[
                "Work inside real client sprint cycles",
                "Learn from engineers shipping daily",
                "Deploy to production from week one",
              ]}
              delay={0.15}
            />
          </div>

          {/* ── Corporate Office + Training Institute Dual Model ── */}
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <ScrollRevealItem threshold={0.3} duration={0.6} enableBlur className="block">
                <Badge className="bg-[#FF6B35]/20 text-[#FF6B35] border-[#FF6B35]/40 px-3 py-1 text-xs uppercase tracking-wider font-bold">
                  Unique Educational Architecture
                </Badge>
              </ScrollRevealItem>

              <ScrollReveal
                size="xl"
                align="center"
                enableBlur
                blurStrength={5}
                staggerDelay={0.07}
                duration={0.8}
                baseOpacity={0}
                baseRotation={0}
                containerClassName="my-0"
                textClassName="font-bold text-3xl sm:text-4xl text-white"
              >
                Corporate Office + Institute Dual Model
              </ScrollReveal>

              <ScrollRevealItem threshold={0.3} delay={0.2} duration={0.7} enableBlur className="block">
                <p className="text-white/70 max-w-2xl mx-auto text-sm sm:text-base">
                  Why learn in a vacuum when you can train inside an active software engineering environment?
                </p>
              </ScrollRevealItem>
            </div>

            <ScrollRevealItem threshold={0.15} duration={0.9} enableBlur blurStrength={6} className="block w-full">
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent p-6 sm:p-10 md:p-14 backdrop-blur-xl shadow-2xl">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(255,107,53,0.15),_transparent_55%),radial-gradient(circle_at_bottom_right,_rgba(255,140,66,0.12),_transparent_45%)]" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 relative z-10">
                  {/* Corporate Office Block */}
                  <ScrollRevealItem delay={0.1} duration={0.75} enableBlur blurStrength={4} threshold={0.1} className="block">
                    <div className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-black/50 backdrop-blur-md space-y-5 hover:border-[#FF6B35]/40 transition-all">
                      <div className="flex items-center gap-3">
                        <div className="p-3 rounded-xl bg-[#FF6B35]/20 border border-[#FF6B35]/40 text-[#FF6B35]">
                          <Building2 className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold text-white">1. Corporate Product Studio</h3>
                      </div>
                      <p className="text-white/80 leading-relaxed text-sm sm:text-base">
                        Our corporate studio is where actual enterprise software and AI systems are architected and deployed for clients worldwide. Students participate in sprint planning, code reviews, and live production deployments.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                        {[
                          "Real Client Projects",
                          "Production Microservices",
                          "Agile Team Sprints",
                          "Client Deliverable Deadlines",
                          "Code Review Standards",
                          "Enterprise Cloud Stack",
                        ].map((item, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-white/90 bg-white/[0.03] p-2.5 rounded-xl border border-white/5">
                            <Check className="w-4 h-4 text-[#FF6B35] flex-shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </ScrollRevealItem>

                  {/* Training Institute Block */}
                  <ScrollRevealItem delay={0.22} duration={0.75} enableBlur blurStrength={4} threshold={0.1} className="block">
                    <div className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-black/50 backdrop-blur-md space-y-5 hover:border-[#FF8C42]/40 transition-all">
                      <div className="flex items-center gap-3">
                        <div className="p-3 rounded-xl bg-[#FF8C42]/20 border border-[#FF8C42]/40 text-[#FF8C42]">
                          <GraduationCap className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold text-white">2. Training Institute &amp; Bootcamp</h3>
                      </div>
                      <p className="text-white/80 leading-relaxed text-sm sm:text-base">
                        Structured modular bootcamps engineered to build zero-to-production competence in Agentic AI, AI Engineering, Full Stack Vibe Coding, and Pharma AI Analytics.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                        {[
                          "Domain-Specific Curricula",
                          "1-on-1 Code Mentorship",
                          "Hands-on Engineering Labs",
                          "Global Certifications Prep",
                          "Mock Technical Interviews",
                          "Placement & Career Support",
                        ].map((item, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-white/90 bg-white/[0.03] p-2.5 rounded-xl border border-white/5">
                            <Check className="w-4 h-4 text-[#FF8C42] flex-shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </ScrollRevealItem>
                </div>

                {/* Bottom Dual Model Banner */}
                <ScrollRevealItem delay={0.3} duration={0.7} threshold={0.1} className="block mt-8">
                  <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#FF6B35]/15 via-black/60 to-[#FF8C42]/15 border border-[#FF6B35]/30 text-center">
                    <p className="text-white/90 text-sm sm:text-base">
                      <strong className="text-[#FF6B35]">The Best of Both Worlds:</strong> Learn in structured modules, apply in a real corporate studio. This unique dual model ensures our graduates are truly industry-ready from Day 1.
                    </p>
                  </div>
                </ScrollRevealItem>
              </div>
            </ScrollRevealItem>
          </div>

          {/* ── Why Choose NeoMinds TechHub — Timeline ── */}
          <div className="space-y-10">
            <div className="space-y-3">
              <ScrollRevealItem threshold={0.4} duration={0.6} enableBlur className="block">
                <p className="font-mono text-xs sm:text-sm tracking-[0.3em] uppercase text-[#FF6B35]/80">
                  Why We're Different
                </p>
              </ScrollRevealItem>

              <div className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight tracking-tight">
                <ScrollReveal
                  size="2xl"
                  align="left"
                  enableBlur
                  blurStrength={6}
                  staggerDelay={0.08}
                  duration={0.9}
                  baseOpacity={0}
                  baseRotation={0}
                  containerClassName="my-0"
                  textClassName="font-black tracking-tight leading-tight text-4xl sm:text-5xl md:text-6xl text-white"
                >
                  Why engineers choose
                </ScrollReveal>
                <ScrollReveal
                  size="2xl"
                  align="left"
                  enableBlur
                  blurStrength={6}
                  staggerDelay={0.08}
                  duration={0.9}
                  baseOpacity={0}
                  baseRotation={0}
                  containerClassName="my-0"
                  textClassName="font-black tracking-tight leading-tight text-4xl sm:text-5xl md:text-6xl text-white/30"
                >
                  NeoMinds TechHub
                </ScrollReveal>
              </div>
            </div>

            {/* Timeline component — scroll-driven progress line */}
            <Timeline data={timelineData} />
          </div>



          {/* ── Premium Call to Action ── */}
          <ScrollRevealItem threshold={0.2} duration={1} enableBlur blurStrength={6} className="block w-full">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent p-8 sm:p-12 md:p-16 backdrop-blur-xl shadow-2xl text-center">
              <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,107,53,0.25),_transparent_55%),radial-gradient(circle_at_bottom_right,_rgba(255,140,66,0.15),_transparent_45%)]" />
              <div className="max-w-3xl mx-auto space-y-6">
                <ScrollReveal
                  size="xl"
                  align="center"
                  enableBlur
                  blurStrength={5}
                  staggerDelay={0.06}
                  duration={0.8}
                  baseOpacity={0}
                  baseRotation={0}
                  containerClassName="my-0"
                  textClassName="font-black tracking-tight text-3xl sm:text-4xl md:text-5xl text-white"
                >
                  Ready to Experience the NeoMinds TechHub Difference?
                </ScrollReveal>

                <ScrollRevealItem delay={0.2} duration={0.7} enableBlur threshold={0.2} className="block">
                  <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl mx-auto">
                    Join 5000+ students and engineers building production AI products. Book a free demo session to tour our Basheerbagh office or attend an online preview.
                  </p>
                </ScrollRevealItem>

                <ScrollRevealItem delay={0.35} duration={0.7} enableBlur threshold={0.2} className="block">
                  <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
                    <Button
                      size="lg"
                      asChild
                      className="bg-[#FF6B35] text-white hover:bg-[#FF8C42] font-semibold shadow-[0_0_30px_rgba(255,107,53,0.5)] hover:shadow-[0_0_40px_rgba(255,107,53,0.7)] transition-all duration-300"
                    >
                      <a
                        href="https://docs.google.com/forms/d/e/1FAIpQLScEhR0UH4QBYOWjG8ADyqwzv10Hq1ud6f92DGhT_3Wws-uHUA/viewform?usp=dialog"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        Book Free Demo <ArrowRight className="w-4 h-4" />
                      </a>
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      asChild
                      className="border-[#FF6B35] bg-[#FF6B35]/10 text-white hover:bg-[#FF6B35]/20 hover:border-[#FF6B35] backdrop-blur"
                    >
                      <Link to="/courses">Explore Programs</Link>
                    </Button>
                  </div>
                </ScrollRevealItem>
              </div>
            </div>
          </ScrollRevealItem>

        </div>
      </div>
    </>
  );
};

export default About;
