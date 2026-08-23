"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const problems = [
  {
    title: "Old content, zero relevance",
  },
  {
    title: "Fake projects, no real skills",
  },
  {
    title: "One-size-fits-all BS",
  },
  {
    title: "You're on your own after",
  },
];

const crossStyles = [
  { from: "#FF5F6D", to: "#FFC371", glow: "#FF6B35" },
  { from: "#FF416C", to: "#FF4B2B", glow: "#FF4B2B" },
  { from: "#F7971E", to: "#FFD200", glow: "#FFA500" },
  { from: "#FF6B6B", to: "#FFE66D", glow: "#FF6B6B" },
];

const ProblemStatement = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
      if (cards.length === 0) return;

      // Animate cards on scroll
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 50,
            scale: 0.9,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "top 50%",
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
            Why Most AI Courses Don't Work
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            You've been burned before. Promises that lead nowhere. Here's why traditional courses fail—and why we're different.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {problems.map((problem, index) => {
            const gradient = crossStyles[index % crossStyles.length];
            const gradientId = `problem-cross-${index}`;
            return (
            <div
              key={index}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="group relative p-6 sm:p-8 rounded-3xl border border-white/15 backdrop-blur-[24px] hover:border-white/30 transition-all duration-300 hover:scale-105 overflow-hidden"
              style={{
                backgroundColor: "rgba(5, 5, 5, 0.08)",
                backgroundImage:
                  "radial-gradient(ellipse at 120px 200px, rgba(255,255,255,0.12) 60%, rgba(0,0,0,0.75) 250%)",
                boxShadow: `
                  0 20px 60px rgba(0, 0, 0, 0.6),
                  0 10px 30px rgba(0, 0, 0, 0.4),
                  0 0 0 1px rgba(255, 255, 255, 0.05) inset,
                  0 2px 8px rgba(255, 255, 255, 0.1)
                `,
              }}
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#FF6B35]/0 to-[#FF8C42]/0 group-hover:from-[#FF6B35]/10 group-hover:to-[#FF8C42]/5 transition-all duration-300 pointer-events-none" />
              
              {/* Icon */}
              <div className="relative inline-flex mb-6">
                <div
                  className="absolute inset-0 blur-2xl opacity-60"
                  style={{
                    background: `radial-gradient(circle, ${gradient.glow}33, transparent 70%)`,
                  }}
                />
                <svg
                  width="64"
                  height="64"
                  viewBox="0 0 64 64"
                  className="relative drop-shadow-[0_10px_25px_rgba(255,107,53,0.45)]"
                >
                  <defs>
                    <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={gradient.from} />
                      <stop offset="100%" stopColor={gradient.to} />
                    </linearGradient>
                    <linearGradient id={`${gradientId}-stroke`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={`${gradient.from}AA`} />
                      <stop offset="100%" stopColor={`${gradient.to}AA`} />
                    </linearGradient>
                  </defs>
                  <path
                    d="M18 18 L46 46 M46 18 L18 46"
                    stroke={`url(#${gradientId}-stroke)`}
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <path
                    d="M18 18 L46 46 M46 18 L18 46"
                    stroke={`url(#${gradientId})`}
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              
              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2 group-hover:text-gray-200 transition-colors">
                {problem.title}
              </h3>
            </div>
          );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProblemStatement;

