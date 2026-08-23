import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BorderBeam } from "@/components/ui/border-beam";
import {
  Zap, Code, Settings, BarChart3, Megaphone, Shield,
  ShoppingCart, Building2, ArrowRight, Clock, Award, Users,
  CheckCircle2, Briefcase, Plus,
} from "lucide-react";
import CareerPathsTimeline from "@/components/CareerPathsTimeline";
import SEO from "@/components/SEO";
import { getBreadcrumbSchema } from "@/lib/structuredData";
import { Breadcrumb } from "@/components/Breadcrumb";
import { AskAIButton } from "@/components/AskAIButton";

interface Course {
  id: string;
  slug: string;
  title: string;
  domain: string;
  duration: string;
  mode: "Online" | "Offline" | "Hybrid";
  level: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  description: string;
  projects: number;
  certifications: string[];
  placementSupport: boolean;
  fee: string;
  emiAvailable: boolean;
  color: string;
  featured?: boolean;
}

const courses: Course[] = [
  {
    id: "0.1",
    slug: "agentx-agentic-ai-automations",
    title: "AgentX",
    domain: "Agentic AI",
    duration: "8 Weeks",
    mode: "Hybrid",
    level: "Intermediate to Advanced",
    icon: Settings,
    description:
      "Build autonomous multi-agent systems, MCP servers, and LLM automation pipelines. Master LangGraph, CrewAI, AutoGen, Claude Code, and n8n to close the 1,445% surge in agent demand.",
    projects: 8,
    certifications: ["Agentic AI Specialist", "LangChain & LangGraph Certified", "MCP Protocol Developer"],
    placementSupport: true,
    fee: "Flexible EMI Available",
    emiAvailable: true,
    color: "255,107,53",
    featured: true,
  },
  {
    id: "0.2",
    slug: "ai-engineer-vibe-coding",
    title: "Full Stack AI Engineer",
    domain: "AI Engineering",
    duration: "24 Weeks",
    mode: "Hybrid",
    level: "Advanced",
    icon: Code,
    description:
      "Become a job-ready AI Engineer. Build production RAG systems, fine-tune LLMs, design microservices with Next.js & Python, and deploy scalable AI products on AWS/Vercel.",
    projects: 6,
    certifications: ["AWS Certified Machine Learning", "LangChain Certified Developer", "Google Cloud AI Engineer"],
    placementSupport: true,
    fee: "Flexible EMI Available",
    emiAvailable: true,
    color: "255,107,53",
  },
  {
    id: "0.3",
    slug: "ai-power-user",
    title: "AI Power User & Productivity",
    domain: "Productivity",
    duration: "6 Weeks",
    mode: "Hybrid",
    level: "Beginner to Intermediate",
    icon: Zap,
    description:
      "Master everyday AI tools, advanced prompt engineering, custom GPTs, and no-code workflow automation with ChatGPT, Claude, and Gemini — no coding required.",
    projects: 4,
    certifications: ["AI Power User Certification", "Prompt Engineering Pro"],
    placementSupport: true,
    fee: "Flexible EMI Available",
    emiAvailable: true,
    color: "255,140,66",
  },
  {
    id: "0.4",
    slug: "ai-for-pharma-healthcare",
    title: "AI for Pharma & Healthcare",
    domain: "Healthcare",
    duration: "16 Weeks",
    mode: "Hybrid",
    level: "Beginner to Intermediate",
    icon: Shield,
    description:
      "Designed for B.Pharm, M.Pharm, Pharm.D & healthcare grads. Learn AI for pharmacovigilance, clinical trial analytics, Power BI dashboards, and case triage workflows.",
    projects: 4,
    certifications: ["Certified AI in Pharma Associate", "Elements of AI", "Anthropic Academy", "Microsoft & Google Badges"],
    placementSupport: true,
    fee: "Flexible EMI Available",
    emiAvailable: true,
    color: "255,107,53",
  },
  {
    id: "0.5",
    slug: "digital-marketing-analyst",
    title: "AI Digital Marketing & GEO",
    domain: "Marketing",
    duration: "12 Weeks",
    mode: "Hybrid",
    level: "Beginner to Intermediate",
    icon: Megaphone,
    description:
      "Master Generative Engine Optimization (GEO), Answer Engine Optimization (AEO), Google Performance Max, Meta Advantage+, Midjourney v7, Sora, and n8n marketing workflows.",
    projects: 5,
    certifications: ["Google Ads Search Certified", "Google Analytics 4", "Meta Blueprint", "HubSpot Inbound", "Semrush SEO"],
    placementSupport: true,
    fee: "Flexible EMI Available",
    emiAvailable: true,
    color: "255,140,66",
  },
  {
    id: "0.6",
    slug: "applied-data-science-genai",
    title: "Full Stack AI & Data Science",
    domain: "Data Science",
    duration: "20 Weeks",
    mode: "Hybrid",
    level: "Intermediate to Advanced",
    icon: BarChart3,
    description:
      "Comprehensive data science program covering Python, Statistics, Scikit-Learn, PyTorch, Big Data (Hadoop, Spark), AWS cloud deployment, and Generative AI LLMs.",
    projects: 6,
    certifications: ["IIT Curriculum Certificate", "Google Cloud ML Engineer", "Applied GenAI Analyst"],
    placementSupport: true,
    fee: "Flexible EMI Available",
    emiAvailable: true,
    color: "255,107,53",
  },
  {
    id: "0.7",
    slug: "ai-for-ecommerce",
    title: "AI for E-commerce & Retail",
    domain: "E-commerce",
    duration: "24 Weeks",
    mode: "Hybrid",
    level: "Intermediate",
    icon: ShoppingCart,
    description:
      "Build recommendation engines, demand forecasting models, and intelligent visual search tuned for retail and D2C brands.",
    projects: 5,
    certifications: ["E-commerce AI Specialist", "Recommendation Systems Pro"],
    placementSupport: true,
    fee: "Flexible EMI Available",
    emiAvailable: true,
    color: "255,140,66",
  },
  {
    id: "0.8",
    slug: "ai-for-banking-fintech",
    title: "AI for Banking & FinTech",
    domain: "Banking",
    duration: "24 Weeks",
    mode: "Hybrid",
    level: "Advanced",
    icon: Building2,
    description:
      "Build real-time fraud detection, credit underwriting, and regulatory reporting pipelines aligned with RBI and global compliance standards.",
    projects: 5,
    certifications: ["FinTech AI Specialist", "RBI Compliance AI"],
    placementSupport: true,
    fee: "Flexible EMI Available",
    emiAvailable: true,
    color: "255,107,53",
  },
];

/* ── Detail panel (right side on desktop, expanded on mobile) ─── */
const CourseDetail = ({ course }: { course: Course }) => {
  const Icon = course.icon;
  return (
    <motion.div
      key={course.id}
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="h-full flex flex-col gap-7"
    >
      {/* Domain + icon row */}
      <div className="flex items-center gap-4">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border"
          style={{
            backgroundColor: `rgba(${course.color}, 0.12)`,
            borderColor: `rgba(${course.color}, 0.28)`,
          }}
        >
          <Icon className="w-6 h-6" style={{ color: `rgb(${course.color})` }} />
        </div>
        <div className="flex flex-wrap gap-2">
          <span
            className="font-mono text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full border"
            style={{
              color: `rgb(${course.color})`,
              backgroundColor: `rgba(${course.color}, 0.10)`,
              borderColor: `rgba(${course.color}, 0.25)`,
            }}
          >
            {course.domain}
          </span>
          <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-white/30 border border-white/10 bg-white/[0.04] px-3 py-1.5 rounded-full">
            {course.mode}
          </span>
          {course.featured && (
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full border border-[#FF6B35]/40 bg-[#FF6B35]/10 text-[#FF6B35]">
              Flagship
            </span>
          )}
        </div>
      </div>

      {/* Title */}
      <div>
        <h3 className="text-3xl sm:text-4xl font-black text-white leading-tight tracking-tight">
          {course.title}
        </h3>
        <p className="mt-3 text-white/50 text-base leading-relaxed">{course.description}</p>
      </div>

      {/* Meta row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-t border-b border-white/8">
        {[
          { icon: Clock, label: "Duration", value: course.duration },
          { icon: Briefcase, label: "Projects", value: `${course.projects} Live` },
          { icon: Award, label: "Certs", value: `${course.certifications.length} Included` },
          { icon: Users, label: "Placement", value: "100% Support" },
        ].map(({ icon: MetaIcon, label, value }) => (
          <div key={label}>
            <div className="flex items-center gap-1.5 mb-1">
              <MetaIcon className="w-3 h-3 text-[#FF6B35]" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/25">{label}</span>
            </div>
            <p className="text-white/80 text-sm font-semibold">{value}</p>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div>
        <p className="font-mono text-[10px] uppercase tracking-widest text-white/25 mb-3">
          Certifications included
        </p>
        <div className="flex flex-wrap gap-2">
          {course.certifications.map((c) => (
            <span
              key={c}
              className="text-xs text-white/55 border border-white/10 bg-white/[0.04] px-3 py-1.5 rounded-full"
            >
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* Bullets */}
      <div className="space-y-2.5">
        {[
          `${course.projects} real industrial projects`,
          "100% placement & career support",
          course.emiAvailable ? "EMI & installment options available" : "",
        ].filter(Boolean).map((item) => (
          <div key={item} className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#FF6B35] shrink-0" />
            <span className="text-white/55 text-sm">{item}</span>
          </div>
        ))}
      </div>

      {/* Fee + CTA */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/25 mb-0.5">Tuition & Financial Options</p>
          <p className="text-lg font-black" style={{ color: `rgb(${course.color})` }}>
            Flexible EMI & Scholarships Available
          </p>
        </div>
        <div className="flex flex-wrap gap-2 sm:ml-auto">
          <Button
            asChild
            className="bg-[#FF6B35] text-white hover:bg-[#FF8C42] font-semibold rounded-xl shadow-[0_0_20px_rgba(255,107,53,0.3)] hover:shadow-[0_0_35px_rgba(255,107,53,0.5)] transition-all duration-300 px-6"
          >
            <Link
              to={`/courses/${course.slug}`}
              onClick={() => {
                if (typeof window !== "undefined" && window.gtag) {
                  window.gtag("event", "course_view", {
                    course_slug: course.slug,
                    course_name: course.title,
                    event_category: "Courses",
                  });
                }
              }}
            >
              Explore Program <ArrowRight className="w-4 h-4 ml-1.5 inline" />
            </Link>
          </Button>
          <AskAIButton
            variant="outline"
            size="default"
            courseName={course.title}
            shortText={true}
            className="rounded-xl border-white/15 hover:bg-white/8 text-white/60 hover:text-white"
          />
        </div>
      </div>
    </motion.div>
  );
};

/* ── Desktop: split-panel explorer ─────────────────────────────── */
const SplitExplorer = ({ items }: { items: Course[] }) => {
  const [selected, setSelected] = useState(0);

  return (
    <div className="flex gap-0 border border-white/8 rounded-[24px] overflow-hidden min-h-[560px]">
      {/* Left — course list */}
      <div className="w-[40%] xl:w-[35%] border-r border-white/8 overflow-y-auto">
        {items.map((course, i) => {
          const Icon = course.icon;
          const active = selected === i;
          return (
            <button
              key={course.id}
              onClick={() => setSelected(i)}
              className={`w-full text-left flex items-start gap-4 px-6 py-5 border-b border-white/[0.05] transition-all duration-200 group relative ${
                active
                  ? "bg-white/[0.05]"
                  : "hover:bg-white/[0.03]"
              }`}
            >
              {/* Active indicator bar */}
              {active && (
                <div className="absolute left-0 top-4 bottom-4 w-[3px] bg-[#FF6B35] rounded-full" />
              )}

              {/* Number */}
              <span className={`font-mono text-[10px] mt-1.5 shrink-0 w-5 ${active ? "text-[#FF6B35]/60" : "text-white/20"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Icon */}
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 ${active ? "scale-110" : "group-hover:scale-105"}`}
                style={{
                  backgroundColor: `rgba(${course.color}, ${active ? "0.15" : "0.08"})`,
                  border: `1px solid rgba(${course.color}, ${active ? "0.35" : "0.18"})`,
                }}
              >
                <Icon className="w-4 h-4" style={{ color: `rgb(${course.color})` }} />
              </div>

              {/* Name + meta */}
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-bold leading-snug mb-1 transition-colors duration-200 truncate ${active ? "text-white" : "text-white/55 group-hover:text-white/80"}`}>
                  {course.title}
                </p>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-white/25">{course.duration}</span>
                  <span className="text-white/15">·</span>
                  <span className="font-mono text-[10px]" style={{ color: `rgba(${course.color}, 0.6)` }}>
                    {course.fee}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Right — detail panel */}
      <div className="flex-1 p-8 xl:p-10 overflow-y-auto">
        <AnimatePresence mode="wait">
          <CourseDetail key={items[selected].id} course={items[selected]} />
        </AnimatePresence>
      </div>
    </div>
  );
};

/* ── Mobile: accordion list ─────────────────────────────────────── */
const MobileAccordion = ({ items }: { items: Course[] }) => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="border-t border-white/8">
      {items.map((course, i) => {
        const Icon = course.icon;
        const isOpen = openIndex === i;
        return (
          <div
            key={course.id}
            className={`border-b transition-colors duration-300 ${isOpen ? "border-[#FF6B35]/20" : "border-white/8"}`}
          >
            <button
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
              className="w-full flex items-center gap-4 py-5 text-left group"
            >
              <span className="font-mono text-[10px] text-white/20 w-6 shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: `rgba(${course.color}, 0.12)`,
                  border: `1px solid rgba(${course.color}, 0.25)`,
                }}
              >
                <Icon className="w-4 h-4" style={{ color: `rgb(${course.color})` }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-bold truncate transition-colors ${isOpen ? "text-white" : "text-white/60 group-hover:text-white/80"}`}>
                  {course.title}
                </p>
                <p className="font-mono text-[10px] text-white/25 mt-0.5">{course.duration} · {course.fee}</p>
              </div>
              <div
                className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                  isOpen ? "border-[#FF6B35]/40 bg-[#FF6B35]/10 rotate-45" : "border-white/15 bg-white/[0.03]"
                }`}
              >
                <Plus className={`w-3.5 h-3.5 ${isOpen ? "text-[#FF6B35]" : "text-white/40"}`} />
              </div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="detail"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-8 pl-4 sm:pl-10 pr-2">
                    <CourseDetail course={course} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};

/* ── Main page ──────────────────────────────────────────────────── */
const Courses = () => {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Courses", url: "/courses" },
  ]);

  // Non-featured courses
  const programList = courses.filter((c) => !c.featured);

  return (
    <>
      <SEO
        title="AI Courses | Hands-on Training | NeoMinds TechHub"
        description="Explore domain-specific AI programs with real client projects and industry certifications. Agentic AI, Full Stack AI Engineering, Data Science, Healthcare AI and more."
        keywords="hands-on AI courses, real client projects, AI training Hyderabad, AI engineer course, AI Power User, Agentic AI course, Data Science training, real world AI projects, neomindstechhub courses"
        url="/courses"
        structuredData={breadcrumbSchema}
      />

      <div className="min-h-screen bg-transparent pt-24 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16">
          <Breadcrumb items={[{ label: "Courses", href: "/courses" }]} />

          {/* ── Header ── */}
          <div className="space-y-4 mb-14 sm:mb-20">
            <p className="font-mono text-xs sm:text-sm tracking-[0.3em] uppercase text-[#FF6B35]/80">
              Programs
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-[1.05] tracking-tight text-white">
              Domain-Specific
              <br />
              <span className="text-white/25">AI Programs</span>
            </h1>
            <p className="text-base sm:text-lg text-white/55 max-w-xl leading-relaxed">
              Specialized AI training tailored to real industry needs — not generic courses.
              Domain-focused programs that prepare you for roles companies actually hire for.
            </p>
          </div>

          {/* ── AgentX flagship — full-width feature section ── */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-20 sm:mb-24 overflow-hidden rounded-[28px] border border-[#FF6B35]/25"
          >
            <BorderBeam colorFrom="#FF6B35" colorTo="#FF8C42" duration={5} size={120} glowIntensity={2} />

            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B35]/8 via-black to-black" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FF6B35]/6 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 lg:gap-20 p-8 sm:p-10 md:p-14">
              {/* Left content */}
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#FF6B35] bg-[#FF6B35]/10 border border-[#FF6B35]/25 px-3 py-1.5 rounded-full">
                    2026 Flagship
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/35 border border-white/10 px-3 py-1.5 rounded-full">
                    Most Popular
                  </span>
                </div>

                <div>
                  <p className="font-mono text-xs text-white/30 tracking-widest mb-2">Program 0.1</p>
                  <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none text-white">
                    AgentX
                  </h2>
                  <p className="text-[#FF6B35]/70 font-mono text-sm mt-3 tracking-wider">
                    Agentic AI & Automation Specialist · 8 Weeks · Hybrid
                  </p>
                </div>

                <p className="text-white/55 text-base sm:text-lg leading-relaxed max-w-2xl">
                  Build autonomous multi-agent systems, MCP servers, and LLM automation pipelines. Master LangGraph, CrewAI, AutoGen, Claude Code, and n8n to close the 1,445% surge in agent demand.
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                  {["LangGraph", "CrewAI", "AutoGen", "Claude Code", "n8n", "MCP Servers"].map((t) => (
                    <span key={t} className="text-xs font-mono text-white/40 border border-white/10 bg-white/[0.04] px-3 py-1.5 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Button
                    asChild
                    className="bg-[#FF6B35] text-white hover:bg-[#FF8C42] font-semibold px-8 rounded-xl shadow-[0_0_30px_rgba(255,107,53,0.4)] hover:shadow-[0_0_50px_rgba(255,107,53,0.6)] transition-all duration-300"
                  >
                    <Link to="/courses/agentx-agentic-ai-automations">
                      Explore AgentX <ArrowRight className="w-4 h-4 ml-2 inline" />
                    </Link>
                  </Button>
                  <AskAIButton
                    variant="outline"
                    size="default"
                    courseName="AgentX"
                    shortText={true}
                    className="rounded-xl border-white/20 hover:bg-white/8 text-white/60 hover:text-white"
                  />
                </div>
              </div>

              {/* Right — vertical stat strip */}
              <div className="flex flex-row lg:flex-col gap-6 lg:gap-5 lg:justify-center lg:border-l lg:border-white/8 lg:pl-10 lg:pr-4">
                {[
                  { icon: Clock, label: "Duration", value: "8 Weeks" },
                  { icon: Briefcase, label: "Live Projects", value: "8 Projects" },
                  { icon: Award, label: "Certifications", value: "3 Certs" },
                  { icon: Users, label: "Placement", value: "100% Support" },
                ].map(({ icon: SI, label, value }) => (
                  <div key={label} className="flex flex-col items-center lg:items-start gap-1">
                    <div className="flex items-center gap-1.5">
                      <SI className="w-3 h-3 text-[#FF6B35]" />
                      <span className="font-mono text-[10px] uppercase tracking-widest text-white/25">{label}</span>
                    </div>
                    <p className="text-white font-bold text-sm">{value}</p>
                  </div>
                ))}
                <div className="flex flex-col items-center lg:items-start gap-1 lg:border-t lg:border-white/8 lg:pt-5">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-white/25">Tuition & Financial Options</span>
                  <p className="text-[#FF6B35] font-black text-lg">No-Cost EMI Plans</p>
                  <p className="text-white/40 text-[10px] font-mono">Scholarships Available</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── All programs heading ── */}
          <div className="mb-10 sm:mb-14">
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#FF6B35]/80 mb-3">
              All Programs
            </p>
            <h2 className="text-3xl sm:text-4xl font-black leading-tight tracking-tight text-white">
              Explore every
              <span className="text-white/25"> specialization</span>
            </h2>
          </div>

          {/* ── Desktop split explorer (md+) ── */}
          <div className="hidden md:block mb-20 sm:mb-24">
            <SplitExplorer items={programList} />
          </div>

          {/* ── Mobile accordion (< md) ── */}
          <div className="md:hidden mb-20 sm:mb-24">
            <MobileAccordion items={programList} />
          </div>

          {/* ── Learning Roadmap ── */}
          <div id="learning-roadmap" className="mt-16 sm:mt-20 mb-16 sm:mb-20">
            <div className="mb-10 sm:mb-14 space-y-3">
              <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#FF6B35]/80">
                Your Journey
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white">
                From Application
                <br />
                <span className="text-white/25">to Placement</span>
              </h2>
              <p className="text-white/50 text-base sm:text-lg max-w-lg leading-relaxed">
                A proven 5-step path from day one to your first AI role.
              </p>
            </div>
            <CareerPathsTimeline />
          </div>

          {/* ── CTA ── */}
          <div className="mt-20 sm:mt-24 relative overflow-hidden rounded-[28px] border border-white/8 bg-gradient-to-br from-white/[0.05] to-transparent p-10 sm:p-14 text-center">
            <BorderBeam colorFrom="#FF6B35" colorTo="#FF8C42" duration={8} size={100} opacity={0.5} />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,107,53,0.08),_transparent_65%)] pointer-events-none" />
            <div className="relative z-10 space-y-5 max-w-2xl mx-auto">
              <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#FF6B35]/70">
                Not sure which program fits?
              </p>
              <h2 className="text-3xl sm:text-4xl font-black leading-tight text-white">
                Let's find your
                <br />
                <span className="text-white/25">perfect AI path</span>
              </h2>
              <p className="text-white/50 text-base leading-relaxed">
                Book a free 30-minute demo session with our mentors.
                We'll map your background to the right program.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <Button
                  asChild
                  className="bg-[#FF6B35] text-white hover:bg-[#FF8C42] font-semibold px-8 rounded-xl shadow-[0_0_30px_rgba(255,107,53,0.4)] hover:shadow-[0_0_45px_rgba(255,107,53,0.6)] transition-all duration-300"
                >
                  <a href="https://wa.me/918886622565" target="_blank" rel="noopener noreferrer">
                    Book a Free Demo <ArrowRight className="w-4 h-4 ml-2 inline" />
                  </a>
                </Button>
                <Button
                  variant="outline"
                  asChild
                  className="border-white/15 text-white/70 hover:bg-white/8 hover:text-white rounded-xl"
                >
                  <Link to="/contact">Talk to a Mentor</Link>
                </Button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Courses;
