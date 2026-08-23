"use client";
import React from "react";
import { Timeline } from "@/components/ui/timeline";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { CheckCircle2, PlayCircle, BookOpen, Code, Award, Briefcase } from "lucide-react";

export default function CareerPathsTimeline() {
  const data = [
    {
      title: "Apply",
      content: (
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFD700] rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
          <div className="relative bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md rounded-2xl border border-white/10 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-br from-[#FF6B35] to-[#FF8C42]">
                <PlayCircle className="w-6 h-6 text-white" />
              </div>
              <p className="text-base md:text-lg font-semibold text-white">
                Start Your Career Journey
              </p>
            </div>
            <p className="mb-8 text-sm md:text-base font-normal text-white/80 leading-relaxed">
              Choose your domain—Healthcare, E-commerce, Banking, Education, or Marketing. Each program is designed for real industry roles that companies actually hire for.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <CardSpotlight className="h-24 w-full md:h-32 lg:h-40 flex flex-col items-center justify-center p-4 md:p-6 border border-[#FF6B35]/20 bg-gradient-to-br from-[#FF6B35]/10 to-transparent hover:border-[#FF6B35]/40 transition-all">
                <span className="text-white text-xs md:text-sm font-semibold relative z-20 text-center">Free Consultation</span>
                <span className="text-[#FF6B35] text-xs mt-1 relative z-20">No commitment</span>
              </CardSpotlight>
              <CardSpotlight className="h-24 w-full md:h-32 lg:h-40 flex flex-col items-center justify-center p-4 md:p-6 border border-[#FF6B35]/20 bg-gradient-to-br from-[#FF6B35]/10 to-transparent hover:border-[#FF6B35]/40 transition-all">
                <span className="text-white text-xs md:text-sm font-semibold relative z-20 text-center">Easy Enrollment</span>
                <span className="text-[#FF6B35] text-xs mt-1 relative z-20">Quick process</span>
              </CardSpotlight>
              <CardSpotlight className="h-24 w-full md:h-32 lg:h-40 flex flex-col items-center justify-center p-4 md:p-6 border border-[#FF6B35]/20 bg-gradient-to-br from-[#FF6B35]/10 to-transparent hover:border-[#FF6B35]/40 transition-all">
                <span className="text-white text-xs md:text-sm font-semibold relative z-20 text-center">Flexible Batches</span>
                <span className="text-[#FF6B35] text-xs mt-1 relative z-20">Your schedule</span>
              </CardSpotlight>
              <CardSpotlight className="h-24 w-full md:h-32 lg:h-40 flex flex-col items-center justify-center p-4 md:p-6 border border-[#FF6B35]/20 bg-gradient-to-br from-[#FF6B35]/10 to-transparent hover:border-[#FF6B35]/40 transition-all">
                <span className="text-white text-xs md:text-sm font-semibold relative z-20 text-center">EMI Options</span>
                <span className="text-[#FF6B35] text-xs mt-1 relative z-20">Pay monthly</span>
              </CardSpotlight>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Learn",
      content: (
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFD700] rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
          <div className="relative bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md rounded-2xl border border-white/10 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-br from-[#FF6B35] to-[#FF8C42]">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <p className="text-base md:text-lg font-semibold text-white">
                Master Industry-Current Skills
              </p>
            </div>
            <p className="mb-8 text-sm md:text-base font-normal text-white/80 leading-relaxed">
              Learn from active AI engineers in a real corporate environment. No outdated theory—just skills companies actually need right now.
            </p>
            <div className="mb-8 space-y-3">
              <div className="flex items-center gap-3 text-sm md:text-base text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                <span>Industry-Current Curriculum (Updated Monthly)</span>
              </div>
              <div className="flex items-center gap-3 text-sm md:text-base text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                <span>Active AI Engineers as Trainers</span>
              </div>
              <div className="flex items-center gap-3 text-sm md:text-base text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                <span>Real Corporate Workspace Experience</span>
              </div>
              <div className="flex items-center gap-3 text-sm md:text-base text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                <span>Domain-Specific Deep Dives</span>
              </div>
              <div className="flex items-center gap-3 text-sm md:text-base text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                <span>Small Batches (Max 15 Students)</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <CardSpotlight className="h-24 w-full md:h-32 lg:h-40 flex flex-col items-center justify-center p-4 md:p-6 border border-[#FF6B35]/20 bg-gradient-to-br from-[#FF6B35]/10 to-transparent hover:border-[#FF6B35]/40 transition-all">
                <span className="text-white text-xs md:text-sm font-semibold relative z-20 text-center">Hands-on Labs</span>
                <span className="text-[#FF6B35] text-xs mt-1 relative z-20">Real practice</span>
              </CardSpotlight>
              <CardSpotlight className="h-24 w-full md:h-32 lg:h-40 flex flex-col items-center justify-center p-4 md:p-6 border border-[#FF6B35]/20 bg-gradient-to-br from-[#FF6B35]/10 to-transparent hover:border-[#FF6B35]/40 transition-all">
                <span className="text-white text-xs md:text-sm font-semibold relative z-20 text-center">Live Sessions</span>
                <span className="text-[#FF6B35] text-xs mt-1 relative z-20">Interactive</span>
              </CardSpotlight>
              <CardSpotlight className="h-24 w-full md:h-32 lg:h-40 flex flex-col items-center justify-center p-4 md:p-6 border border-[#FF6B35]/20 bg-gradient-to-br from-[#FF6B35]/10 to-transparent hover:border-[#FF6B35]/40 transition-all">
                <span className="text-white text-xs md:text-sm font-semibold relative z-20 text-center">Recorded Content</span>
                <span className="text-[#FF6B35] text-xs mt-1 relative z-20">Learn anytime</span>
              </CardSpotlight>
              <CardSpotlight className="h-24 w-full md:h-32 lg:h-40 flex flex-col items-center justify-center p-4 md:p-6 border border-[#FF6B35]/20 bg-gradient-to-br from-[#FF6B35]/10 to-transparent hover:border-[#FF6B35]/40 transition-all">
                <span className="text-white text-xs md:text-sm font-semibold relative z-20 text-center">Doubt Sessions</span>
                <span className="text-[#FF6B35] text-xs mt-1 relative z-20">Get answers</span>
              </CardSpotlight>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Build",
      content: (
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFD700] rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
          <div className="relative bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md rounded-2xl border border-white/10 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-br from-[#FF6B35] to-[#FF8C42]">
                <Code className="w-6 h-6 text-white" />
              </div>
              <p className="text-base md:text-lg font-semibold text-white">
                Build Real Projects. Real Impact.
              </p>
            </div>
            <p className="mb-8 text-sm md:text-base font-normal text-white/80 leading-relaxed">
              Work on live client projects in real conference rooms. No dummy datasets. This is where you build a portfolio that actually gets you hired.
            </p>
            <div className="mb-8 space-y-3">
              <div className="flex items-center gap-3 text-sm md:text-base text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                <span>Live Client Projects with Real Deadlines</span>
              </div>
              <div className="flex items-center gap-3 text-sm md:text-base text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                <span>Real Corporate Environment & Workflows</span>
              </div>
              <div className="flex items-center gap-3 text-sm md:text-base text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                <span>Direct Client Interactions & Feedback</span>
              </div>
              <div className="flex items-center gap-3 text-sm md:text-base text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                <span>Industry-Standard Tools & Practices</span>
              </div>
              <div className="flex items-center gap-3 text-sm md:text-base text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                <span>Portfolio That Gets Interviews</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <CardSpotlight className="h-24 w-full md:h-32 lg:h-40 flex flex-col items-center justify-center p-4 md:p-6 border border-[#FF6B35]/20 bg-gradient-to-br from-[#FF6B35]/10 to-transparent hover:border-[#FF6B35]/40 transition-all">
                <span className="text-white text-xs md:text-sm font-semibold relative z-20 text-center">Healthcare AI</span>
                <span className="text-[#FF6B35] text-xs mt-1 relative z-20">Apollo, AIIMS</span>
              </CardSpotlight>
              <CardSpotlight className="h-24 w-full md:h-32 lg:h-40 flex flex-col items-center justify-center p-4 md:p-6 border border-[#FF6B35]/20 bg-gradient-to-br from-[#FF6B35]/10 to-transparent hover:border-[#FF6B35]/40 transition-all">
                <span className="text-white text-xs md:text-sm font-semibold relative z-20 text-center">E-commerce AI</span>
                <span className="text-[#FF6B35] text-xs mt-1 relative z-20">Flipkart, Amazon</span>
              </CardSpotlight>
              <CardSpotlight className="h-24 w-full md:h-32 lg:h-40 flex flex-col items-center justify-center p-4 md:p-6 border border-[#FF6B35]/20 bg-gradient-to-br from-[#FF6B35]/10 to-transparent hover:border-[#FF6B35]/40 transition-all">
                <span className="text-white text-xs md:text-sm font-semibold relative z-20 text-center">Banking AI</span>
                <span className="text-[#FF6B35] text-xs mt-1 relative z-20">HDFC, ICICI</span>
              </CardSpotlight>
              <CardSpotlight className="h-24 w-full md:h-32 lg:h-40 flex flex-col items-center justify-center p-4 md:p-6 border border-[#FF6B35]/20 bg-gradient-to-br from-[#FF6B35]/10 to-transparent hover:border-[#FF6B35]/40 transition-all">
                <span className="text-white text-xs md:text-sm font-semibold relative z-20 text-center">More Domains</span>
                <span className="text-[#FF6B35] text-xs mt-1 relative z-20">Education, Marketing</span>
              </CardSpotlight>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Get Certified",
      content: (
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFD700] rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
          <div className="relative bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md rounded-2xl border border-white/10 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-br from-[#FF6B35] to-[#FF8C42]">
                <Award className="w-6 h-6 text-white" />
              </div>
              <p className="text-base md:text-lg font-semibold text-white">
                Earn Certifications That Matter
              </p>
            </div>
            <p className="mb-8 text-sm md:text-base font-normal text-white/80 leading-relaxed">
              Get industry-recognized certifications from AWS, Microsoft, Google, IBM, and Stanford. These aren't just certificates—they're proof you can do the job.
            </p>
            <div className="mb-8 space-y-3">
              <div className="flex items-center gap-3 text-sm md:text-base text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                <span>AWS Certified Machine Learning & AI</span>
              </div>
              <div className="flex items-center gap-3 text-sm md:text-base text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                <span>Microsoft Azure AI Engineer</span>
              </div>
              <div className="flex items-center gap-3 text-sm md:text-base text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                <span>Google Cloud ML Engineer</span>
              </div>
              <div className="flex items-center gap-3 text-sm md:text-base text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                <span>IBM AI Engineering Professional</span>
              </div>
              <div className="flex items-center gap-3 text-sm md:text-base text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                <span>Stanford AI Course Certificates</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <CardSpotlight className="h-24 w-full md:h-32 lg:h-40 flex flex-col items-center justify-center p-4 md:p-6 border border-[#FF6B35]/20 bg-gradient-to-br from-[#FF6B35]/10 to-transparent hover:border-[#FF6B35]/40 transition-all">
                <span className="text-white text-xs md:text-sm font-semibold relative z-20 text-center">Industry Validated</span>
                <span className="text-[#FF6B35] text-xs mt-1 relative z-20">Real credentials</span>
              </CardSpotlight>
              <CardSpotlight className="h-24 w-full md:h-32 lg:h-40 flex flex-col items-center justify-center p-4 md:p-6 border border-[#FF6B35]/20 bg-gradient-to-br from-[#FF6B35]/10 to-transparent hover:border-[#FF6B35]/40 transition-all">
                <span className="text-white text-xs md:text-sm font-semibold relative z-20 text-center">Resume Boost</span>
                <span className="text-[#FF6B35] text-xs mt-1 relative z-20">Stand out</span>
              </CardSpotlight>
              <CardSpotlight className="h-24 w-full md:h-32 lg:h-40 flex flex-col items-center justify-center p-4 md:p-6 border border-[#FF6B35]/20 bg-gradient-to-br from-[#FF6B35]/10 to-transparent hover:border-[#FF6B35]/40 transition-all">
                <span className="text-white text-xs md:text-sm font-semibold relative z-20 text-center">Global Recognition</span>
                <span className="text-[#FF6B35] text-xs mt-1 relative z-20">Worldwide value</span>
              </CardSpotlight>
              <CardSpotlight className="h-24 w-full md:h-32 lg:h-40 flex flex-col items-center justify-center p-4 md:p-6 border border-[#FF6B35]/20 bg-gradient-to-br from-[#FF6B35]/10 to-transparent hover:border-[#FF6B35]/40 transition-all">
                <span className="text-white text-xs md:text-sm font-semibold relative z-20 text-center">Career Advantage</span>
                <span className="text-[#FF6B35] text-xs mt-1 relative z-20">Get hired faster</span>
              </CardSpotlight>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Get Placed",
      content: (
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFD700] rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
          <div className="relative bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md rounded-2xl border border-white/10 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-br from-[#FF6B35] to-[#FF8C42]">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <p className="text-base md:text-lg font-semibold text-white">
                Land Your Dream AI Role
              </p>
            </div>
            <p className="mb-8 text-sm md:text-base font-normal text-white/80 leading-relaxed">
              We don't stop until you're hired. 73% placement success rate with 100% placement guidance. Resume building, mock interviews, company connections—we're with you every step.
            </p>
            <div className="mb-8 space-y-3">
              <div className="flex items-center gap-3 text-sm md:text-base text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                <span>100% Placement Guidance (We Don't Stop)</span>
              </div>
              <div className="flex items-center gap-3 text-sm md:text-base text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                <span>73% Placement Success Rate</span>
              </div>
              <div className="flex items-center gap-3 text-sm md:text-base text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                <span>Direct Company Tie-ups & Referrals</span>
              </div>
              <div className="flex items-center gap-3 text-sm md:text-base text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                <span>Resume Building & LinkedIn Optimization</span>
              </div>
              <div className="flex items-center gap-3 text-sm md:text-base text-white/90">
                <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                <span>Mock Interviews with Real Hiring Managers</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <CardSpotlight className="h-24 w-full md:h-32 lg:h-40 flex flex-col items-center justify-center p-4 md:p-6 border border-[#FF6B35]/20 bg-gradient-to-br from-[#FF6B35]/10 to-transparent hover:border-[#FF6B35]/40 transition-all">
                <span className="text-white text-xs md:text-sm font-semibold relative z-20 text-center">Interview Prep</span>
                <span className="text-[#FF6B35] text-xs mt-1 relative z-20">Ace every round</span>
              </CardSpotlight>
              <CardSpotlight className="h-24 w-full md:h-32 lg:h-40 flex flex-col items-center justify-center p-4 md:p-6 border border-[#FF6B35]/20 bg-gradient-to-br from-[#FF6B35]/10 to-transparent hover:border-[#FF6B35]/40 transition-all">
                <span className="text-white text-xs md:text-sm font-semibold relative z-20 text-center">Job Referrals</span>
                <span className="text-[#FF6B35] text-xs mt-1 relative z-20">Skip the queue</span>
              </CardSpotlight>
              <CardSpotlight className="h-24 w-full md:h-32 lg:h-40 flex flex-col items-center justify-center p-4 md:p-6 border border-[#FF6B35]/20 bg-gradient-to-br from-[#FF6B35]/10 to-transparent hover:border-[#FF6B35]/40 transition-all">
                <span className="text-white text-xs md:text-sm font-semibold relative z-20 text-center">Career Coaching</span>
                <span className="text-[#FF6B35] text-xs mt-1 relative z-20">Personal mentor</span>
              </CardSpotlight>
              <CardSpotlight className="h-24 w-full md:h-32 lg:h-40 flex flex-col items-center justify-center p-4 md:p-6 border border-[#FF6B35]/20 bg-gradient-to-br from-[#FF6B35]/10 to-transparent hover:border-[#FF6B35]/40 transition-all">
                <span className="text-white text-xs md:text-sm font-semibold relative z-20 text-center">Network Access</span>
                <span className="text-[#FF6B35] text-xs mt-1 relative z-20">Industry connections</span>
              </CardSpotlight>
            </div>
          </div>
        </div>
      ),
    },
  ];
  return (
    <div className="relative w-full overflow-clip">
      <Timeline data={data} title={undefined} description={undefined} />
    </div>
  );
}

