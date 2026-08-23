"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LogoLoop, LogoItem } from "@/components/ui/logo-loop";

// Placeholder logos - replace with actual company logos
// You can use either image src or React node (like icons)
const partnerLogos: LogoItem[] = [
  {
    node: (
      <div className="flex items-center justify-center h-full px-8 py-4 bg-white/5 rounded-lg border border-white/10 text-white font-semibold text-lg">
        AWS
      </div>
    ),
    title: "AWS",
    href: "#"
  },
  {
    node: (
      <div className="flex items-center justify-center h-full px-8 py-4 bg-white/5 rounded-lg border border-white/10 text-white font-semibold text-lg">
        Microsoft
      </div>
    ),
    title: "Microsoft",
    href: "#"
  },
  {
    node: (
      <div className="flex items-center justify-center h-full px-8 py-4 bg-white/5 rounded-lg border border-white/10 text-white font-semibold text-lg">
        Google
      </div>
    ),
    title: "Google",
    href: "#"
  },
  {
    node: (
      <div className="flex items-center justify-center h-full px-8 py-4 bg-white/5 rounded-lg border border-white/10 text-white font-semibold text-lg">
        IBM
      </div>
    ),
    title: "IBM",
    href: "#"
  },
  {
    node: (
      <div className="flex items-center justify-center h-full px-8 py-4 bg-white/5 rounded-lg border border-white/10 text-white font-semibold text-lg">
        Stanford
      </div>
    ),
    title: "Stanford",
    href: "#"
  },
  {
    node: (
      <div className="flex items-center justify-center h-full px-8 py-4 bg-white/5 rounded-lg border border-white/10 text-white font-semibold text-lg">
        goodmind.app
      </div>
    ),
    title: "goodmind.app",
    href: "#"
  },
  {
    node: (
      <div className="flex items-center justify-center h-full px-8 py-4 bg-white/5 rounded-lg border border-white/10 text-white font-semibold text-lg">
        mindspace.ai
      </div>
    ),
    title: "mindspace.ai",
    href: "#"
  },
];

const IndustryPartnerships = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      const section = sectionRef.current;
      if (!section) return;

      // Animate section reveal
      gsap.fromTo(
        section,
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
            trigger: section,
            start: "top 80%",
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
        <div ref={sectionRef} className="text-center space-y-4 mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35]">
            Learn What Companies Actually Use
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            We partner with the tech giants and certification bodies that matter. Get skills that companies recognize and trust.
          </p>
        </div>

        <div className="h-32 sm:h-40 md:h-48">
          <LogoLoop
            logos={partnerLogos}
            speed={80}
            direction="left"
            logoHeight={48}
            gap={60}
            hoverSpeed={20}
            scaleOnHover
            fadeOut
            fadeOutColor="transparent"
            ariaLabel="Industry partner logos"
            className="h-full"
          />
        </div>
      </div>
    </div>
  );
};

export default IndustryPartnerships;

