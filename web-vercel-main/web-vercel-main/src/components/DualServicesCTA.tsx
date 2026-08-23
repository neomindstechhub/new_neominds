"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";

const DualServicesCTA = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      const leftCard = leftCardRef.current;
      const rightCard = rightCardRef.current;
      if (!leftCard || !rightCard) return;

      // Animate cards sliding in from sides
      gsap.fromTo(
        leftCard,
        {
          opacity: 0,
          x: -100,
        },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: leftCard,
            start: "top 85%",
            end: "top 50%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        rightCard,
        {
          opacity: 0,
          x: 100,
        },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rightCard,
            start: "top 85%",
            end: "top 50%",
            toggleActions: "play none none reverse",
          },
        }
      );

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
            Choose Your Path
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Whether you're looking to learn or need AI solutions, we've got you covered
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Training Card */}
          <div
            ref={leftCardRef}
            className="group relative p-8 sm:p-10 md:p-12 rounded-2xl border border-[#FF6B35]/30 bg-gradient-to-br from-gray-900/50 to-black backdrop-blur-sm hover:border-[#FF6B35]/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,107,53,0.4),0_0_80px_rgba(255,107,53,0.2)] hover:scale-[1.02] overflow-hidden"
          >
            {/* Animated gradient background */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FF6B35]/0 to-[#FF6B35]/0 group-hover:from-[#FF6B35]/10 group-hover:to-[#FF6B35]/5 transition-all duration-500 pointer-events-none" />
            
            {/* Content */}
            <div className="relative z-10">
              <div className="text-5xl sm:text-6xl mb-4 opacity-80 group-hover:opacity-100 transition-opacity">
                🎓
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 group-hover:text-gray-200 transition-colors">
                Looking for Training?
              </h3>
              <p className="text-base sm:text-lg text-muted-foreground mb-6 leading-relaxed">
                Join 5000+ community members at neominds TechHub - learn AI, teach others, and grow together. Real projects, peer-to-peer learning, and collaborative growth in a tech community.
              </p>
              <ul className="space-y-2 mb-8 text-sm sm:text-base text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="text-[#FF6B35]">✓</span>
                  <span>Domain-specific AI programs</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#FF6B35]">✓</span>
                  <span>Real industry projects</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#FF6B35]">✓</span>
                  <span>100% placement guidance</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#FF6B35]">✓</span>
                  <span>73% placement success rate</span>
                </li>
              </ul>
              <Button
                className="w-full sm:w-auto bg-[#FF6B35] text-white hover:bg-[#FF8C42] font-semibold px-8 py-6 text-base sm:text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,107,53,0.5),0_0_60px_rgba(255,107,53,0.3)]"
              >
                Explore Courses →
              </Button>
            </div>
          </div>

          {/* AI Solutions Card */}
          <div
            ref={rightCardRef}
            className="group relative p-8 sm:p-10 md:p-12 rounded-2xl border border-[#FF6B35]/30 bg-gradient-to-br from-slate-800/50 to-slate-900 backdrop-blur-sm hover:border-[#FF6B35]/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,107,53,0.4),0_0_80px_rgba(255,107,53,0.2)] hover:scale-[1.02] overflow-hidden"
          >
            {/* Animated gradient background */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FF6B35]/0 to-[#FF8C42]/0 group-hover:from-[#FF6B35]/10 group-hover:to-[#FF8C42]/5 transition-all duration-500 pointer-events-none" />
            
            {/* Content */}
            <div className="relative z-10">
              <div className="text-5xl sm:text-6xl mb-4 opacity-80 group-hover:opacity-100 transition-opacity">
                🤖
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 group-hover:text-gray-200 transition-colors">
                Need AI Solutions?
              </h3>
              <p className="text-base sm:text-lg text-muted-foreground mb-6 leading-relaxed">
                neominds TechHub is also a corporate AI services company. Get custom AI solutions for your business from our active AI engineers.
              </p>
              <ul className="space-y-2 mb-8 text-sm sm:text-base text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="text-[#FF6B35]">✓</span>
                  <span>Web Development</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#FF6B35]">✓</span>
                  <span>Product Development (Healthcare, E-commerce, Banking)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#FF6B35]">✓</span>
                  <span>Automation Solutions</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#FF6B35]">✓</span>
                  <span>Custom AI Projects</span>
                </li>
              </ul>
              <Button
                className="w-full sm:w-auto bg-[#FF6B35] text-white hover:bg-[#FF8C42] font-semibold px-8 py-6 text-base sm:text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,107,53,0.5),0_0_60px_rgba(255,107,53,0.3)]"
              >
                Discuss Your Project →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DualServicesCTA;

