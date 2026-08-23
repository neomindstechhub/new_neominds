import React, { useState } from "react";
import { motion } from "framer-motion";
import { Linkedin, Sparkles, ExternalLink, ShieldCheck } from "lucide-react";

interface MentorBadge {
  id: number;
  badgeId: string;
  name: string;
  role: string;
  companyBadge: string;
  image: string;
  ropeColor: string;
  linkedin: string;
}

const MENTORS: MentorBadge[] = [
  {
    id: 1,
    badgeId: "G-NM-84901",
    name: "Mohd Abdul Khadar",
    role: "Co-Founder & AI Engineer",
    companyBadge: "NEOMINDS TECH HUB",
    image: "/images/Mohd Abdul Khadar.png",
    ropeColor: "#4285F4",
    linkedin: "https://www.linkedin.com/in/abdul-khadarrrrrr/",
  },
  {
    id: 2,
    badgeId: "G-NM-84902",
    name: "Shaik Ali Asgar",
    role: "Founder & Lead AI Engineer",
    companyBadge: "NEOMINDS TECH HUB",
    image: "/images/ali asgar.png",
    ropeColor: "#EA4335",
    linkedin: "https://www.linkedin.com/in/shaik-asgar/",
  },
  {
    id: 3,
    badgeId: "G-NM-84903",
    name: "Syeda Sidrah Fatima",
    role: "CEO & Growth Lead",
    companyBadge: "NEOMINDS TECH HUB",
    image: "/images/sidrah.jpeg",
    ropeColor: "#34A853",
    linkedin: "https://www.linkedin.com/in/syeda-sidrah-fatima-017014235/",
  },
];

const HangingCardItem: React.FC<{ mentor: MentorBadge; index: number }> = ({ mentor, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="flex flex-col items-center group w-full">
      {/* Metallic Ceiling Anchor Bracket */}
      <div className="flex flex-col items-center">
        <div className="w-10 h-3 rounded-full bg-gradient-to-r from-slate-700 via-slate-500 to-slate-800 border border-white/20 shadow-md flex items-center justify-center">
          <div className="w-2 h-1 rounded-full bg-slate-950" />
        </div>

        {/* Google Lanyard Strap */}
        <motion.div
          className="w-1 origin-top shadow-md"
          style={{
            height: 75,
            background: `linear-gradient(to bottom, #09090b, ${mentor.ropeColor})`,
          }}
          animate={
            isHovered
              ? { rotate: [0, -2.5, 2.5, -1, 0] }
              : { rotate: [0.6, -0.6, 0.6] }
          }
          transition={
            isHovered
              ? { duration: 0.8, ease: "easeOut" }
              : { duration: 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.4 }
          }
        />

        {/* Google Metallic Badge Clip */}
        <div className="w-7 h-4.5 rounded-md bg-gradient-to-b from-slate-300 via-slate-100 to-slate-400 border border-white/40 shadow-md flex items-center justify-center z-20 -mt-1">
          <div className="w-2 h-1.5 rounded-full bg-slate-950 border border-white/20" />
        </div>
      </div>

      {/* Google Employee Access Badge */}
      <motion.div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="w-full max-w-[340px] origin-top -mt-1 perspective-1000"
        animate={
          isHovered
            ? { rotateZ: [0, -1.8, 1.8, -0.8, 0], y: [-2, 2, 0] }
            : { rotateZ: [0.5, -0.5, 0.5] }
        }
        transition={
          isHovered
            ? { duration: 0.7, ease: "easeOut" }
            : { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 }
        }
      >
        <div
          className={`relative rounded-3xl bg-white text-slate-900 border border-slate-200 shadow-[0_25px_55px_rgba(0,0,0,0.65)] transition-all duration-300 overflow-hidden flex flex-col justify-between min-h-[510px] ${
            isHovered ? "shadow-[0_30px_65px_rgba(66,133,244,0.35)] scale-[1.01]" : ""
          }`}
        >
          {/* Google 4-Color Accent Header Strip */}
          <div className="h-2.5 w-full flex shrink-0">
            <span className="w-1/4 h-full bg-[#4285F4]" />
            <span className="w-1/4 h-full bg-[#EA4335]" />
            <span className="w-1/4 h-full bg-[#FBBC05]" />
            <span className="w-1/4 h-full bg-[#34A853]" />
          </div>

          {/* Lanyard Cutout Slot Bar */}
          <div className="px-5 pt-3 flex items-center justify-between shrink-0">
            <div className="w-9 h-2.5 rounded-full bg-slate-200 border border-slate-300 shadow-inner mx-auto" />
          </div>

          {/* Card Top Brand Header */}
          <div className="px-5 pt-2 pb-1.5 flex items-center justify-between border-b border-slate-100 shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-black tracking-widest text-slate-900 uppercase font-mono">
                NEOMINDS <span className="text-[#4285F4]">TECH HUB</span>
              </span>
            </div>
            <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded border border-slate-200">
              {mentor.badgeId}
            </span>
          </div>

          {/* Card Main Body */}
          <div className="p-5 flex flex-col items-center text-center space-y-3 flex-1 justify-center">
            
            {/* High-Resolution Large ID Photo Frame */}
            <div className="relative">
              <div className="w-40 h-44 sm:w-44 sm:h-48 rounded-2xl overflow-hidden bg-slate-100 border-2 border-slate-200 shadow-lg">
                <img
                  src={encodeURI(mentor.image)}
                  alt={mentor.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/images/only-logo.png";
                  }}
                />
              </div>

              {/* Verified Badge Icon */}
              <div className="absolute -bottom-2 -right-2 p-1.5 rounded-full bg-white border border-slate-200 shadow-md text-[#34A853]">
                <ShieldCheck className="w-4 h-4" />
              </div>
            </div>

            {/* Name, Official Role & Highlighted Company Tag */}
            <div className="space-y-1 pt-1">
              <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                {mentor.name}
              </h3>
              <p className="text-xs sm:text-sm font-bold text-[#4285F4]">
                {mentor.role}
              </p>

              {/* Highlighted Company Badge for All Cards */}
              <div className="pt-1">
                <span className="inline-block text-[10px] font-mono font-bold tracking-wider px-3 py-1 rounded-md bg-slate-900 text-white shadow-sm">
                  {mentor.companyBadge}
                </span>
              </div>
            </div>
          </div>

          {/* ID Card Footer: LinkedIn Connect Button */}
          <div className="px-5 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-center shrink-0">
            <a
              href={mentor.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#0A66C2] hover:bg-[#084e96] text-white font-bold text-xs tracking-wide transition-all shadow-md hover:shadow-lg"
            >
              <Linkedin className="w-4 h-4" />
              <span>Connect on LinkedIn</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const MentorsShowcase: React.FC = () => {
  return (
    <section className="relative py-20 sm:py-24 md:py-28 overflow-hidden bg-transparent">
      {/* Background Radial Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[750px] h-[450px] bg-[#4285F4]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#4285F4]/30 bg-[#4285F4]/10 text-[#4285F4] text-xs sm:text-sm font-semibold tracking-wide uppercase shadow-sm"
          >
            <Sparkles className="w-4 h-4" />
            <span>ACTIVE AI ENGINEERS, NOT JUST TEACHERS</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-display text-white tracking-tight"
          >
            Guided by <span className="text-gradient-aurora">Industry Mentors</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-white/60 max-w-2xl mx-auto"
          >
            Learn directly from active AI engineers and product leaders building real systems right now.
          </motion.p>
        </div>

        {/* Google Employee Access Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-8 pt-4">
          {MENTORS.map((mentor, index) => (
            <HangingCardItem key={mentor.id} mentor={mentor} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MentorsShowcase;
