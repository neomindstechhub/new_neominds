import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Code2, GitPullRequest, Briefcase, Award, CheckCircle2, Droplets } from "lucide-react";

export interface TimelineEvent {
  id?: string;
  year: string;
  title: string;
  subtitle?: string;
  description: string;
  icon?: React.ReactNode;
  color?: string;
  highlights?: string[];
}

export interface ScrollTimelineProps {
  events?: TimelineEvent[];
  title?: string;
  subtitle?: string;
  animationOrder?: "sequential" | "staggered" | "simultaneous";
  cardAlignment?: "alternating" | "left" | "right";
  lineColor?: string;
  activeColor?: string;
  progressIndicator?: boolean;
  cardVariant?: "default" | "elevated" | "outlined" | "filled";
  cardEffect?: "none" | "glow" | "shadow" | "bounce";
  parallaxIntensity?: number;
  progressLineWidth?: number;
  progressLineCap?: "round" | "square";
  dateFormat?: "text" | "badge";
  className?: string;
  revealAnimation?: "fade" | "slide" | "scale" | "flip" | "none";
  connectorStyle?: "dots" | "line" | "dashed";
  perspective?: boolean;
  darkMode?: boolean;
  smoothScroll?: boolean;
}

const DEFAULT_NEOMINDS_EVENTS: TimelineEvent[] = [
  {
    id: "step-1",
    year: "Step 01",
    title: "Foundational AI & Engineer Onboarding",
    subtitle: "Weeks 1 - 4: Core Architecture & Tooling",
    description:
      "Master modern AI engineering concepts from ground zero. Build production intuition with Python, LLM APIs, LangChain, Vector Databases (Pinecone, Qdrant), and RAG pipelines.",
    icon: <Code2 className="h-4 w-4 mr-2 text-[#38BDF8]" />,
    highlights: ["LLM Prompting & Function Calling", "RAG & Vector Embeddings", "LangChain & LlamaIndex", "Git Workflows & Clean Architecture"],
  },
  {
    id: "step-2",
    year: "Step 02",
    title: "Live Client Codebase Ingestion",
    subtitle: "Weeks 5 - 12: Production-Grade Projects",
    description:
      "Pair with active AI engineers and get onboarded into real production client repositories. Work on live enterprise systems with actual deadlines, CI/CD, and code reviews.",
    icon: <GitPullRequest className="h-4 w-4 mr-2 text-[#38BDF8]" />,
    highlights: ["Multi-Agent Frameworks (LangGraph, CrewAI)", "Model Context Protocol (MCP)", "Docker & Cloud MLOps (AWS/GCP)", "Live PR Code Reviews"],
  },
  {
    id: "step-3",
    year: "Step 03",
    title: "Client Dealing & Sprint Execution",
    subtitle: "Weeks 13 - 18: Corporate Client Exposure",
    description:
      "Experience true client-facing responsibilities. Participate in real client sprint demos, present system architecture, handle client feedback, and deliver production features.",
    icon: <Briefcase className="h-4 w-4 mr-2 text-[#38BDF8]" />,
    highlights: ["Sprint Reviews & Client Demos", "Agile & Product Management", "System Design & Optimization", "Client Dealing & Tech Communication"],
  },
  {
    id: "step-4",
    year: "Step 04",
    title: "Placement Acceleration & Hiring",
    subtitle: "Weeks 19 - 24: Job Placement Pipeline",
    description:
      "Transform into a hire-ready AI engineer. Get ATS resume optimization, industry professional mock interviews, direct company referrals, and salary negotiation support until hired.",
    icon: <Award className="h-4 w-4 mr-2 text-[#38BDF8]" />,
    highlights: ["ATS-Optimized AI Resume", "Mock Technical & System Design Interviews", "Direct Referral Network", "Full Support Until Hired"],
  },
];

export const HowItWorks3D: React.FC<ScrollTimelineProps> = ({
  events = DEFAULT_NEOMINDS_EVENTS,
  subtitle = "A 4-step battle-tested roadmap designed around live client work, real production codebases, and direct engineering mentorship.",
  animationOrder = "sequential",
  cardAlignment = "alternating",
  cardVariant = "outlined",
  cardEffect = "glow",
  parallaxIntensity = 0.1,
  dateFormat = "badge",
  revealAnimation = "slide",
  className = "",
  perspective = true,
  darkMode = true,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const timelineRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Optimized Scroll Trigger
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start 65%", "end 75%"],
  });

  // Smooth Water Flow Spring Physics
  const fluidSpringProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    restDelta: 0.001,
  });

  const liquidFillHeight = useTransform(fluidSpringProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      // Activate step nodes ONLY as the water liquid height reaches their vertical threshold!
      // Thresholds: Step 1 (0.15), Step 2 (0.40), Step 3 (0.65), Step 4 (0.88)
      if (v < 0.15) {
        setActiveIndex(-1);
      } else if (v >= 0.15 && v < 0.40) {
        setActiveIndex(0);
      } else if (v >= 0.40 && v < 0.65) {
        setActiveIndex(1);
      } else if (v >= 0.65 && v < 0.88) {
        setActiveIndex(2);
      } else if (v >= 0.88) {
        setActiveIndex(3);
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const getCardVariants = (index: number) => {
    const baseDelay =
      animationOrder === "simultaneous"
        ? 0
        : animationOrder === "staggered"
        ? index * 0.15
        : index * 0.25;

    const initialStates = {
      fade: { opacity: 0, y: 20 },
      slide: {
        x:
          cardAlignment === "left"
            ? -60
            : cardAlignment === "right"
            ? 60
            : index % 2 === 0
            ? -60
            : 60,
        opacity: 0,
      },
      scale: { scale: 0.85, opacity: 0 },
      flip: { rotateY: 90, opacity: 0 },
      none: { opacity: 1 },
    };

    return {
      initial: initialStates[revealAnimation],
      whileInView: {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        rotateY: 0,
        transition: {
          duration: 0.6,
          delay: baseDelay,
          ease: [0.25, 0.1, 0.25, 1.0] as [number, number, number, number],
        },
      },
      viewport: { once: false, margin: "-80px" },
    };
  };

  const getCardClasses = (index: number) => {
    const baseClasses = "relative z-30 rounded-2xl transition-all duration-300";
    const variantClasses = {
      default: "bg-black border border-white/20 shadow-xl backdrop-blur-3xl",
      elevated: "bg-black border border-white/25 shadow-2xl backdrop-blur-3xl",
      outlined: "bg-black border-2 border-white/20 hover:border-[#38BDF8]/70 shadow-[0_20px_50px_rgba(0,0,0,0.95)]",
      filled: "bg-black border border-[#38BDF8]/40 shadow-xl backdrop-blur-3xl",
    };
    const effectClasses = {
      none: "",
      glow: "hover:shadow-[0_0_30px_rgba(56,189,248,0.25)]",
      shadow: "hover:shadow-2xl hover:-translate-y-1",
      bounce: "hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]",
    };
    
    // Mobile responsive offsets
    const alignmentClassesDesktop =
      cardAlignment === "alternating"
        ? index % 2 === 0
          ? "lg:mr-[calc(50%+32px)]"
          : "lg:ml-[calc(50%+32px)]"
        : cardAlignment === "left"
        ? "lg:mr-auto lg:ml-0"
        : "lg:ml-auto lg:mr-0";

    const perspectiveClass = perspective
      ? "transform transition-transform hover:rotate-y-1 hover:rotate-x-1"
      : "";

    return cn(
      baseClasses,
      variantClasses[cardVariant],
      effectClasses[cardEffect],
      alignmentClassesDesktop,
      perspectiveClass,
      "w-full lg:w-[calc(50%-44px)] pl-12 sm:pl-14 lg:pl-0"
    );
  };

  return (
    <div
      ref={scrollRef}
      className={cn(
        "relative min-h-screen w-full overflow-hidden bg-transparent py-16 sm:py-24",
        darkMode ? "text-white" : "",
        className
      )}
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#38BDF8]/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Section Title Header */}
      <div className="text-center space-y-4 mb-14 sm:mb-20 px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8] text-xs sm:text-sm font-semibold tracking-wide uppercase shadow-sm"
        >
          <Droplets className="w-4 h-4 text-[#38BDF8] animate-pulse" />
          <span>HYDRAULIC KNOWLEDGE STREAM</span>
        </motion.div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-display text-white tracking-tight">
          How You Become an <span className="text-gradient-aurora">AI Engineer</span>
        </h2>
        <p className="text-base sm:text-lg text-white/60 max-w-2xl mx-auto">
          {subtitle}
        </p>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 pb-24">
        <div className="relative mx-auto">
          
          {/* ======================================================== */}
          {/* 3D TRANSPARENT GLASS PIPE WITH SKY BLUE WATER FILL */}
          {/* ======================================================== */}
          <div className="absolute top-0 bottom-0 left-6 sm:left-1/2 -translate-x-1/2 w-3.5 z-10 flex flex-col items-center">
            
            {/* Top Metallic Glass Nozzle Cap */}
            <div className="w-5 h-2 rounded-t-sm bg-gradient-to-r from-slate-700 via-slate-400 to-slate-800 border border-white/30 shadow-sm shrink-0 z-20" />

            {/* Main Sleek Transparent Outer Glass Pipe Cylinder */}
            <div className="relative w-full flex-1 rounded-full bg-slate-950/70 border border-white/20 backdrop-blur-xl shadow-[inset_0_0_8px_rgba(255,255,255,0.15),_0_0_15px_rgba(0,0,0,0.6)] overflow-hidden">
              
              {/* Glass Tube Glare Line Reflection */}
              <div className="absolute top-0 bottom-0 right-[2px] w-[1px] bg-gradient-to-b from-white/40 via-white/10 to-white/40 z-30 pointer-events-none" />
              <div className="absolute top-0 bottom-0 left-[2px] w-[1px] bg-white/15 z-30 pointer-events-none" />

              {/* Scroll-Triggered Sky Blue Water Liquid Column Inside Pipe */}
              <motion.div
                className="absolute top-0 left-0 right-0 origin-top rounded-full z-10"
                style={{
                  height: liquidFillHeight,
                  background: `linear-gradient(to bottom, #7DD3FC 0%, #38BDF8 40%, #0284C7 80%, #38BDF8 100%)`,
                  boxShadow: `
                    0 0 14px rgba(56, 189, 248, 0.85),
                    0 0 25px rgba(2, 132, 199, 0.65),
                    inset 0 0 6px rgba(255, 255, 255, 0.8)
                  `,
                }}
              >
                {/* Micro Bubbles Floating Upward Inside Filled Water Stream */}
                <div className="absolute inset-0 overflow-hidden opacity-80 pointer-events-none">
                  <motion.div
                    className="w-1 h-1 rounded-full bg-white/90 absolute left-1"
                    animate={{ y: ["100%", "0%"], opacity: [0, 1, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.div
                    className="w-1.5 h-1.5 rounded-full bg-white/70 absolute right-0.5"
                    animate={{ y: ["100%", "0%"], opacity: [0, 1, 0] }}
                    transition={{ duration: 3.1, repeat: Infinity, ease: "linear", delay: 0.7 }}
                  />
                </div>
              </motion.div>

              {/* Leading Sky Blue Water Meniscus Bulb */}
              <motion.div
                className="absolute left-1/2 -translate-x-1/2 z-20 pointer-events-none"
                style={{
                  top: liquidFillHeight,
                  translateY: "-50%",
                }}
              >
                <motion.div
                  className="w-4 h-4 rounded-full bg-white border border-[#38BDF8]"
                  style={{
                    boxShadow: `
                      0 0 16px 5px rgba(56, 189, 248, 0.95),
                      0 0 28px 10px rgba(2, 132, 199, 0.7)
                    `,
                  }}
                  animate={{
                    scale: [1, 1.25, 1],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </motion.div>
            </div>

            {/* Bottom Metallic Glass Nozzle Cap */}
            <div className="w-5 h-2 rounded-b-sm bg-gradient-to-r from-slate-700 via-slate-400 to-slate-800 border border-white/30 shadow-md shrink-0 z-20" />
          </div>

          {/* ======================================================== */}
          {/* TIMELINE STEPS CONTENT CARDS & SKY BLUE LIQUID-FILLED NODES */}
          {/* ======================================================== */}
          <div className="relative z-20">
            {events.map((event, index) => {
              const yOffset = useTransform(
                fluidSpringProgress,
                [0, 1],
                [parallaxIntensity * 80, -parallaxIntensity * 80]
              );
              const isNodeFilled = index <= activeIndex;

              return (
                <div
                  key={event.id || index}
                  ref={(el) => {
                    timelineRefs.current[index] = el;
                  }}
                  className={cn(
                    "relative flex items-center mb-14 sm:mb-20 py-2 sm:py-4",
                    "flex-col lg:flex-row",
                    cardAlignment === "alternating"
                      ? index % 2 === 0
                        ? "lg:justify-start"
                        : "lg:flex-row-reverse lg:justify-start"
                      : cardAlignment === "left"
                      ? "lg:justify-start"
                      : "lg:flex-row-reverse lg:justify-start"
                  )}
                >
                  {/* Sky Blue Water Liquid Reservoir Checkpoint Node */}
                  <div
                    className={cn(
                      "absolute top-8 lg:top-1/2 transform -translate-y-1/2 z-40",
                      "left-6 lg:left-1/2 -translate-x-1/2"
                    )}
                  >
                    <div
                      className={cn(
                        "relative w-9 h-9 rounded-full border-2 overflow-hidden flex items-center justify-center transition-all duration-500 shadow-lg backdrop-blur-md",
                        isNodeFilled
                          ? "border-sky-300 shadow-[0_0_24px_rgba(56,189,248,0.95)] scale-110"
                          : "border-white/20 bg-black text-white/30"
                      )}
                    >
                      {/* Rising Sky Blue Liquid Fill Level Animation Inside Ball */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-tr from-sky-600 via-sky-400 to-sky-300 origin-bottom"
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: isNodeFilled ? 1 : 0 }}
                        transition={{ duration: 0.65, ease: [0.34, 1.56, 0.64, 1] }}
                      />

                      {/* Liquid Surface Ripple Glow */}
                      {isNodeFilled && (
                        <motion.div
                          className="absolute top-0 left-0 right-0 h-[2px] bg-white/90 shadow-[0_0_8px_#fff]"
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                        />
                      )}

                      {/* Icon */}
                      <Droplets className={cn(
                        "relative z-10 w-4 h-4 transition-all duration-500",
                        isNodeFilled ? "text-white fill-white scale-110 drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]" : "text-white/30"
                      )} />
                    </div>
                  </div>

                  {/* Timeline Event Card */}
                  <motion.div
                    className={cn(
                      getCardClasses(index),
                      "mt-0 lg:mt-0"
                    )}
                    variants={getCardVariants(index)}
                    initial="initial"
                    whileInView="whileInView"
                    viewport={{ once: false, margin: "-80px" }}
                    style={parallaxIntensity > 0 ? { y: yOffset } : undefined}
                  >
                    <div className="relative p-[1.5px] rounded-2xl bg-gradient-to-r from-[#FF6B35]/50 via-[#38BDF8]/70 to-[#F7971E]/50 hover:from-[#FF6B35] hover:via-[#38BDF8] hover:to-[#F7971E] transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.95)] hover:shadow-[0_0_35px_rgba(56,189,248,0.3)]">
                      <Card className="bg-black border-none rounded-[15px] overflow-hidden h-full">
                      <CardContent className="p-5 sm:p-8 space-y-3.5">
                        {dateFormat === "badge" ? (
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              {event.icon || (
                                <Calendar className="h-4 w-4 mr-2 text-[#38BDF8]" />
                              )}
                              <span
                                className={cn(
                                  "text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#38BDF8]/10 border border-[#38BDF8]/30 text-[#38BDF8]"
                                )}
                              >
                                {event.year}
                              </span>
                            </div>
                            <span className="text-xs font-mono text-white/40">Verified Milestone</span>
                          </div>
                        ) : (
                          <p className="text-sm font-mono font-bold text-[#38BDF8]">
                            {event.year}
                          </p>
                        )}

                        <div>
                          <h3 className="text-lg sm:text-2xl font-extrabold text-white mb-1">
                            {event.title}
                          </h3>
                          {event.subtitle && (
                            <p className="text-xs sm:text-sm font-mono text-[#38BDF8]/90 font-medium">
                              {event.subtitle}
                            </p>
                          )}
                        </div>

                        <p className="text-xs sm:text-base text-white/70 leading-relaxed">
                          {event.description}
                        </p>

                        {event.highlights && event.highlights.length > 0 && (
                          <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 border-t border-white/10">
                            {event.highlights.map((h, i) => (
                              <div key={i} className="flex items-center gap-1.5 text-xs text-white/80 font-medium">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                                <span>{h}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks3D;
