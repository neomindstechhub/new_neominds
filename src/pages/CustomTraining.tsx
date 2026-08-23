import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Globe,
  GraduationCap,
  Building2,
  Users,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Clock,
  Award,
  MessageSquare,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SEO from "@/components/SEO";
import { getBreadcrumbSchema } from "@/lib/structuredData";
import { Breadcrumb } from "@/components/Breadcrumb";

const trainingOptions = [
  {
    icon: Globe,
    title: "For International Students",
    description:
      "Customized AI training programs designed for international students, with flexible schedules and remote learning options.",
    features: [
      "Flexible time zones",
      "Remote learning support",
      "International certification",
      "Career guidance for global markets",
      "English language support",
    ],
    color: "255,107,53",
  },
  {
    icon: GraduationCap,
    title: "For Colleges & Universities",
    description:
      "Partner with us to enhance your curriculum with industry-relevant AI courses. We provide complete course design and instructor support.",
    features: [
      "Custom curriculum design",
      "Faculty training programs",
      "Industry-aligned content",
      "Student placement support",
      "Certification programs",
    ],
    color: "255,107,53",
  },
  {
    icon: Building2,
    title: "For Corporate Teams",
    description:
      "Upskill your workforce with domain-specific AI training. We design programs tailored to your business needs and industry.",
    features: [
      "Custom course design",
      "On-site or remote training",
      "Industry-specific focus",
      "Team-based projects",
      "ROI-focused outcomes",
    ],
    color: "255,140,66",
  },
];

const benefits = [
  {
    icon: BookOpen,
    title: "Custom Curriculum",
    description: "Tailored to your specific needs, industry, and learning objectives",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Training schedules that work around your team's availability",
  },
  {
    icon: Award,
    title: "Industry Certifications",
    description: "Earn recognized certifications from AWS, Google, Microsoft, and more",
  },
  {
    icon: Users,
    title: "Expert Instructors",
    description: "Learn from working professionals with real industry experience",
  },
  {
    icon: MessageSquare,
    title: "Ongoing Support",
    description: "Continuous support and consultation even after training completion",
  },
  {
    icon: CheckCircle2,
    title: "Proven Results",
    description: "Track record of successful training programs across industries",
  },
];

const experiencePhases = [
  {
    label: "Discover",
    badge: "Week 1",
    description: "Workshop deep-dive to understand personas, tools, and business KPIs.",
  },
  {
    label: "Design",
    badge: "Week 2",
    description: "Co-create curriculum, project briefs, and assessment rubrics aligned to outcomes.",
  },
  {
    label: "Deploy",
    badge: "Week 3 →",
    description: "Live training with expert mentors, AI copilots, and white-glove learner support.",
  },
  {
    label: "Amplify",
    badge: "Always-on",
    description: "Post-training sprints, certification prep, and ROI dashboards.",
  },
];

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: "easeOut" as const },
  viewport: { once: true, amount: 0.3 },
});

const CustomTraining = () => {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Custom Training", url: "/custom-training" }
  ]);

  return (
    <>
      <SEO
        title="Corporate AI Training | Custom Programs | NeoMinds TechHub"
        description="Custom AI training for corporates and colleges. Tailored programs with hands-on projects."
        keywords="custom AI training, hands-on corporate training, real client projects, corporate AI training Hyderabad, institutional AI training, custom AI courses"
        url="/custom-training"
        structuredData={breadcrumbSchema}
      />
      <div className="min-h-screen bg-transparent pt-24 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16">
        <Breadcrumb items={[{ label: "Custom Training", href: "/custom-training" }]} />
        {/* Hero */}
        <motion.section
          {...fadeIn()}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent px-6 py-8 sm:px-12 sm:py-12 md:px-16 md:py-20 mb-16 sm:mb-20"
        >
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,107,53,0.18),_transparent_45%),radial-gradient(circle_at_bottom,_rgba(255,140,66,0.15),_transparent_45%)]" />
          <div className="space-y-6 text-center md:text-left">
            <Badge className="mx-auto md:mx-0 bg-[#FF6B35]/15 border-[#FF6B35]/30 text-[#FF6B35]">
              Bespoke AI Upskilling
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">
              Custom Training That Makes <span className="text-blue-400">Teams Unstoppable</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/80 max-w-2xl mx-auto md:mx-0">
              International cohorts, college partnerships, or corporate squads—we architect immersive experiences with
              live mentors, AI copilots, and measurable ROI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button
                size="lg"
                asChild
                className="bg-[#FF6B35] text-black hover:bg-[#FF8C42] font-semibold shadow-[0_0_30px_rgba(255,107,53,0.6)] hover:shadow-[0_0_40px_rgba(255,107,53,0.7)] transition-all duration-300"
              >
                <Link to="/contact">
                  Build My Program <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-[#FF6B35] bg-[#FF6B35]/10 text-white hover:bg-[#FF6B35]/15 hover:border-[#FF6B35] backdrop-blur"
              >
                <Link to="/courses">Explore Tracks</Link>
              </Button>
            </div>
          </div>
        </motion.section>

        {/* Training Solutions */}
        <motion.section {...fadeIn(0.1)} className="space-y-8 mt-16 sm:mt-20">
          <div className="text-center space-y-3">
            <p className="text-[#FF6B35] uppercase tracking-[0.4em] text-xs">Training Solutions</p>
            <h2 className="text-3xl sm:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">Pick Your Playground</h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Whether you're scaling internal teams or launching global cohorts, we architect trainings with measurable
              impact.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trainingOptions.map((option, index) => {
              const Icon = option.icon;
              return (
                <motion.div
                  key={option.title}
                  {...fadeIn(index * 0.1)}
                  className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent p-6 backdrop-blur group"
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle at top, rgba(${option.color},0.12), transparent 55%)`,
                    }}
                  />
                  <div className="relative space-y-4">
                    <div
                      className="inline-flex p-3 rounded-2xl border transition-all duration-300 group-hover:scale-105"
                      style={{
                        borderColor: `rgba(${option.color},0.4)`,
                        backgroundColor: `rgba(${option.color},0.12)`,
                      }}
                    >
                      <Icon className="w-6 h-6" style={{ color: `rgb(${option.color})` }} />
                    </div>
                    <CardTitle className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">{option.title}</CardTitle>
                    <CardDescription className="text-white/80">{option.description}</CardDescription>
                    <ul className="space-y-2 pt-2">
                      {option.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-white/80 text-sm">
                          <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: `rgb(${option.color})` }} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Experience Flow */}
        <motion.section {...fadeIn(0.12)} className="space-y-8 mt-16 sm:mt-20">
          <div className="text-center space-y-3">
            <p className="text-[#FF6B35] uppercase tracking-[0.4em] text-xs">Experience Design</p>
            <h2 className="text-3xl sm:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">The Training Sprint We Run</h2>
            <p className="text-white/70 max-w-3xl mx-auto">
              Agile, measurable, and ridiculously engaging. Every program sprints through these four phases.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {experiencePhases.map((phase, index) => (
              <motion.div
                key={phase.label}
                {...fadeIn(index * 0.1)}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur"
              >
                <Badge className="mb-3 bg-[#FF6B35]/15 border-[#FF6B35]/30 text-[#FF6B35]">{phase.badge}</Badge>
                <h3 className="text-xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">{phase.label}</h3>
                <p className="text-white/70 text-sm">{phase.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Benefits */}
        <motion.section {...fadeIn(0.15)} className="space-y-8 mt-16 sm:mt-20">
          <div className="text-center space-y-3">
            <p className="text-[#FF6B35] uppercase tracking-[0.4em] text-xs">Why Teams Choose Us</p>
            <h2 className="text-3xl sm:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">Pedigree Meets Playbook</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  {...fadeIn(index * 0.05)}
                  className="rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur"
                >
                  <div className="inline-flex p-3 rounded-xl bg-[#FF6B35]/10 border border-[#FF6B35]/30 mb-4">
                    <Icon className="w-5 h-5 text-[#FF6B35]" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">{benefit.title}</h3>
                  <p className="text-white/70 text-sm">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          {...fadeIn(0.2)}
          className="mt-16 sm:mt-20 relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent px-6 py-8 sm:px-10 sm:py-12 md:px-16 md:py-16"
        >
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,107,53,0.2),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(255,140,66,0.15),_transparent_40%)]" />
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">
              Ready to Craft a Training Experience That Sticks?
            </h2>
            <p className="text-white/80 text-base sm:text-lg">
              Let's design a custom learning sprint, drop in real projects, and get your teams future-ready.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
              <Button
                size="lg"
                asChild
                className="bg-[#FF6B35] text-black hover:bg-[#FF8C42] font-semibold shadow-[0_0_30px_rgba(255,107,53,0.5)] hover:shadow-[0_0_40px_rgba(255,107,53,0.7)] transition-all duration-300"
              >
                <Link to="/contact">
                  Request Custom Proposal <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-[#FF6B35] bg-[#FF6B35]/10 text-white hover:bg-[#FF6B35]/20 hover:border-[#FF6B35]"
              >
                <Link to="/contact">Schedule Consultation</Link>
              </Button>
            </div>
          </div>
        </motion.section>
      </div>
      </div>
    </>
  );
};

export default CustomTraining;

