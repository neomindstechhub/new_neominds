import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Instagram, ExternalLink } from "lucide-react";

const InstagramIcon = () => (
  <svg className="w-5 h-5 inline-block shrink-0" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
      fill="url(#instagram-gradient)"
    />
    <defs>
      <linearGradient id="instagram-gradient" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f09433" />
        <stop offset="25%" stopColor="#e6683c" />
        <stop offset="50%" stopColor="#dc2743" />
        <stop offset="75%" stopColor="#cc2366" />
        <stop offset="100%" stopColor="#bc1888" />
      </linearGradient>
    </defs>
  </svg>
);

export const InstagramFeed: React.FC = () => {
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [useIframeFallback, setUseIframeFallback] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scriptSrc = "https://wdg.fouita.com/widgets/0x503613.js";
    let script = document.querySelector(`script[src="${scriptSrc}"]`) as HTMLScriptElement;

    if (!script) {
      script = document.createElement("script");
      script.src = scriptSrc;
      script.async = true;
      script.onload = () => setScriptLoaded(true);
      script.onerror = () => setUseIframeFallback(true);
      document.head.appendChild(script);
    } else {
      setScriptLoaded(true);
    }

    // Safety timeout: if widget div isn't populated within 4 seconds, use iframe fallback
    const timeout = setTimeout(() => {
      const widgetDiv = document.getElementById("ft1pa72xi");
      if (widgetDiv && widgetDiv.children.length === 0) {
        setUseIframeFallback(true);
      }
    }, 4000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="relative py-16 sm:py-20 md:py-24 overflow-hidden bg-transparent">
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none opacity-15 bg-[radial-gradient(#ec4899_1px,transparent_1px)] [background-size:32px_32px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 text-xs sm:text-sm font-semibold tracking-wider uppercase shadow-sm"
          >
            <InstagramIcon />
            <span>LIVE INSTAGRAM FEED</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-display text-white tracking-tight"
          >
            Follow Our <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-amber-400 bg-clip-text text-transparent">AI Journey</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-white/60 max-w-2xl mx-auto flex items-center justify-center gap-2"
          >
            <span>See live workshops, student client projects & campus vibes at</span>
            <a
              href="https://www.instagram.com/neomindstechhub"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-400 hover:text-pink-300 font-bold underline inline-flex items-center gap-1 transition-colors"
            >
              @neomindstechhub
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </motion.p>
        </div>

        {/* Widget Display Container */}
        <div className="relative rounded-3xl p-4 sm:p-6 md:p-8 bg-[#08080d] border border-white/10 shadow-2xl backdrop-blur-xl min-h-[400px] flex items-center justify-center">
          {useIframeFallback ? (
            <iframe
              src="https://emb.fouita.com/widget/0x503613/ft1pa72xi"
              title="Grid Instagram Feed"
              width="100%"
              height="520"
              frameBorder="0"
              className="rounded-2xl border-0 w-full"
              loading="lazy"
            />
          ) : (
            <div
              ref={containerRef}
              className="w-full flex justify-center overflow-hidden"
            >
              <div
                data-key="Grid Instagram Feed "
                className="ft w-full"
                id="ft1pa72xi"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
