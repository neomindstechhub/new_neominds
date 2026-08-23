import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, ExternalLink, Globe, ShieldCheck, RefreshCw, MousePointerClick } from "lucide-react";

export const ClientProjects3D: React.FC = () => {
  const [iframeKey, setIframeKey] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const portfolioUrl = "https://portfolio.neomindstechhub.com";

  const handleRefresh = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLoading(true);
    setIframeKey((prev) => prev + 1);
  };

  const handleOpenPortfolio = () => {
    window.open(portfolioUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative py-20 sm:py-24 md:py-28 overflow-hidden bg-transparent">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#FF6B35]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#FF6B35]/30 bg-[#FF6B35]/10 text-[#FF6B35] text-xs sm:text-sm font-semibold tracking-wide uppercase shadow-sm"
          >
            <Sparkles className="w-4 h-4" />
            <span>LIVE PORTFOLIO SHOWCASE</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-display text-white tracking-tight"
          >
            Featured Live <span className="text-gradient-aurora">Client Projects</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-white/60 max-w-2xl mx-auto"
          >
            Click anywhere on the preview below to explore our live production client portfolio at{" "}
            <a
              href={portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF6B35] hover:underline font-bold inline-flex items-center gap-1"
            >
              portfolio.neomindstechhub.com
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </motion.p>
        </div>

        {/* Embedded Browser Container (Clickable to redirect) */}
        <div
          onClick={handleOpenPortfolio}
          className="relative rounded-3xl bg-[#08080d] border border-white/15 hover:border-[#FF6B35]/50 shadow-[0_0_60px_rgba(255,107,53,0.15)] hover:shadow-[0_0_80px_rgba(255,107,53,0.3)] overflow-hidden backdrop-blur-2xl transition-all duration-300 group cursor-pointer"
        >
          {/* Browser Header Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#0d0d14] border-b border-white/10">
            {/* Window Control Buttons */}
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
            </div>

            {/* URL Address Bar */}
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-xl bg-[#06060a] border border-white/10 text-xs sm:text-sm font-mono text-white/70 max-w-md w-full mx-4 truncate group-hover:border-[#FF6B35]/40 transition-colors">
              <Globe className="w-3.5 h-3.5 text-[#FF6B35] shrink-0" />
              <span className="truncate">https://portfolio.neomindstechhub.com</span>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0 ml-auto" />
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleRefresh}
                title="Refresh Portfolio"
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <div
                className="p-1.5 rounded-lg bg-[#FF6B35] text-white transition-all flex items-center gap-1.5 text-xs font-semibold px-3 shadow-md"
              >
                <span className="hidden sm:inline">Open Portfolio</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {/* Iframe Viewport Container (Pointer events disabled on iframe, click overlay on container) */}
          <div className="relative w-full h-[550px] sm:h-[650px] md:h-[720px] bg-black">
            {isLoading && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black text-white/70 space-y-3 pointer-events-none">
                <div className="w-8 h-8 border-2 border-[#FF6B35] border-t-transparent rounded-full animate-spin" />
                <span className="text-xs font-mono text-white/60">Loading portfolio.neomindstechhub.com...</span>
              </div>
            )}

            {/* Transparent Click Overlay */}
            <div className="absolute inset-0 z-20 bg-transparent flex items-center justify-center group-hover:bg-black/40 transition-all">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-5 py-3 rounded-2xl bg-[#FF6B35] text-white font-bold text-sm shadow-2xl flex items-center gap-2 tracking-wide transform group-hover:scale-105">
                <MousePointerClick className="w-4 h-4" />
                <span>Click to Open Live Portfolio</span>
                <ExternalLink className="w-4 h-4" />
              </div>
            </div>

            {/* Non-interactive Preview Iframe */}
            <iframe
              key={iframeKey}
              src={portfolioUrl}
              title="NeoMinds TechHub Live Client Portfolio Preview"
              className="w-full h-full border-0 pointer-events-none select-none"
              onLoad={() => setIsLoading(false)}
              loading="lazy"
              tabIndex={-1}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientProjects3D;
