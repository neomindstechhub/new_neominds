"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CardSpotlight } from "@/components/ui/card-spotlight";

const SuccessMetrics = () => {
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
            Real Results. Real Numbers.
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            No fluff. No fake promises. Just real outcomes from real community members who got real jobs. Learn. Teach. Grow Together at neominds TechHub.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 auto-rows-fr">
          {/* Card 1: Students Trained */}
          <div
            ref={(el) => {
              cardsRef.current[0] = el;
            }}
            className="h-full min-h-[280px]"
          >
            <CardSpotlight className="h-full w-full flex flex-col items-center justify-center text-center min-h-[280px]">
              <div className="text-5xl sm:text-6xl md:text-7xl font-bold text-[#FF6B35] mb-4 relative z-20 drop-shadow-[0_0_20px_rgba(255,107,53,0.5)]">
                5000+
              </div>
              <div className="text-base sm:text-lg md:text-xl text-muted-foreground relative z-20">
                Community Members
              </div>
              <div className="text-sm text-white/60 mt-2 relative z-20">
                From zero to hired
              </div>
            </CardSpotlight>
          </div>

          {/* Card 2: Placement Rate */}
          <div
            ref={(el) => {
              cardsRef.current[1] = el;
            }}
            className="h-full min-h-[280px]"
          >
            <CardSpotlight className="h-full w-full flex flex-col items-center justify-center text-center min-h-[280px]">
              <div className="text-5xl sm:text-6xl md:text-7xl font-bold text-[#FF6B35] mb-4 relative z-20 drop-shadow-[0_0_20px_rgba(255,107,53,0.5)]">
                73%
              </div>
              <div className="text-base sm:text-lg md:text-xl text-muted-foreground relative z-20">
                Get Hired Rate
              </div>
              <div className="text-sm text-white/60 mt-2 relative z-20">
                Real jobs, real companies
              </div>
            </CardSpotlight>
          </div>

          {/* Card 3: Average Package */}
          <div
            ref={(el) => {
              cardsRef.current[2] = el;
            }}
            className="h-full min-h-[280px]"
          >
            <CardSpotlight className="h-full w-full flex flex-col items-center justify-center text-center min-h-[280px]">
              <div className="text-5xl sm:text-6xl md:text-7xl font-bold text-[#FF6B35] mb-4 relative z-20 drop-shadow-[0_0_20px_rgba(255,107,53,0.5)]">
                4.5 LPA
              </div>
              <div className="text-base sm:text-lg md:text-xl text-muted-foreground relative z-20">
                Average Starting Salary
              </div>
              <div className="text-sm text-white/60 mt-2 relative z-20">
                Your first AI job
              </div>
            </CardSpotlight>
          </div>

          {/* Card 4: Batch Size */}
          <div
            ref={(el) => {
              cardsRef.current[3] = el;
            }}
            className="h-full min-h-[280px]"
          >
            <CardSpotlight className="h-full w-full flex flex-col items-center justify-center text-center min-h-[280px]">
              <div className="text-5xl sm:text-6xl md:text-7xl font-bold text-[#FF6B35] mb-4 relative z-20 drop-shadow-[0_0_20px_rgba(255,107,53,0.5)]">
                15
              </div>
              <div className="text-base sm:text-lg md:text-xl text-muted-foreground relative z-20">
                Max Per Batch
              </div>
              <div className="text-sm text-white/60 mt-2 relative z-20">
                Personal attention guaranteed
              </div>
            </CardSpotlight>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessMetrics;

