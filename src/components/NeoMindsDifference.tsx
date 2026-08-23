import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const comparisonData = [
  {
    aspect: "Who We Are",
    traditional: "Just a training institute. No real products shipped to real clients",
    neominds: "An AI studio AND a bootcamp. We build AI products for businesses — then train engineers on those same projects",
  },
  {
    aspect: "Curriculum",
    traditional: "Outdated content from 2020. Zero connection to real jobs",
    neominds: "What companies actually hire for. Updated monthly from real job posts, HR intel, and live client needs",
  },
  {
    aspect: "Projects",
    traditional: "Fake projects that look good on paper but mean nothing",
    neominds: "Real client deliverables. Real deadlines. Real impact. Build a portfolio that actually gets you interviews",
  },
  {
    aspect: "Instructors",
    traditional: "Teachers who left the industry years ago. Theory without practice",
    neominds: "Active AI engineers currently shipping production systems for paying clients. Learn from people who actually deliver",
  },
  {
    aspect: "Placement Support",
    traditional: "Good luck. You're on your own after graduation",
    neominds: "Resume optimization, interview prep, client exposure, company connections, and ongoing career support",
  },
  {
    aspect: "Career Development",
    traditional: "Just training. That's it. Hope you figure out the rest",
    neominds: "Complete career transformation. Portfolio building, LinkedIn optimization, mock interviews, networking events, and lifetime access",
  },
];

const NeoMindsDifference = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const desktopTableRef = useRef<HTMLDivElement>(null);
  const mobileTableRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      const desktopTable = desktopTableRef.current;
      const mobileTable = mobileTableRef.current;
      const table = desktopTable || mobileTable;

      if (!table) return;

      gsap.fromTo(
        table,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: table,
            start: "top 80%",
            end: "top 50%",
            toggleActions: "play none none reverse",
          },
        }
      );

      const rows = table.querySelectorAll(".comparison-row");
      rows.forEach((row, index) => {
        gsap.fromTo(
          row,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: row,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
            delay: index * 0.1,
          }
        );
      });

      return () => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="w-full bg-transparent py-16 sm:py-20 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">

        {/* Section Header */}
        <div className="text-center space-y-5 mb-14 sm:mb-20">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-400 text-xs sm:text-sm font-semibold tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
            Why NeoMinds
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-display text-gradient-aurora tracking-tight">
            The NeoMinds TechHub Difference
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
            We're not just a training provider — we're an AI studio that trains engineers on its own live client work.{" "}
            <span className="text-white/80 font-medium">Businesses get AI products built. Engineers get real-world experience. Everyone wins.</span>
          </p>

          {/* Score strip */}
          <div className="flex items-center justify-center gap-4 pt-2">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="#FF5F6D" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <span className="text-xs font-semibold text-red-400 tracking-wide">Traditional</span>
            </div>
            <span className="text-white/20 font-bold text-lg">vs</span>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M9 12l2 2 4-4" stroke="#FFD200" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-xs font-semibold text-amber-400 tracking-wide">NeoMinds TechHub</span>
            </div>
          </div>
        </div>

        {/* ─── Desktop Table ─── */}
        <div
          ref={desktopTableRef}
          className="hidden md:block relative overflow-hidden rounded-[32px] glass-strong luminous-border shadow-[0_30px_120px_rgba(0,0,0,0.55)]"
        >
          {/* Glowing top accent bar */}
          <div className="absolute top-0 left-0 right-0 h-[2px] z-10"
            style={{ background: "linear-gradient(90deg, transparent 5%, #FF5F6D 30%, #FFC371 50%, #FFD200 70%, transparent 95%)" }}
          />

          {/* Subtle NeoMinds column highlight */}
          <div
            className="absolute top-0 bottom-0 right-0 w-[33.33%] pointer-events-none z-0"
            style={{ background: "linear-gradient(180deg, rgba(255,180,0,0.04) 0%, rgba(255,107,53,0.06) 100%)" }}
          />

          {/* Header */}
          <div className="relative z-10 grid grid-cols-3 gap-4 px-6 sm:px-8 py-5 border-b border-white/10 bg-gradient-to-r from-white/5 via-transparent to-amber-500/5">
            <div className="flex items-center gap-2 text-sm font-semibold text-white/50 tracking-widest uppercase">
              Category
            </div>

            <div className="flex items-center justify-center">
              <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/15 border border-red-500/25">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6l12 12" stroke="#FF5F6D" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
                <span className="text-sm font-semibold text-red-300 tracking-wide">Traditional Institutes</span>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/30"
                style={{ boxShadow: "0 0 20px rgba(255,200,0,0.12)" }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12l2 2 4-4" stroke="#FFD200" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-sm font-semibold text-amber-300 tracking-wide">NeoMinds TechHub</span>
              </div>
            </div>
          </div>

          {/* Rows */}
          <div className="relative z-10 divide-y divide-white/[0.06]">
            {comparisonData.map((item, index) => {
              const crossGradient = index % 2 === 0 ? ["#FF5F6D", "#FFC371"] : ["#FF416C", "#FF4B2B"];
              const checkGradient = index % 2 === 0 ? ["#FFA751", "#FFE259"] : ["#F7971E", "#FFD200"];
              const crossId = `comparison-cross-${index}`;
              const checkId = `comparison-check-${index}`;

              return (
                <div
                  key={index}
                  className="comparison-row group grid grid-cols-3 gap-4 px-6 sm:px-8 py-6 sm:py-7 transition-all duration-300 hover:bg-white/[0.025] cursor-default"
                >
                  {/* Aspect */}
                  <div className="flex items-center gap-3">
                    <span
                      className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                      style={{
                        background: "linear-gradient(135deg, rgba(255,167,81,0.18), rgba(255,210,0,0.08))",
                        border: "1px solid rgba(255,180,0,0.2)",
                        color: "#FFD200",
                      }}
                    >
                      {index + 1}
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-white/90 group-hover:text-white transition-colors">
                      {item.aspect}
                    </span>
                  </div>

                  {/* Traditional */}
                  <div className="flex items-center justify-center">
                    <div className="flex items-start gap-3 text-left">
                      <div className="relative flex-shrink-0 mt-0.5">
                        <div
                          className="absolute inset-0 blur-xl opacity-50"
                          style={{ background: `radial-gradient(circle, ${crossGradient[0]}88, transparent 70%)` }}
                        />
                        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" className="relative">
                          <defs>
                            <linearGradient id={crossId} x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor={crossGradient[0]} />
                              <stop offset="100%" stopColor={crossGradient[1]} />
                            </linearGradient>
                          </defs>
                          <circle cx="12" cy="12" r="10" stroke={`url(#${crossId})`} strokeWidth="1.5" opacity="0.25" />
                          <path
                            d="M15 9L9 15M9 9L15 15"
                            stroke={`url(#${crossId})`}
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            style={{ filter: `drop-shadow(0 0 5px ${crossGradient[0]}BB)` }}
                          />
                        </svg>
                      </div>
                      <span className="text-sm sm:text-base text-white/55 leading-snug">{item.traditional}</span>
                    </div>
                  </div>

                  {/* NeoMinds */}
                  <div className="flex items-center justify-center">
                    <div className="flex items-start gap-3 text-left">
                      <div className="relative flex-shrink-0 mt-0.5">
                        <div
                          className="absolute inset-0 blur-xl opacity-60"
                          style={{ background: `radial-gradient(circle, ${checkGradient[0]}BB, transparent 70%)` }}
                        />
                        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" className="relative">
                          <defs>
                            <linearGradient id={checkId} x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor={checkGradient[0]} />
                              <stop offset="100%" stopColor={checkGradient[1]} />
                            </linearGradient>
                          </defs>
                          <circle cx="12" cy="12" r="10" fill={`url(#${checkId})`} opacity="0.12" />
                          <circle cx="12" cy="12" r="10" stroke={`url(#${checkId})`} strokeWidth="1.5" opacity="0.4" />
                          <path
                            d="M8.5 12L11 14.5L15.5 9.5"
                            stroke={`url(#${checkId})`}
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            style={{ filter: `drop-shadow(0 0 6px ${checkGradient[0]}EE)` }}
                          />
                        </svg>
                      </div>
                      <span className="text-sm sm:text-base text-white/90 leading-snug font-medium">{item.neominds}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA strip */}
          <div className="relative z-10 px-8 py-5 border-t border-white/[0.06] bg-gradient-to-r from-transparent via-amber-500/5 to-transparent flex items-center justify-between">
            <p className="text-sm text-white/40 font-medium">
              {comparisonData.length} key advantages that change everything
            </p>
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-400">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              NeoMinds wins across the board
            </div>
          </div>
        </div>

        {/* ─── Mobile Stack Layout ─── */}
        <div ref={mobileTableRef} className="md:hidden space-y-4">
          {comparisonData.map((item, index) => {
            const crossGradient = index % 2 === 0 ? ["#FF5F6D", "#FFC371"] : ["#FF416C", "#FF4B2B"];
            const checkGradient = index % 2 === 0 ? ["#FFA751", "#FFE259"] : ["#F7971E", "#FFD200"];
            const crossId = `comparison-mobile-cross-${index}`;
            const checkId = `comparison-mobile-check-${index}`;

            return (
              <div
                key={index}
                className="comparison-row relative overflow-hidden rounded-[24px] glass-strong luminous-border shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
              >
                {/* Top shimmer */}
                <div
                  className="absolute top-0 left-0 right-0 h-[1.5px]"
                  style={{ background: `linear-gradient(90deg, transparent, ${checkGradient[0]}, transparent)` }}
                />

                {/* Aspect header */}
                <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-white/[0.07]">
                  <span
                    className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                    style={{
                      background: "linear-gradient(135deg, rgba(255,167,81,0.18), rgba(255,210,0,0.08))",
                      border: "1px solid rgba(255,180,0,0.2)",
                      color: "#FFD200",
                    }}
                  >
                    {index + 1}
                  </span>
                  <span className="text-base font-bold text-white">{item.aspect}</span>
                </div>

                <div className="p-5 space-y-4">
                  {/* Traditional */}
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-red-500/[0.06] border border-red-500/[0.12]">
                    <div className="relative flex-shrink-0 mt-0.5">
                      <div
                        className="absolute inset-0 blur-lg opacity-40"
                        style={{ background: `radial-gradient(circle, ${crossGradient[0]}88, transparent 70%)` }}
                      />
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="relative">
                        <defs>
                          <linearGradient id={crossId} x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor={crossGradient[0]} />
                            <stop offset="100%" stopColor={crossGradient[1]} />
                          </linearGradient>
                        </defs>
                        <circle cx="12" cy="12" r="10" stroke={`url(#${crossId})`} strokeWidth="1.5" opacity="0.25" />
                        <path
                          d="M15 9L9 15M9 9L15 15"
                          stroke={`url(#${crossId})`}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ filter: `drop-shadow(0 0 4px ${crossGradient[0]}BB)` }}
                        />
                      </svg>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-red-400/80 tracking-widest uppercase mb-0.5">Traditional</div>
                      <p className="text-sm text-white/60 leading-snug">{item.traditional}</p>
                    </div>
                  </div>

                  {/* NeoMinds */}
                  <div
                    className="flex items-start gap-3 p-3 rounded-xl border"
                    style={{
                      background: `linear-gradient(135deg, rgba(255,167,81,0.07), rgba(255,210,0,0.04))`,
                      borderColor: `${checkGradient[0]}33`,
                      boxShadow: `0 0 20px ${checkGradient[0]}18`,
                    }}
                  >
                    <div className="relative flex-shrink-0 mt-0.5">
                      <div
                        className="absolute inset-0 blur-lg opacity-55"
                        style={{ background: `radial-gradient(circle, ${checkGradient[0]}BB, transparent 70%)` }}
                      />
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="relative">
                        <defs>
                          <linearGradient id={checkId} x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor={checkGradient[0]} />
                            <stop offset="100%" stopColor={checkGradient[1]} />
                          </linearGradient>
                        </defs>
                        <circle cx="12" cy="12" r="10" fill={`url(#${checkId})`} opacity="0.12" />
                        <circle cx="12" cy="12" r="10" stroke={`url(#${checkId})`} strokeWidth="1.5" opacity="0.45" />
                        <path
                          d="M8.5 12L11 14.5L15.5 9.5"
                          stroke={`url(#${checkId})`}
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ filter: `drop-shadow(0 0 6px ${checkGradient[0]}EE)` }}
                        />
                      </svg>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold tracking-widest uppercase mb-0.5" style={{ color: checkGradient[0] }}>
                        NeoMinds TechHub
                      </div>
                      <p className="text-sm text-white/90 leading-snug font-medium">{item.neominds}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Mobile footer note */}
          <div className="text-center pt-2">
            <span className="text-xs text-white/30 font-medium tracking-wide">
              {comparisonData.length} key advantages · NeoMinds wins across the board
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NeoMindsDifference;
