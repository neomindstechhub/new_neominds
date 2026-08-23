"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const comparisonData = [
  {
    aspect: "Curriculum",
    traditional: "Outdated content from 2020. Zero connection to real jobs",
    neominds: "What companies actually hire for. Updated monthly from real job posts, HR intel, and industry trends",
  },
  {
    aspect: "Projects",
    traditional: "Fake projects that look good on paper but mean nothing",
    neominds: "Real client work. Real deadlines. Real impact. Build a portfolio that actually gets you interviews",
  },
  {
    aspect: "Training Approach",
    traditional: "One-size-fits-all. Same course for everyone (spoiler: it doesn't work)",
    neominds: "Your path, your domain. Healthcare? E-commerce? Banking? Social Media? Pick your specialization and master it",
  },
  {
    aspect: "Instructors",
    traditional: "Teachers who left the industry years ago. Theory without practice",
    neominds: "Active AI engineers building real systems right now. Learn from people who actually ship production AI",
  },
  {
    aspect: "Placement Support",
    traditional: "Good luck. You're on your own after graduation",
    neominds: "73% placement rate. Resume optimization, interview prep, company connections, and ongoing career support",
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

      // Animate table reveal
      gsap.fromTo(
        table,
        {
          opacity: 0,
          y: 50,
        },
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

      // Animate rows sequentially
      const rows = table.querySelectorAll(".comparison-row");
      rows.forEach((row, index) => {
        gsap.fromTo(
          row,
          {
            opacity: 0,
            x: -30,
          },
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
        <div className="text-center space-y-4 mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35]">
            The neominds TechHub Difference
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Learn. Teach. Grow Together. Here's what makes neominds TechHub different - a tech community where you learn from peers, teach others, and grow your career together.
          </p>
        </div>

        {/* Desktop Table Layout */}
        <div
          ref={desktopTableRef}
          className="hidden md:block relative overflow-hidden rounded-[32px] border border-white/10 backdrop-blur-[28px] shadow-[0_30px_120px_rgba(0,0,0,0.55)]"
          style={{
            backgroundColor: "rgba(5,5,5,0.1)",
            backgroundImage:
              "radial-gradient(circle at top, rgba(255,107,53,0.08), transparent 55%), radial-gradient(circle at bottom, rgba(255,217,0,0.05), transparent 45%)",
          }}
        >
          <div className="absolute inset-0 opacity-50 pointer-events-none">
            <div className="absolute -top-32 right-0 w-72 h-72 bg-[#FF6B35]/30 blur-[160px]" />
            <div className="absolute bottom-0 left-10 w-64 h-64 bg-[#FFD700]/20 blur-[160px]" />
          </div>
          {/* Header */}
          <div className="relative grid grid-cols-3 gap-4 p-6 sm:p-8 border-b border-white/10 bg-gradient-to-r from-white/5 via-transparent to-white/5">
            <div className="text-sm sm:text-base font-semibold text-white/70 tracking-wide text-left">Aspect</div>
            <div className="text-sm sm:text-base font-semibold text-white/70 text-center">Traditional Institutes</div>
            <div className="text-sm sm:text-base font-semibold text-white text-center">neominds TechHub</div>
          </div>

          {/* Rows */}
          <div className="relative divide-y divide-white/5">
            {comparisonData.map((item, index) => {
              const crossGradient = index % 2 === 0 ? ["#FF5F6D", "#FFC371"] : ["#FF416C", "#FF4B2B"];
              const checkGradient = index % 2 === 0 ? ["#FFA751", "#FFE259"] : ["#F7971E", "#FFD200"];
              const crossId = `comparison-cross-${index}`;
              const checkId = `comparison-check-${index}`;
              return (
                <div
                  key={index}
                  className="comparison-row grid grid-cols-3 gap-4 p-5 sm:p-7 transition-all duration-300"
                  style={{
                    background:
                      index % 2 === 0
                        ? "linear-gradient(120deg, rgba(255,255,255,0.05), rgba(0,0,0,0))"
                        : "linear-gradient(300deg, rgba(255,107,53,0.05), rgba(0,0,0,0))",
                  }}
                >
                  <div className="text-sm sm:text-base font-medium text-white flex items-center">
                    {item.aspect}
                  </div>
                  <div className="text-sm sm:text-base text-white/70 text-center flex items-center justify-center">
                    <div className="flex items-center gap-3 text-left">
                      <svg width="32" height="32" viewBox="0 0 64 64">
                        <defs>
                          <linearGradient id={crossId} x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor={crossGradient[0]} />
                            <stop offset="100%" stopColor={crossGradient[1]} />
                          </linearGradient>
                        </defs>
                        <path
                          d="M18 18 L46 46 M46 18 L18 46"
                          stroke={`url(#${crossId})`}
                          strokeWidth="8"
                          strokeLinecap="round"
                          opacity={0.9}
                        />
                      </svg>
                      <span>{item.traditional}</span>
                    </div>
                  </div>
                  <div className="text-sm sm:text-base text-white text-center flex items-center justify-center">
                    <div className="flex items-center gap-3 text-left">
                      <svg width="32" height="32" viewBox="0 0 64 64">
                        <defs>
                          <linearGradient id={checkId} x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor={checkGradient[0]} />
                            <stop offset="100%" stopColor={checkGradient[1]} />
                          </linearGradient>
                        </defs>
                        <path
                          d="M18 34 L28 44 L46 20"
                          stroke={`url(#${checkId})`}
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          opacity={0.9}
                        />
                      </svg>
                      <span>{item.neominds}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile responsive: Stack layout */}
        <div ref={mobileTableRef} className="md:hidden space-y-5">
          {comparisonData.map((item, index) => {
            const crossGradient = index % 2 === 0 ? ["#FF5F6D", "#FFC371"] : ["#FF416C", "#FF4B2B"];
            const checkGradient = index % 2 === 0 ? ["#FFA751", "#FFE259"] : ["#F7971E", "#FFD200"];
            const crossId = `comparison-mobile-cross-${index}`;
            const checkId = `comparison-mobile-check-${index}`;
            return (
              <div
                key={index}
                className="comparison-row relative p-5 rounded-[28px] border border-white/10 backdrop-blur-[24px] transition-all duration-300"
                style={{
                  backgroundColor: "rgba(5,5,5,0.12)",
                  backgroundImage:
                    "radial-gradient(ellipse at 120px 150px, rgba(255,255,255,0.12) 60%, rgba(0,0,0,0.8) 240%)",
                  boxShadow: `
                    0 20px 60px rgba(0, 0, 0, 0.6),
                    0 10px 30px rgba(0, 0, 0, 0.4),
                    0 0 0 1px rgba(255, 255, 255, 0.05) inset,
                    0 2px 8px rgba(255, 255, 255, 0.1)
                  `,
                }}
              >
                <div className="text-base font-semibold text-white mb-4">{item.aspect}</div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 text-sm text-white/75">
                    <svg width="28" height="28" viewBox="0 0 64 64" className="mt-1">
                      <defs>
                        <linearGradient id={crossId} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor={crossGradient[0]} />
                          <stop offset="100%" stopColor={crossGradient[1]} />
                        </linearGradient>
                      </defs>
                      <path
                        d="M18 18 L46 46 M46 18 L18 46"
                        stroke={`url(#${crossId})`}
                        strokeWidth="8"
                        strokeLinecap="round"
                        opacity={0.9}
                      />
                    </svg>
                    <div>
                      <div className="font-medium text-white/80">Traditional:</div>
                      <p>{item.traditional}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 text-sm text-white">
                    <svg width="28" height="28" viewBox="0 0 64 64" className="mt-1">
                      <defs>
                        <linearGradient id={checkId} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor={checkGradient[0]} />
                          <stop offset="100%" stopColor={checkGradient[1]} />
                        </linearGradient>
                      </defs>
                      <path
                        d="M18 34 L28 44 L46 20"
                        stroke={`url(#${checkId})`}
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity={0.9}
                      />
                    </svg>
                    <div>
                      <div className="font-medium text-white/90">neominds:</div>
                      <p>{item.neominds}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default NeoMindsDifference;

