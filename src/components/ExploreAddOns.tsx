import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import OptionWheel from "@/components/OptionWheel";
import { Button } from "@/components/ui/button";
import {
  Settings,
  Zap,
  Code,
  Monitor,
  Shield,
  Megaphone,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export interface ProgramCatalogItem {
  id: string;
  name: string;
  wheelLabel: string;
  subtitle: string;
  description: string;
  duration: string;
  level: string;
  slug: string;
  icon: any;
  color: string;
  highlights: string[];
}

const PROGRAM_IMAGES: Record<string, string> = {
  agentx: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
  "agentic-ai": "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80",
  "vibe-coding": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
  "ai-power-user": "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80",
  "ai-pharma": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
  "digital-marketing": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
  "data-science": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
};

const PROGRAM_CATALOG: ProgramCatalogItem[] = [
  {
    id: "agentx",
    name: "AgentX Flagship Program",
    wheelLabel: "AgentX Flagship",
    subtitle: "Autonomous Multi-Agent Systems & MCP Servers",
    description:
      "Build production multi-agent swarms, Model Context Protocol (MCP) servers, and LLM automation pipelines with LangGraph & CrewAI.",
    duration: "8 Weeks (2 Months)",
    level: "Intermediate to Advanced",
    slug: "agentx-agentic-ai-automations",
    icon: Settings,
    color: "#FF6B35",
    highlights: ["LangGraph Multi-Agent Swarms", "MCP Server Architecture", "Pair Programming on Live Client Repos"],
  },
  {
    id: "agentic-ai",
    name: "Agentic AI & Automation",
    wheelLabel: "Agentic AI",
    subtitle: "Autonomous Workflows & Decision Engines",
    description:
      "Engineer autonomous AI agents that think, make decisions, execute complex logic, and integrate seamlessly with enterprise APIs.",
    duration: "8 Weeks",
    level: "Intermediate to Advanced",
    slug: "agentic-ai-automation",
    icon: Zap,
    color: "#38BDF8",
    highlights: ["Agentic Decision Memory", "Function Calling & Tools", "Autonomous Workflow Guardrails"],
  },
  {
    id: "vibe-coding",
    name: "Full Stack AI Engineer",
    wheelLabel: "Full Stack AI Eng.",
    subtitle: "Production RAG, LLMs & Next.js/Python",
    description:
      "Master production hybrid RAG, LLM fine-tuning, Next.js & Python microservices, and AWS MLOps cloud deployment.",
    duration: "24 Weeks (6 Months)",
    level: "Advanced Level",
    slug: "ai-engineer-vibe-coding",
    icon: Code,
    color: "#34A853",
    highlights: ["Enterprise Hybrid RAG", "LLM Fine-Tuning & Quantization", "AWS & Cloud MLOps"],
  },
  {
    id: "ai-power-user",
    name: "AI Power User & Productivity",
    wheelLabel: "AI Power User",
    subtitle: "No-Code Automation & Custom GPTs",
    description:
      "Master ChatGPT, Claude Artifacts, custom GPTs, and no-code Zapier automations to multiply your daily executive productivity.",
    duration: "6 Weeks",
    level: "Beginner to Intermediate",
    slug: "ai-power-user",
    icon: Monitor,
    color: "#FBBC05",
    highlights: ["Advanced Reasoning Prompts", "Claude Artifact Building", "Zapier & Make Automations"],
  },
  {
    id: "ai-pharma",
    name: "AI for Pharma & Healthcare",
    wheelLabel: "AI Pharma",
    subtitle: "Clinical Data Analytics & Pharmacovigilance",
    description:
      "Tailored for healthcare & pharma graduates. Master AI pharmacovigilance, clinical trial data analytics, and Power BI dashboards.",
    duration: "16 Weeks (4 Months)",
    level: "Beginner to Intermediate",
    slug: "ai-for-pharma-healthcare",
    icon: Shield,
    color: "#EA4335",
    highlights: ["Pharmacovigilance AI Triage", "Power BI Clinical Dashboards", "Regulatory Compliance & HIPAA"],
  },
  {
    id: "digital-marketing",
    name: "AI Digital Marketing & GEO",
    wheelLabel: "Digital Marketing",
    subtitle: "Generative Engine Optimization & Midjourney",
    description:
      "Master Generative Engine Optimization (GEO), Answer Engine Optimization (AEO), Midjourney v7, Sora video, and lead gen pipelines.",
    duration: "12 Weeks (3 Months)",
    level: "Beginner to Intermediate",
    slug: "digital-marketing-analyst",
    icon: Megaphone,
    color: "#C084FC",
    highlights: ["Generative Engine Optimization (GEO)", "Midjourney v7 & Sora Video Studio", "Automated Lead Gen Pipelines"],
  },
  {
    id: "data-science",
    name: "Full Stack AI & Data Science",
    wheelLabel: "AI Data Science",
    subtitle: "IIT-Inspired Machine Learning & PyTorch",
    description:
      "IIT-inspired data science curriculum covering Python, PyTorch deep learning, Big Data Spark processing, and MLOps.",
    duration: "20 Weeks (5 Months)",
    level: "Intermediate to Advanced",
    slug: "applied-data-science-genai",
    icon: BarChart3,
    color: "#FF6B35",
    highlights: ["Predictive Analytics & Statistics", "PyTorch Deep Learning", "Big Data Spark & MLOps"],
  },
];

const ExploreAddOns: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  const catalogLength = PROGRAM_CATALOG.length;

  const activeProgram = PROGRAM_CATALOG[activeIndex] || PROGRAM_CATALOG[0];
  const IconComponent = activeProgram.icon;

  return (
    <section className="relative w-full bg-black text-white select-none">
      {/* Desktop View: Natural Layout View */}
      <div className="hidden lg:block relative w-full bg-black py-16 xl:py-24">
        
        {/* Container — Centered in Viewport */}
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between overflow-hidden px-6 lg:px-12">
          
          {/* ======================================================== */}
          {/* LEFT: SLEEK INTERACTIVE PROGRAM SELECTOR NAVIGATOR */}
          {/* ======================================================== */}
          <div className="w-[46%] h-full flex flex-col justify-center relative pl-0 pr-6">
            <div className="mb-4 space-y-2">
              <span
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-[11px] font-mono font-bold uppercase tracking-[0.2em] shadow-md"
                style={{
                  borderColor: `${activeProgram.color}40`,
                  backgroundColor: `${activeProgram.color}15`,
                  color: activeProgram.color,
                }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Our Programs
              </span>
              <h2 className="text-2xl xl:text-3xl font-black text-white tracking-tight leading-tight">
                AI Training Powered by<br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white/90 to-white/70">
                  Real Client Work
                </span>
              </h2>
            </div>

            {/* Interactive Program List */}
            <div className="space-y-2.5 my-2 max-h-[55vh] overflow-y-auto pr-2 scrollbar-none">
              {PROGRAM_CATALOG.map((item, index) => {
                const isActive = index === activeIndex;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveIndex(index)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-300 flex items-center justify-between group relative overflow-hidden ${
                      isActive
                        ? "bg-gradient-to-r from-white/[0.09] via-white/[0.04] to-transparent border-white/30 shadow-lg scale-[1.01]"
                        : "bg-white/[0.02] border-white/5 hover:border-white/20 hover:bg-white/[0.05]"
                    }`}
                    style={{
                      borderColor: isActive ? `${item.color}70` : undefined,
                      boxShadow: isActive ? `0 0 25px ${item.color}25, inset 0 0 15px ${item.color}10` : undefined,
                    }}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeProgramPill"
                        className="absolute left-0 top-0 bottom-0 w-1.5 rounded-r-full"
                        style={{ backgroundColor: item.color }}
                        transition={{ type: "spring", stiffness: 400, damping: 35 }}
                      />
                    )}

                    <div className="flex items-center gap-3.5 min-w-0 pl-1.5">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border transition-all ${
                          isActive ? "scale-105 shadow-md" : "opacity-60 group-hover:opacity-100"
                        }`}
                        style={{
                          backgroundColor: isActive ? `${item.color}25` : "rgba(255,255,255,0.05)",
                          borderColor: isActive ? `${item.color}60` : "rgba(255,255,255,0.1)",
                        }}
                      >
                        <Icon className="w-4 h-4" style={{ color: isActive ? item.color : "#94A3B8" }} />
                      </div>

                      <div className="min-w-0">
                        <h4 className={`text-sm font-bold truncate transition-colors ${isActive ? "text-white font-extrabold" : "text-white/70 group-hover:text-white"}`}>
                          {item.name}
                        </h4>
                        <p className="text-[11px] font-mono text-white/40 truncate mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 ml-3">
                      <span
                        className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border transition-all ${
                          isActive ? "opacity-100 shadow-sm" : "opacity-40 group-hover:opacity-75"
                        }`}
                        style={{
                          color: isActive ? item.color : "rgba(255,255,255,0.6)",
                          borderColor: isActive ? `${item.color}50` : "rgba(255,255,255,0.1)",
                          backgroundColor: isActive ? `${item.color}15` : "transparent",
                        }}
                      >
                        {item.duration}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Step Counter / Progress Bar */}
            <div className="flex items-center justify-between pt-3 border-t border-white/10 mt-3">
              <div className="flex items-center gap-1.5">
                {PROGRAM_CATALOG.map((item, i) => (
                  <motion.button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    animate={{
                      width: i === activeIndex ? 28 : 8,
                      backgroundColor: i === activeIndex ? activeProgram.color : "rgba(255,255,255,0.2)",
                    }}
                    transition={{ duration: 0.3 }}
                    className="h-[4px] rounded-full"
                  />
                ))}
              </div>
              <span
                className="text-xs font-mono font-bold tracking-widest"
                style={{ color: activeProgram.color }}
              >
                0{activeIndex + 1} / 0{PROGRAM_CATALOG.length}
              </span>
            </div>
          </div>

          {/* ======================================================== */}
          {/* RIGHT: SLEEK DYNAMIC STICKY SHOWCASE CARD */}
          {/* ======================================================== */}
          <div className="w-[50%] flex justify-end">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProgram.id}
                initial={{ opacity: 0, x: 24, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -20, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="w-full max-w-xl bg-[#08080d] p-6 sm:p-7 rounded-3xl border shadow-2xl space-y-5 overflow-hidden relative"
                style={{
                  borderColor: `${activeProgram.color}40`,
                  boxShadow: `0 20px 60px -10px ${activeProgram.color}30, 0 0 40px ${activeProgram.color}18`,
                }}
              >
                {/* Radial Glow */}
                <div
                  className="absolute -top-16 -right-16 w-56 h-56 rounded-full blur-3xl pointer-events-none opacity-25"
                  style={{ backgroundColor: activeProgram.color }}
                />

                {/* Compact Showcase Banner Image */}
                <div className="w-full h-40 sm:h-44 rounded-2xl overflow-hidden bg-slate-900 border border-white/10 relative group">
                  <img
                    src={
                      PROGRAM_IMAGES[activeProgram.id] ||
                      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
                    }
                    alt={activeProgram.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  
                  {/* Micro Level Tag */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between z-10">
                    <span
                      className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest bg-black/80 border text-white backdrop-blur-md"
                      style={{ borderColor: `${activeProgram.color}50` }}
                    >
                      {activeProgram.level}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold flex items-center gap-1.5 bg-black/80 px-2.5 py-1 rounded-full border border-emerald-500/30 backdrop-blur-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {activeProgram.duration}
                    </span>
                  </div>
                </div>

                {/* Title & Icon Header */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                      {activeProgram.name}
                    </h3>
                    <div
                      className="p-2.5 rounded-2xl border shrink-0 shadow-md"
                      style={{
                        backgroundColor: `${activeProgram.color}18`,
                        borderColor: `${activeProgram.color}45`,
                      }}
                    >
                      <IconComponent className="w-5 h-5" style={{ color: activeProgram.color }} />
                    </div>
                  </div>
                  <p className="text-xs font-mono font-semibold text-[#38BDF8]">
                    {activeProgram.subtitle}
                  </p>
                </div>

                {/* Concise 1-2 Line Description */}
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
                  {activeProgram.description}
                </p>

                {/* Core Focus Highlights Checklist */}
                <div className="space-y-2 pt-3 border-t border-white/10">
                  <p className="text-[10px] font-mono font-bold text-white/40 uppercase tracking-widest mb-1.5">
                    KEY DELIVERABLES:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeProgram.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-white/90">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: activeProgram.color }} />
                        <span className="truncate">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Primary Action Button */}
                <div className="pt-2">
                  <Button
                    size="lg"
                    asChild
                    className="w-full text-white font-bold text-xs sm:text-sm hover:brightness-110 transition-all shadow-xl"
                    style={{
                      backgroundColor: activeProgram.color,
                      boxShadow: `0 0 24px ${activeProgram.color}40`,
                    }}
                  >
                    <Link to={`/courses/${activeProgram.slug}`} className="flex items-center justify-center gap-2">
                      <span>View Full Course Syllabus</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>

      {/* Mobile Stacked View */}
      <div className="lg:hidden px-4 py-10 bg-black">
        <div className="text-center mb-8 space-y-2">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#FF6B35]/40 bg-[#FF6B35]/15 text-[#FF6B35] text-[11px] font-mono font-bold uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5" />
            Our Programs
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            AI Training Powered by Real Client Work
          </h2>
          <p className="text-xs text-white/50 max-w-xs mx-auto">
            Explore our industry-aligned AI programs below.
          </p>
        </div>

        <div className="space-y-6">
          {PROGRAM_CATALOG.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.35 }}
                className="relative rounded-3xl border overflow-hidden p-5 sm:p-6 bg-[#08080d] space-y-4"
                style={{
                  borderColor: `${item.color}40`,
                  boxShadow: `0 16px 48px -10px ${item.color}25`,
                }}
              >
                {/* Banner Image */}
                <div className="w-full h-36 rounded-2xl overflow-hidden bg-slate-900 border border-white/10 relative group">
                  <img
                    src={
                      PROGRAM_IMAGES[item.id] ||
                      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
                    }
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  
                  {/* Badges Overlaid on Banner */}
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between z-10">
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-black/80 border text-white backdrop-blur-md"
                      style={{ borderColor: `${item.color}50` }}
                    >
                      {item.level}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold flex items-center gap-1 bg-black/80 px-2.5 py-0.5 rounded-full border border-emerald-500/30 backdrop-blur-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {item.duration}
                    </span>
                  </div>
                </div>

                {/* Header Title & Icon */}
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-white leading-tight">{item.name}</h3>
                    <p className="text-[11px] font-mono font-semibold text-[#38BDF8] mt-0.5">{item.subtitle}</p>
                  </div>
                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border shadow-sm"
                    style={{ backgroundColor: `${item.color}20`, borderColor: `${item.color}50` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: item.color }} />
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-white/80 leading-relaxed font-sans">{item.description}</p>

                {/* Key Deliverables */}
                <div className="space-y-1.5 pt-3 border-t border-white/10">
                  <p className="text-[10px] font-mono font-bold text-white/40 uppercase tracking-widest">
                    KEY DELIVERABLES:
                  </p>
                  <div className="space-y-1.5">
                    {item.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-white/90">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: item.color }} />
                        <span className="truncate">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <div className="pt-2">
                  <Button
                    size="lg"
                    asChild
                    className="w-full text-white font-bold text-xs hover:brightness-110 transition-all shadow-lg"
                    style={{
                      backgroundColor: item.color,
                      boxShadow: `0 0 20px ${item.color}35`,
                    }}
                  >
                    <Link to={`/courses/${item.slug}`} className="flex items-center justify-center gap-2">
                      <span>View Full Course Syllabus</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExploreAddOns;
