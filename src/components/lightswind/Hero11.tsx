import React from "react";
import { motion } from "framer-motion";
import { AnimatedTypography } from "@/components/AnimatedTypography";
import TextType from "@/components/TextType";
import { ArrowRight, Users, Sparkles, ShieldCheck, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const techPills = [
  { name: "LangGraph", color: "border-[#FF6B35]/40 text-[#FF6B35] bg-[#FF6B35]/10" },
  { name: "CrewAI", color: "border-purple-400/40 text-purple-400 bg-purple-500/10" },
  { name: "MCP Protocol", color: "border-sky-400/40 text-sky-400 bg-sky-500/10" },
  { name: "RAG Systems", color: "border-emerald-400/40 text-emerald-400 bg-emerald-500/10" },
  { name: "Claude 3.5", color: "border-amber-400/40 text-amber-400 bg-amber-500/10" },
  { name: "n8n Agents", color: "border-pink-400/40 text-pink-400 bg-pink-500/10" },
  { name: "LLM Orchestration", color: "border-indigo-400/40 text-indigo-400 bg-indigo-500/10" },
  { name: "AutoGen", color: "border-cyan-400/40 text-cyan-400 bg-cyan-500/10" },
];

export const Hero11: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-6 pb-20 bg-transparent">
      {/* Lightswind Hero 11 Animated 3D Mesh Radial Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] bg-gradient-to-tr from-[#FF6B35]/20 via-purple-600/15 to-[#4285F4]/15 rounded-full blur-[160px] animate-pulse" />
        <div className="absolute -top-10 -right-10 w-96 h-96 bg-[#FF6B35]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#4285F4]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] opacity-[0.07] [background-size:32px_32px]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 md:px-8 w-full text-center space-y-8 sm:space-y-10">

        {/* Eyebrow Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#FF6B35]/40 bg-[#FF6B35]/10 text-[#FF6B35] text-xs sm:text-sm font-semibold tracking-wide shadow-[0_0_20px_rgba(255,107,53,0.2)]"
        >
          <span className="w-2 h-2 rounded-full bg-[#FF6B35] animate-ping" />
          <Sparkles className="w-3.5 h-3.5" />
          <span>India's First Bootcamp Powered by Live Client Work</span>
        </motion.div>

        {/* Headlines */}
        <div className="space-y-4 w-full px-2">
          <h1 className="sr-only">India's Premier AI TechHub — NeoMinds TechHub is an AI Product Studio, Service Agency & Institute.</h1>
          <AnimatedTypography
            text="India's Premier AI TechHub"
            delay={0}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-black font-display text-gradient-silver tracking-tight break-words"
            aria-hidden="true"
          />

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 min-h-[1.2em] px-2">
            <TextType
              text={[
                "We Build AI Products for Businesses.",
                "We Train Engineers on Real Client Projects.",
                "AI Solutions Delivered. AI Engineers Produced.",
                "Work on Real Projects. Real Deadlines. Real Impact.",
                "From Zero to Industry-Ready AI Engineer.",
                "We Ship AI Products. Then We Teach You How.",
                "Master AI Skills That Companies Actually Pay For."
              ]}
              typingSpeed={70}
              pauseDuration={1600}
              deletingSpeed={45}
              showCursor={true}
              cursorCharacter="|"
              initialDelay={600}
              loop={true}
              gradient={true}
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold break-words"
            />
          </div>
        </div>



        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
        >
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScEhR0UH4QBYOWjG8ADyqwzv10Hq1ud6f92DGhT_3Wws-uHUA/viewform?usp=dialog"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#FF6B35] hover:bg-[#FF8C42] text-white rounded-2xl font-bold text-base transition-all duration-300 shadow-[0_0_40px_rgba(255,107,53,0.4)] hover:shadow-[0_0_60px_rgba(255,107,53,0.7)] hover:scale-[1.02]"
          >
            <Users className="w-5 h-5" />
            <span>Book a Free Demo</span>
            <Zap className="w-4 h-4 text-amber-300" />
          </a>

          <Link
            to="/courses"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 hover:border-[#FF6B35]/50 bg-slate-900/60 hover:bg-slate-900/90 text-white/90 hover:text-white rounded-2xl font-semibold text-base transition-all duration-300 backdrop-blur-xl"
          >
            <span>Explore Programs</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>

        {/* Floating 3D Tech Pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pt-6 max-w-4xl mx-auto px-4"
        >
          {techPills.map((pill, i) => (
            <motion.span
              key={pill.name}
              whileHover={{ scale: 1.08, y: -2 }}
              className={`px-3.5 py-1.5 rounded-xl border text-xs font-mono font-semibold tracking-wide backdrop-blur-md shadow-lg transition-all ${pill.color}`}
            >
              {pill.name}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero11;
