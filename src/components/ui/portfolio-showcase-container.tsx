import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, RefreshCw, Maximize2, ShieldCheck, Sparkles, Monitor, Layers, Globe } from "lucide-react";

export const PortfolioShowcaseContainer = () => {
  const [key, setKey] = useState(0);
  const [viewMode, setViewMode] = useState<"iframe" | "preview">("iframe");
  const portfolioUrl = "https://portfolio.neomindstechhub.com";

  const handleRefresh = () => {
    setKey((prev) => prev + 1);
  };

  return (
    <div className="w-full relative">
      {/* Section Title */}
      <div className="text-center mb-8 sm:mb-12 space-y-3">
        <Badge className="bg-[#FF6B35]/20 text-[#FF6B35] border-[#FF6B35]/40 px-3 py-1 text-xs uppercase tracking-wider font-bold inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> Featured Work & Real Client Projects
        </Badge>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-gradient-silver tracking-tight">
          NeoMinds Client Portfolio & Live Showcase
        </h2>
        <p className="text-white/75 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
          Explore our real client builds, production AI systems, web platforms, and automated workflows live in action.
        </p>
      </div>

      {/* Browser Mockup Window */}
      <div className="w-full max-w-6xl mx-auto rounded-3xl border border-white/15 bg-black/70 backdrop-blur-xl shadow-[0_25px_60px_rgba(0,0,0,0.8),0_0_40px_rgba(255,107,53,0.2)] overflow-hidden transition-all duration-300">
        
        {/* Browser Header Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-white/[0.06] border-b border-white/10 gap-3 flex-wrap sm:flex-nowrap">
          {/* Traffic Lights + Title */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 mr-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80 border border-red-400/40" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80 border border-yellow-400/40" />
              <div className="w-3 h-3 rounded-full bg-green-500/80 border border-green-400/40" />
            </div>
            <div className="hidden md:flex items-center gap-1.5 text-xs text-white/50 font-mono bg-black/40 px-3 py-1 rounded-full border border-white/5">
              <Globe className="w-3.5 h-3.5 text-[#FF6B35]" />
              NeoMinds Live Studio Showcase
            </div>
          </div>

          {/* URL Address Bar */}
          <div className="flex-1 max-w-xl mx-auto flex items-center justify-center gap-2 bg-black/60 border border-white/10 rounded-xl px-3.5 py-1.5 text-xs font-mono text-white/80 shadow-inner">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
            <span className="truncate select-all text-white/90 font-medium">https://portfolio.neomindstechhub.com</span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleRefresh}
              title="Reload Frame"
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-white/70 hover:text-white transition-all border border-white/10"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
            <a
              href={portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF6B35] hover:bg-[#FF8C42] text-white text-xs font-bold transition-all shadow-[0_0_15px_rgba(255,107,53,0.4)]"
            >
              Open Full Site <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Browser Content Frame */}
        <div className="relative w-full h-[550px] sm:h-[650px] md:h-[750px] bg-black/90 overflow-hidden">
          <iframe
            key={key}
            src={portfolioUrl}
            title="NeoMinds Portfolio Live Showcase"
            className="w-full h-full border-0"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />

          {/* Floating Quick Action Overlays */}
          <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2">
            <a
              href={portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-black/80 backdrop-blur-md border border-[#FF6B35]/50 text-white text-xs font-bold hover:bg-[#FF6B35] transition-all shadow-2xl hover:scale-105"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#FF6B35] group-hover:text-white" />
              Launch Interactive Portfolio
            </a>
          </div>
        </div>

        {/* Footer info strip inside container */}
        <div className="px-6 py-4 bg-white/[0.03] border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-white/70">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live Client Deployments & Production Builds Integrated Real-Time
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="border-white/15 bg-white/5 text-white/80 text-xs">
              Healthcare AI
            </Badge>
            <Badge variant="outline" className="border-white/15 bg-white/5 text-white/80 text-xs">
              FinTech Pipelines
            </Badge>
            <Badge variant="outline" className="border-white/15 bg-white/5 text-white/80 text-xs">
              Agentic Automation
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
};
