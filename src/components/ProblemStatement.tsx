import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const problems = [
  {
    number: "01",
    title: "Outdated content with zero industry relevance",
    detail: "Courses stuck in 2021 while the job market moved on",
  },
  {
    number: "02",
    title: "Fake portfolio projects that impress no one",
    detail: "Hiring managers see through Titanic datasets and iris classifiers",
  },
  {
    number: "03",
    title: "Trainers who haven't shipped AI to production",
    detail: "Theory without deployment experience leaves critical gaps",
  },
  {
    number: "04",
    title: "Abandoned the moment you graduate",
    detail: "No referrals, no network, no support when it matters most",
  },
];

const ProblemItem = ({ problem, index }: { problem: typeof problems[0]; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="group relative flex items-start gap-6 sm:gap-10 py-7 sm:py-9 border-b border-white/8 last:border-b-0 cursor-default"
    >
      {/* Number */}
      <span className="flex-shrink-0 font-mono text-xs sm:text-sm font-semibold text-[#FF6B35]/70 pt-1 w-8 select-none">
        {problem.number}
      </span>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="relative overflow-hidden">
          <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white/75 group-hover:text-white/40 transition-colors duration-500 leading-tight break-words">
            {problem.title}
          </h3>
          {/* Animated strikethrough line */}
          <motion.div
            className="absolute left-0 top-[52%] h-[2px] bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35]/0 rounded-full"
            initial={{ width: "0%" }}
            animate={isInView ? { width: "100%" } : { width: "0%" }}
            transition={{ duration: 0.7, delay: index * 0.1 + 0.3, ease: "easeInOut" }}
          />
        </div>
        <p className="mt-2 text-sm sm:text-base text-white/35 group-hover:text-white/20 transition-colors duration-500">
          {problem.detail}
        </p>
      </div>

      {/* Right indicator */}
      <div className="flex-shrink-0 hidden sm:flex items-center justify-center w-10 h-10 rounded-full border border-white/8 group-hover:border-[#FF6B35]/30 transition-colors duration-300 mt-1">
        <svg
          className="w-4 h-4 text-white/20 group-hover:text-[#FF6B35]/50 transition-colors duration-300"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M18 6L6 18M6 6l12 12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </motion.div>
  );
};

const ProblemStatement = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-5% 0px" });

  return (
    <section className="w-full bg-transparent py-20 sm:py-28 md:py-36 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute -top-40 left-1/4 w-96 h-96 bg-[#FF6B35]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#FF6B35]/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-16 sm:mb-20"
        >
          <p className="font-mono text-xs sm:text-sm tracking-[0.3em] uppercase text-[#FF6B35]/80 mb-5">
            The Real Problem
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight">
            Why most
            <br />
            <span className="text-white/25">AI courses fail you</span>
          </h2>
          <p className="mt-6 text-base sm:text-lg text-white/50 max-w-xl leading-relaxed">
            The gap between learning AI and deploying AI is enormous. Generic bootcamps don't close it.
          </p>
        </motion.div>

        {/* Problem list */}
        <div className="border-t border-white/8">
          {problems.map((problem, index) => (
            <ProblemItem key={index} problem={problem} index={index} />
          ))}
        </div>


      </div>
    </section>
  );
};

export default ProblemStatement;
