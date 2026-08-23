import React from "react";
import { motion } from "framer-motion";
import { Users, ArrowRight, MessageSquare, PhoneCall, Sparkles, ShieldCheck, Zap, Award } from "lucide-react";

export const FinalCTABanner: React.FC = () => {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden bg-transparent">
      {/* Background Mesh Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[450px] bg-gradient-to-r from-[#FF6B35]/25 via-purple-600/15 to-amber-500/20 rounded-full blur-[170px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative rounded-3xl p-8 sm:p-12 md:p-16 bg-[#08080d] border border-white/15 shadow-[0_0_100px_rgba(255,107,53,0.2),0_0_40px_rgba(0,0,0,0.8)] backdrop-blur-2xl text-center space-y-8 overflow-hidden group hover:border-[#FF6B35]/40 transition-all duration-500"
        >
          {/* Glowing Top Ambient Beam Line */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF6B35] to-transparent opacity-80" />

          {/* Radial Watermark Accent */}
          <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-gradient-to-br from-[#FF6B35]/15 to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

          {/* Urgency Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2 rounded-full bg-[#FF6B35]/10 border border-[#FF6B35]/35 text-[#FF6B35] text-xs sm:text-sm font-semibold tracking-wider shadow-[0_0_20px_rgba(255,107,53,0.2)]"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B35] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF6B35]" />
            </span>
            <span className="font-mono uppercase">🔥 NEXT BATCH STARTING SOON — MAX 15 MEMBERS</span>
          </motion.div>

          {/* Headline */}
          <div className="space-y-4 max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-display text-white tracking-tight leading-tight">
              Ready to Build{" "}
              <span className="bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] via-amber-300 to-[#FF6B35] bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(255,107,53,0.4)]">
                200% AI Skills
              </span>{" "}
              & Crack Your Dream Role?
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-white/80 font-normal max-w-2xl mx-auto leading-relaxed">
              Work on live client projects with active production AI engineers. Book your free 1-on-1 demo session today and experience the NeoMinds difference.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLScEhR0UH4QBYOWjG8ADyqwzv10Hq1ud6f92DGhT_3Wws-uHUA/viewform?usp=dialog"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4.5 bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35] text-black rounded-2xl font-black text-base sm:text-lg tracking-wide transition-all duration-300 shadow-[0_0_35px_rgba(255,107,53,0.5)] hover:shadow-[0_0_55px_rgba(255,107,53,0.8)] hover:scale-[1.03] active:scale-[0.98]"
            >
              <Users className="w-5 h-5 text-black" />
              <span>Book Free Demo Now</span>
              <ArrowRight className="w-5 h-5 text-black" />
            </a>

            <a
              href="https://wa.me/message/66JOVUC6IVP3G1"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4.5 border border-emerald-500/35 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 hover:text-white rounded-2xl font-bold text-base transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.15)] hover:shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:scale-[1.02]"
            >
              <MessageSquare className="w-5 h-5 text-emerald-400" />
              <span>WhatsApp Counselor</span>
            </a>

            <a
              href="tel:+919515654804"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4.5 border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/30 text-white rounded-2xl font-semibold text-base transition-all duration-300 hover:scale-[1.02]"
            >
              <PhoneCall className="w-5 h-5 text-sky-400" />
              <span>+91 95156 54804</span>
            </a>
          </div>

          {/* Key Value Badges Row */}
          <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-xs text-white/70">
            <div className="flex items-center justify-center gap-2 py-1">
              <Sparkles className="w-4 h-4 text-[#FF6B35]" />
              <span>Free 1-on-1 Career Consultation</span>
            </div>
            <div className="flex items-center justify-center gap-2 py-1">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Strict 15-Student Batch Limit</span>
            </div>
            <div className="flex items-center justify-center gap-2 py-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>No Obligation Required</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTABanner;
