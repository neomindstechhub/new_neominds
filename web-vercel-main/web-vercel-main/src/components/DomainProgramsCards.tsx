"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import ReactLenis from "lenis/react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
  Zap, 
  Code, 
  Settings, 
  Monitor, 
  BarChart3, 
  TrendingUp, 
  Megaphone,
  Shield,
  ShoppingCart,
  Building2,
  GraduationCap,
  Smartphone
} from "lucide-react";
import { LucideIcon } from "lucide-react";

interface DomainProgram {
  id: number | string;
  title: string;
  description: string;
  duration: string;
  level: string;
  icon: LucideIcon;
  color: string;
  slug?: string;
}

interface DomainProgramsCardsProps {
  programs?: DomainProgram[];
  className?: string;
  containerClassName?: string;
  cardClassName?: string;
}

const defaultPrograms: DomainProgram[] = [
  {
    id: 1,
    title: "AI Power User",
    description:
      "The course for everyone. Learn to leverage AI power and apply it in your domain. Master AI tools, automation, and workflows that transform any role—no technical background required.",
    duration: "6 Weeks",
    level: "Beginner to Intermediate",
    icon: Zap,
    color: "255,140,66",
    slug: "ai-power-user",
  },
  {
    id: 2,
    title: "AI Engineer",
    description:
      "Become a production-ready AI engineer with specializations in Education, Healthcare, E-commerce, Banking, Social Media, and Agentic AI. Build real AI systems that solve industry problems.",
    duration: "24 Weeks",
    level: "Advanced",
    icon: Code,
    color: "255,107,53",
    slug: "ai-engineer",
  },
  {
    id: 3,
    title: "Agentic AI & Automation",
    description:
      "Master the future of AI. Learn to build autonomous AI agents and automation systems that reduce manual work. Create intelligent workflows that think, decide, and act independently.",
    duration: "8 Weeks",
    level: "Intermediate to Advanced",
    icon: Settings,
    color: "255,107,53",
    slug: "agentic-ai-automation",
  },
  {
    id: 4,
    title: "Full Stack Development (Vibe Coding)",
    description:
      "Build mobile and web applications with hands-on practice. Master frontend, backend, and full-stack development through real projects. Ship production-ready apps from day one.",
    duration: "12 Weeks",
    level: "Intermediate",
    icon: Monitor,
    color: "255,140,66",
    slug: "full-stack-vibe-coding",
  },
  {
    id: 5,
    title: "AI Data Science",
    description:
      "Become an expert in machine learning and deep learning with domain specializations in Healthcare, E-commerce, Banking, and Education. Master advanced algorithms, model training, and deployment.",
    duration: "20 Weeks",
    level: "Intermediate to Advanced",
    icon: BarChart3,
    color: "255,107,53",
    slug: "applied-data-science-genai",
  },
  {
    id: 6,
    title: "AI Data Analytics",
    description:
      "Transform raw data into actionable insights with AI-powered analytics. Master data visualization, statistical analysis, and predictive modeling to drive data-driven decisions.",
    duration: "12 Weeks",
    level: "Beginner to Intermediate",
    icon: TrendingUp,
    color: "255,140,66",
    slug: "advanced-data-analytics-genai",
  },
  {
    id: 7,
    title: "AI Digital Marketing Analyst",
    description:
      "Explore the complete world of digital marketing with AI. Master SEO, social media analytics, campaign optimization, and AI-driven marketing strategies that deliver real results.",
    duration: "3 Months",
    level: "Beginner to Intermediate",
    icon: Megaphone,
    color: "255,140,66",
    slug: "digital-marketing-analyst",
  },
  {
    id: 8,
    title: "AI for Healthcare",
    description:
      "Design diagnostic, triage, and hospital automation systems using real hospital datasets and compliance workflows. This specialization is included in AI Engineer and AI Data Science courses.",
    duration: "Included in AI Engineer",
    level: "Intermediate to Advanced",
    icon: Shield,
    color: "255,107,53",
    slug: "ai-engineer",
  },
  {
    id: 9,
    title: "AI for E-commerce",
    description:
      "Build recommendation engines, demand forecasting models, and intelligent search tuned for retail and D2C brands. This specialization is included in AI Engineer and AI Data Science courses.",
    duration: "Included in AI Engineer",
    level: "Intermediate",
    icon: ShoppingCart,
    color: "255,140,66",
    slug: "ai-engineer",
  },
  {
    id: 10,
    title: "AI for Banking & FinTech",
    description:
      "Create credit scoring, fraud detection, and regulatory reporting pipelines aligned with RBI and global standards. This specialization is included in AI Engineer and AI Data Science courses.",
    duration: "Included in AI Engineer",
    level: "Advanced",
    icon: Building2,
    color: "255,107,53",
    slug: "ai-engineer",
  },
  {
    id: 11,
    title: "AI for Education & EdTech",
    description:
      "Develop adaptive learning platforms, assessment analytics, and student success tools for classrooms and LMS products. This specialization is included in AI Engineer and AI Data Science courses.",
    duration: "Included in AI Engineer",
    level: "Intermediate",
    icon: GraduationCap,
    color: "255,107,53",
    slug: "ai-engineer",
  },
  {
    id: 12,
    title: "AI for Social Media & Marketing",
    description:
      "Ship content intelligence, sentiment monitoring, and campaign automation engines for modern marketing teams. This specialization is included in AI Engineer and AI Data Science courses.",
    duration: "Included in AI Engineer",
    level: "Intermediate",
    icon: Smartphone,
    color: "255,140,66",
    slug: "ai-engineer",
  },
];

const DomainProgramsCards = ({
  programs = defaultPrograms,
  className,
  containerClassName,
  cardClassName,
}: DomainProgramsCardsProps) => {
  const container = useRef(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      const cardElements = cardRefs.current;
      const totalCards = cardElements.length;

      if (!cardElements[0]) return;

      gsap.set(cardElements[0], { y: "0%", scale: 1, rotation: 0 });

      for (let i = 1; i < totalCards; i++) {
        if (!cardElements[i]) continue;
        gsap.set(cardElements[i], { y: "100%", scale: 1, rotation: 0 });
      }

      const getScrollDistance = () => {
        const viewportHeight = window.innerHeight;
        if (viewportHeight < 768) {
          return viewportHeight * (totalCards - 1) * 0.6;
        }
        return viewportHeight * (totalCards - 1) * 0.75;
      };

      const scrollTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".domain-programs-cards",
          start: "top top+=100",
          end: `+=${getScrollDistance()}`,
          pin: true,
          scrub: 0.3,
          pinSpacing: true,
        },
      });

      for (let i = 0; i < totalCards - 1; i++) {
        const currentCard = cardElements[i];
        const nextCard = cardElements[i + 1];
        const position = i;
        if (!currentCard || !nextCard) continue;

        scrollTimeline.to(
          currentCard,
          {
            scale: 0.7,
            rotation: 5,
            duration: 1,
            ease: "none",
          },
          position,
        );

        scrollTimeline.to(
          nextCard,
          {
            y: "0%",
            duration: 1,
            ease: "none",
          },
          position,
        );
      }

      const resizeObserver = new ResizeObserver(() => {
        ScrollTrigger.refresh();
      });

      if (container.current) {
        resizeObserver.observe(container.current);
      }

      return () => {
        resizeObserver.disconnect();
        scrollTimeline.kill();
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    },
    { scope: container },
  );

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.08,
        smoothWheel: true,
        wheelMultiplier: 1.35,
        duration: 1.1,
      }}
    >
      <div className={cn("relative min-h-[90vh] w-full", className)} ref={container}>
        <div className="domain-programs-cards relative flex h-full w-full items-center justify-center overflow-hidden p-2 sm:p-3 md:p-4 lg:p-8">
          <div
            className={cn(
              "relative h-[60vh] sm:h-[70vh] md:h-[75vh] lg:h-[80vh] xl:h-[85vh] w-full max-w-md overflow-hidden rounded-lg sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-4xl 2xl:max-w-5xl",
              containerClassName,
            )}
          >
            {programs.map((program, i) => (
              <div
                key={program.id}
                className={cn(
                  "absolute h-full w-full rounded-[32px] p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-between overflow-hidden",
                  "border border-white/15 backdrop-blur-[28px] text-white transition-all duration-500",
                  cardClassName,
                )}
                style={{
                  backgroundColor: "rgba(5,5,5,0.12)",
                  backgroundImage:
                    "radial-gradient(ellipse at 200px 300px, rgba(255,255,255,0.15) 40%, rgba(0,0,0,0.8) 200%)",
                  boxShadow: `
                    0 20px 60px rgba(0, 0, 0, 0.6),
                    0 10px 30px rgba(0, 0, 0, 0.4),
                    0 0 0 1px rgba(255, 255, 255, 0.05) inset,
                    0 2px 8px rgba(255, 255, 255, 0.12)
                  `,
                  transition: "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease",
                  willChange: "transform, opacity",
                }}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
              >
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute -top-12 -left-12 w-80 h-80 bg-[#FF6B35]/25 blur-[220px]" />
                  <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#FFD700]/20 blur-[220px]" />
                </div>
                <div className="flex-1 flex flex-col justify-center relative z-10">
                  <div className="mb-4 sm:mb-6">
                    <div 
                      className="inline-flex p-4 sm:p-5 md:p-6 rounded-2xl"
                      style={{
                        backgroundColor: `rgba(${program.color}, 0.15)`,
                        border: `2px solid rgba(${program.color}, 0.3)`,
                      }}
                    >
                      <program.icon 
                        className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20"
                        style={{
                          color: `rgb(${program.color})`,
                        }}
                      />
                    </div>
                  </div>
                  <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 break-words">
                    {program.title}
                  </h3>
                  <p className="text-base sm:text-lg md:text-xl text-white/80 mb-6 sm:mb-8 leading-relaxed break-words">
                    {program.description}
                  </p>
                  <div className="flex flex-wrap gap-3 sm:gap-4 mb-6 sm:mb-8">
                    <span className="px-4 py-2 rounded-full bg-white/5 border border-white/20 text-white/90 text-sm sm:text-base">
                      {program.duration}
                    </span>
                    <span className="px-4 py-2 rounded-full bg-white/5 border border-white/20 text-white/90 text-sm sm:text-base">
                      {program.level}
                    </span>
                  </div>
                </div>
                <div className="relative z-10">
                  <Button
                    size="lg"
                    asChild
                    className="w-full sm:w-auto bg-[#FF6B35] hover:bg-[#FF8C42] text-white font-semibold px-8 py-6 text-base sm:text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,107,53,0.45)]"
                  >
                    <Link to={program.slug ? `/courses/${program.slug}` : "/courses"}>
                      Learn More →
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ReactLenis>
  );
};

export default DomainProgramsCards;

