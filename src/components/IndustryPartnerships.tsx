import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LogoLoop, LogoItem } from "@/components/ui/logo-loop";

// Brand color CSS filters — each converts the black Simple Icons SVG to the company's official brand color
const brandFilters: Record<string, string> = {
  // AWS #FF9900 (orange)
  aws: "invert(68%) sepia(76%) saturate(1500%) hue-rotate(1deg) brightness(103%) contrast(104%)",
  // Microsoft #0078D4 (blue)
  microsoft: "invert(25%) sepia(93%) saturate(1200%) hue-rotate(196deg) brightness(93%) contrast(99%)",
  // Google #4285F4 (blue) — closest single-color to the wordmark
  google: "invert(44%) sepia(72%) saturate(800%) hue-rotate(205deg) brightness(104%) contrast(97%)",
  // IBM #052FAD (deep blue)
  ibm: "invert(13%) sepia(97%) saturate(2200%) hue-rotate(225deg) brightness(84%) contrast(100%)",
  // NVIDIA #76B900 (green)
  nvidia: "invert(57%) sepia(90%) saturate(900%) hue-rotate(57deg) brightness(97%) contrast(101%)",
  // TensorFlow #FF6F00 (deep orange)
  tensorflow: "invert(52%) sepia(100%) saturate(2000%) hue-rotate(10deg) brightness(103%) contrast(101%)",
  // PyTorch #EE4C2C (red-orange)
  pytorch: "invert(41%) sepia(85%) saturate(1200%) hue-rotate(346deg) brightness(100%) contrast(98%)",
};

// Company logos using Simple Icons
const partnerLogos: LogoItem[] = [
  {
    node: (
      <div className="flex items-center justify-center h-full px-8 py-4">
        <img
          src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonaws.svg"
          alt="AWS logo"
          className="h-12 w-auto opacity-90 hover:opacity-100 transition-opacity"
          style={{ filter: brandFilters.aws }}
          loading="lazy"
        />
      </div>
    ),
    title: "AWS",
    href: "#"
  },
  {
    node: (
      <div className="flex items-center justify-center h-full px-8 py-4">
        <img
          src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoft.svg"
          alt="Microsoft logo"
          className="h-12 w-auto opacity-90 hover:opacity-100 transition-opacity"
          style={{ filter: brandFilters.microsoft }}
          loading="lazy"
        />
      </div>
    ),
    title: "Microsoft",
    href: "#"
  },
  {
    node: (
      <div className="flex items-center justify-center h-full px-8 py-4">
        <img
          src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/google.svg"
          alt="Google logo"
          className="h-12 w-auto opacity-90 hover:opacity-100 transition-opacity"
          style={{ filter: brandFilters.google }}
          loading="lazy"
        />
      </div>
    ),
    title: "Google",
    href: "#"
  },
  {
    node: (
      <div className="flex items-center justify-center h-full px-8 py-4">
        <img
          src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ibm.svg"
          alt="IBM logo"
          className="h-12 w-auto opacity-90 hover:opacity-100 transition-opacity"
          style={{ filter: brandFilters.ibm }}
          loading="lazy"
        />
      </div>
    ),
    title: "IBM",
    href: "#"
  },
  {
    node: (
      <div className="flex items-center justify-center h-full px-8 py-4">
        <img
          src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/nvidia.svg"
          alt="NVIDIA logo"
          className="h-12 w-auto opacity-90 hover:opacity-100 transition-opacity"
          style={{ filter: brandFilters.nvidia }}
          loading="lazy"
        />
      </div>
    ),
    title: "NVIDIA",
    href: "#"
  },
  {
    node: (
      <div className="flex items-center justify-center h-full px-8 py-4">
        <img
          src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/tensorflow.svg"
          alt="TensorFlow logo"
          className="h-12 w-auto opacity-90 hover:opacity-100 transition-opacity"
          style={{ filter: brandFilters.tensorflow }}
          loading="lazy"
        />
      </div>
    ),
    title: "TensorFlow",
    href: "#"
  },
  {
    node: (
      <div className="flex items-center justify-center h-full px-8 py-4">
        <img
          src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/pytorch.svg"
          alt="PyTorch logo"
          className="h-12 w-auto opacity-90 hover:opacity-100 transition-opacity"
          style={{ filter: brandFilters.pytorch }}
          loading="lazy"
        />
      </div>
    ),
    title: "PyTorch",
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
          <p className="text-base sm:text-lg md:text-xl text-white/50 max-w-2xl mx-auto">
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

