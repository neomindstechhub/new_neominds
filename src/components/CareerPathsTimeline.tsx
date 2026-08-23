import React from "react";
import { Timeline } from "@/components/ui/timeline";
import {
  CheckCircle2, PlayCircle, BookOpen, Code, Award, Briefcase,
  Clock, CreditCard, Calendar, Users, Cpu, Brain, BarChart2,
  Star, Globe, TrendingUp, Zap, Target, MessageSquare, FileText, Layers
} from "lucide-react";

interface MiniCardProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  sub: string;
  accent: string;
  accentRgb: string;
}

const MiniCard = ({ icon: Icon, title, sub, accent, accentRgb }: MiniCardProps) => (
  <div
    className="flex flex-col gap-2.5 p-4 rounded-xl border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-200 group"
    style={{ borderColor: `rgba(${accentRgb},0.12)` }}
  >
    <div
      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200 group-hover:scale-110"
      style={{
        background: `rgba(${accentRgb},0.1)`,
        border: `1px solid rgba(${accentRgb},0.25)`,
      }}
    >
      <Icon className="w-4 h-4" style={{ color: accent }} />
    </div>
    <div>
      <p className="text-white text-xs md:text-sm font-semibold leading-tight">{title}</p>
      <p className="text-white/35 text-[11px] mt-0.5">{sub}</p>
    </div>
  </div>
);

interface StageCardProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  checks: string[];
  miniCards: { icon: React.ComponentType<{ className?: string }>; title: string; sub: string }[];
  accent: string;
  accentRgb: string;
  step: number;
}

const StageCard = ({ icon: Icon, title, description, checks, miniCards, accent, accentRgb, step }: StageCardProps) => (
  <div className="relative overflow-hidden rounded-2xl border bg-[#08080d] p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
    style={{ borderColor: `rgba(${accentRgb},0.18)` }}
  >
    {/* Top accent line */}
    <div
      className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
      style={{ background: `linear-gradient(90deg, transparent 0%, ${accent} 40%, ${accent} 60%, transparent 100%)` }}
    />
    {/* Ambient corner glow */}
    <div
      className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-[70px] pointer-events-none opacity-60"
      style={{ background: `rgba(${accentRgb},0.12)` }}
    />

    {/* Step number */}
    <div
      className="absolute top-5 right-6 text-[11px] font-black font-mono tracking-widest opacity-25 select-none"
      style={{ color: accent }}
    >
      0{step}
    </div>

    {/* Icon + heading */}
    <div className="flex items-center gap-4 mb-5 relative z-10">
      <div
        className="p-3 rounded-xl flex-shrink-0"
        style={{
          background: `rgba(${accentRgb},0.12)`,
          border: `1px solid rgba(${accentRgb},0.3)`,
          boxShadow: `0 0 20px rgba(${accentRgb},0.18)`,
        }}
      >
        <Icon className="w-6 h-6" style={{ color: accent }} />
      </div>
      <p className="text-base md:text-lg font-bold text-white leading-tight">{title}</p>
    </div>

    {/* Description */}
    <p className="text-white/50 text-sm leading-relaxed mb-6 relative z-10">{description}</p>

    {/* Checklist */}
    {checks.length > 0 && (
      <div className="mb-6 space-y-2.5 relative z-10">
        {checks.map((item) => (
          <div key={item} className="flex items-center gap-3 text-sm text-white/75">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: accent }} />
            <span>{item}</span>
          </div>
        ))}
      </div>
    )}

    {/* Mini cards 2×2 */}
    <div className="grid grid-cols-2 gap-3 relative z-10">
      {miniCards.map((c) => (
        <MiniCard key={c.title} icon={c.icon} title={c.title} sub={c.sub} accent={accent} accentRgb={accentRgb} />
      ))}
    </div>
  </div>
);

export default function CareerPathsTimeline() {
  const data = [
    {
      title: "Apply",
      content: (
        <StageCard
          step={1}
          accent="#60a5fa"
          accentRgb="96,165,250"
          icon={PlayCircle}
          title="Start Your Career Journey"
          description="Choose your domain — Healthcare, E-commerce, Banking, Education, or Marketing. Each program is designed for real industry roles that companies actually hire for."
          checks={[]}
          miniCards={[
            { icon: MessageSquare, title: "Free Consultation", sub: "No commitment" },
            { icon: Zap, title: "Easy Enrollment", sub: "Quick process" },
            { icon: Calendar, title: "Flexible Batches", sub: "Your schedule" },
            { icon: CreditCard, title: "EMI Options", sub: "Pay monthly" },
          ]}
        />
      ),
    },
    {
      title: "Learn",
      content: (
        <StageCard
          step={2}
          accent="#a78bfa"
          accentRgb="167,139,250"
          icon={BookOpen}
          title="Master Industry-Current Skills"
          description="Learn from active AI engineers in a real corporate environment. No outdated theory — just skills companies actually need right now."
          checks={[
            "Industry-Current Curriculum (Updated Monthly)",
            "Active AI Engineers as Trainers",
            "Real Corporate Workspace Experience",
            "Domain-Specific Deep Dives",
            "Small Batches (Max 15 Students)",
          ]}
          miniCards={[
            { icon: Layers, title: "Hands-on Labs", sub: "Real practice" },
            { icon: Users, title: "Live Sessions", sub: "Interactive" },
            { icon: Brain, title: "Recorded Content", sub: "Learn anytime" },
            { icon: MessageSquare, title: "Doubt Sessions", sub: "Get answers" },
          ]}
        />
      ),
    },
    {
      title: "Build",
      content: (
        <StageCard
          step={3}
          accent="#FF6B35"
          accentRgb="255,107,53"
          icon={Code}
          title="Build Real Projects. Real Impact."
          description="Work on live client projects in real conference rooms. No dummy datasets. This is where you build a portfolio that actually gets you hired."
          checks={[
            "Live Client Projects with Real Deadlines",
            "Real Corporate Environment & Workflows",
            "Direct Client Interactions & Feedback",
            "Industry-Standard Tools & Practices",
            "Portfolio That Gets Interviews",
          ]}
          miniCards={[
            { icon: Target, title: "Healthcare AI", sub: "Apollo, AIIMS" },
            { icon: BarChart2, title: "E-commerce AI", sub: "Flipkart, Amazon" },
            { icon: TrendingUp, title: "Banking AI", sub: "HDFC, ICICI" },
            { icon: Globe, title: "More Domains", sub: "Education, Marketing" },
          ]}
        />
      ),
    },
    {
      title: "Get Certified",
      content: (
        <StageCard
          step={4}
          accent="#fbbf24"
          accentRgb="251,191,36"
          icon={Award}
          title="Earn Certifications That Matter"
          description="Get industry-recognized certifications from AWS, Microsoft, Google, IBM, and NVIDIA. These aren't just certificates — they're proof you can do the job."
          checks={[
            "AWS Certified Machine Learning & AI",
            "Microsoft Azure AI Engineer",
            "Google Cloud ML Engineer",
            "IBM AI Engineering Professional",
            "NVIDIA DLI Certifications",
          ]}
          miniCards={[
            { icon: Star, title: "Industry Validated", sub: "Real credentials" },
            { icon: FileText, title: "Resume Boost", sub: "Stand out" },
            { icon: Globe, title: "Global Recognition", sub: "Worldwide value" },
            { icon: Zap, title: "Career Advantage", sub: "Get hired faster" },
          ]}
        />
      ),
    },
    {
      title: "Get Placed",
      content: (
        <StageCard
          step={5}
          accent="#34d399"
          accentRgb="52,211,153"
          icon={Briefcase}
          title="Land Your Dream AI Role"
          description="We don't stop until you're industry-ready. Build 200% skills with 100% career guidance. Resume building, mock interviews, company connections — we're with you every step."
          checks={[
            "100% Placement Guidance",
            "Build 200% Skills",
            "Direct Company Tie-ups & Referrals",
            "Resume Building & LinkedIn Optimization",
            "Mock Interviews with Real Hiring Managers",
          ]}
          miniCards={[
            { icon: MessageSquare, title: "Interview Prep", sub: "Ace every round" },
            { icon: Users, title: "Job Referrals", sub: "Skip the queue" },
            { icon: Target, title: "Career Coaching", sub: "Personal mentor" },
            { icon: Globe, title: "Network Access", sub: "Industry connections" },
          ]}
        />
      ),
    },
  ];

  return (
    <div className="relative w-full overflow-clip">
      <Timeline data={data} title={undefined} description={undefined} />
    </div>
  );
}
