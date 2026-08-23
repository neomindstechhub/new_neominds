import DomainProgramsCards from "@/components/DomainProgramsCards";
import ScrollWords from "@/components/ScrollWords";
import LiveProjectsShowcase from "@/components/LiveProjectsShowcase";
import StudentSuccessCarousel from "@/components/StudentSuccessCarousel";
import TechnologyStack from "@/components/TechnologyStack";
import SkillsParallax from "@/components/SkillsParallax";
import ProblemStatement from "@/components/ProblemStatement";
import NeoMindsDifference from "@/components/NeoMindsDifference";
import IndustryPartnerships from "@/components/IndustryPartnerships";
import SuccessMetrics from "@/components/SuccessMetrics";
import ScrollReveal from "@/components/ScrollReveal";
import ScrollRevealItem from "@/components/ScrollRevealItem";
import { HeroTechVisual } from "@/components/HeroTechVisual";
import { AnimatedTypography } from "@/components/AnimatedTypography";
import TextType from "@/components/TextType";
import SEO from "@/components/SEO";
import { getOrganizationSchema, getLocalBusinessSchema, getWebSiteSchema } from "@/lib/structuredData";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

const Index = () => {
  const coursesHeaderRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    const coursesHeader = coursesHeaderRef.current;
    if (coursesHeader) {
      const courseCtx = gsap.context(() => {
        gsap.fromTo(
          coursesHeader,
          {
            opacity: 0,
            y: 50,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: coursesHeader,
              start: "top 80%",
              end: "top 50%",
              scrub: 1,
            },
          }
        );
      }, coursesHeader);

      return () => {
        courseCtx.revert();
        ScrollTrigger.getAll().forEach((trigger) => {
          if (trigger.vars?.trigger === coursesHeaderRef.current) {
            trigger.kill();
          }
        });
      };
    }
  });
  const organizationSchema = getOrganizationSchema();
  const websiteSchema = getWebSiteSchema();
  const localBusinessSchema = getLocalBusinessSchema();

  return (
    <>
      <SEO
        title="AI Bootcamp India | Hands-on Training | neominds TechHub"
        description="India's first AI bootcamp with hands-on training using real client projects. 73% placement rate. Learn AI, ML, Data Science with industry experts."
        keywords="AI bootcamp India, hands-on AI training, real client projects, AI courses Hyderabad, machine learning bootcamp, neominds TechHub, data science course"
        url="/"
        structuredData={[organizationSchema, websiteSchema, localBusinessSchema]}
      />
      <div className="min-h-screen bg-transparent pt-24 sm:pt-28 md:pt-32 lg:pt-36 overflow-x-hidden relative">
      {/* Hero Section - Typography Focused */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-0 pb-20">
        {/* Subtle Animated Background */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute -left-32 top-20 w-96 h-96 bg-[#FF6B35]/20 blur-[180px] rounded-full"
            style={{ position: 'absolute' }}
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute right-0 bottom-12 w-96 h-96 bg-[#FF8C42]/15 blur-[200px] rounded-full"
            style={{ position: 'absolute' }}
            animate={{
              x: [0, -80, 0],
              y: [0, -60, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-white/3 via-transparent to-transparent" />
        </div>

        {/* Main Content - Centered Typography */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 md:px-8 w-full -mt-16 sm:-mt-20 md:-mt-24 lg:-mt-28 xl:-mt-32">
          <div className="flex flex-col items-center justify-center text-center space-y-6 sm:space-y-8 lg:space-y-10">
            
            {/* Animated Typography Headline */}
            <div className="space-y-3 sm:space-y-4 w-full px-2">
              <h1 className="sr-only">India's First AI-Focused Bootcamp - Hands-on AI Training with Real Client Projects</h1>
              <AnimatedTypography
                text="India's First AI-Focused Bootcamp"
                delay={0}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold break-words"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 min-h-[1.2em] px-2">
                <TextType
                  text={[
                    "Hands-on Training on AI with Real Client Dealing.",
                    "Bridging the Gap Between You and Industry-Required AI Skills.",
                    "A Community of Tech Enthusiasts Learning Together.",
                    "Master AI Skills That Companies Actually Need.",
                    "Work on Real Client Projects. Real Deadlines. Real Impact.",
                    "From Zero to Industry-Ready AI Professional.",
                    "Where Tech Passion Meets Industry Reality."
                  ]}
                  typingSpeed={75}
                  pauseDuration={1500}
                  deletingSpeed={50}
                  showCursor={true}
                  cursorCharacter="|"
                  initialDelay={800}
                  loop={true}
                  gradient={true}
                  className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold break-words"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Partnerships Section */}
      <IndustryPartnerships />

      {/* Problem Statement Section */}
      <ProblemStatement />

      {/* The neominds Difference Section */}
      <NeoMindsDifference />

      <div id="domain-programs" className="pt-24 sm:pt-28 md:pt-32 pb-8 sm:pb-12 md:pb-16 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="text-center space-y-4 mb-12 sm:mb-16 md:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35] break-words">AI Programs That Get You Hired</h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4 break-words">
              <strong className="text-white">Hands-on Training with Real Client Projects</strong> - Work with real clients, real deadlines, and create real impact. Gain client dealing experience and professional communication skills. No generic courses. 73% placement rate. Build industry-ready skills that companies actually need.
            </p>
          </div>
        </div>
        <div className="flex justify-center items-center">
          <DomainProgramsCards />
        </div>
      </div>

      {/* Spacer retains scroll sequence but now has visual guidance */}
      <div
        className="relative h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh]"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 opacity-70 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(255,107,53,0.05), transparent 40%), radial-gradient(circle at 80% 60%, rgba(255,165,0,0.05), transparent 45%)",
          }}
        />
        <div className="absolute inset-0 border-t border-b border-white/5 pointer-events-none" />
        <div className="sticky top-28 flex flex-col items-center gap-4 text-white/60 uppercase tracking-[0.45em] text-[0.65rem]">
          <div className="flex flex-col items-center gap-3">
            <span>Keep Scrolling</span>
            <div className="h-24 w-px bg-gradient-to-b from-transparent via-white/60 to-transparent" />
            <span className="tracking-[0.3em] text-white/40 text-[0.55rem]">
              Next: Where AI Learning Meets Industry Reality
            </span>
          </div>
        </div>
      </div>

      <ScrollWords />

      <div id="technology-stack" className="py-8 sm:py-12 md:py-16 relative" style={{ zIndex: 10 }}>
        <TechnologyStack />
      </div>

      {/* Spacer to ensure proper separation after TechnologyStack unpins */}
      <div className="h-[10vh]" aria-hidden="true"></div>

      <div id="skills-parallax" className="relative" style={{ zIndex: 1 }}>
        <SkillsParallax />
      </div>

      {/* Success Metrics Section */}
      <SuccessMetrics />

      <div id="live-projects" className="pt-0 pb-8 sm:pt-2 sm:pb-12 md:py-16 relative" style={{ zIndex: 1 }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div ref={coursesHeaderRef} className="text-center space-y-4 mb-8 sm:mb-10 md:mb-12" style={{ opacity: 0 }}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35]">
              Real Projects. Real Clients. Real Impact.
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
              See what our students are building. Not tutorials. Not demos. Actual projects that solve real problems.
            </p>
          </div>
        </div>
        <LiveProjectsShowcase />
      </div>


      {/* Hidden for now */}
      {/* <div id="success-stories" className="py-8 sm:py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="text-center space-y-4 mb-8 sm:mb-10 md:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35]">Where Our Students Land</h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
              Real students. Real companies. Real salaries. See where our graduates are building their AI careers right now.
            </p>
          </div>
        </div>
        <StudentSuccessCarousel />
      </div> */}
      </div>
    </>
  );
};

export default Index;
