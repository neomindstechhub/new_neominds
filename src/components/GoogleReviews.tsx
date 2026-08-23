import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, ExternalLink } from "lucide-react";

export interface GoogleReviewItem {
  id: string | number;
  authorName: string;
  avatarLetter: string;
  avatarBgColor?: string;
  rating: number;
  text: string;
  date?: string;
  googleReviewUrl?: string;
}

const DEFAULT_REVIEWS: GoogleReviewItem[] = [
  {
    id: 1,
    authorName: "Samreen Begum",
    avatarLetter: "S",
    avatarBgColor: "bg-teal-600",
    rating: 5,
    text: `"I would firstly,like to thank Hakeem sir, director of techzone for organizing this workshop. Secondly, I would like to thank Mr Adnan sir for introducing us to the feild of AI. This workshop sessions were very useful for us and I would like to continue to build my career in this field just because of Adnan sir's explaination."`,
    date: "Verified Google Review",
    googleReviewUrl: "https://maps.google.com/?cid=neomindstechhub",
  },
  {
    id: 2,
    authorName: "Mohd Saif",
    avatarLetter: "M",
    avatarBgColor: "bg-blue-600",
    rating: 5,
    text: `"NeoMinds TechHub is hands down the best place to learn practical AI in Hyderabad. The instructors are active AI engineers who work on real client projects. The hands-on experience on live client codebases gave me 200% confidence to crack interviews."`,
    date: "Verified Google Review",
    googleReviewUrl: "https://maps.google.com/?cid=neomindstechhub",
  },
  {
    id: 3,
    authorName: "Syed Omer",
    avatarLetter: "S",
    avatarBgColor: "bg-indigo-600",
    rating: 5,
    text: `"The Agentic AI and RAG module was exceptional. Working with live client deadlines and building autonomous AI agents gave me real industry exposure. Highly recommended for anyone serious about an AI career!"`,
    date: "Verified Google Review",
    googleReviewUrl: "https://maps.google.com/?cid=neomindstechhub",
  },
  {
    id: 4,
    authorName: "Abdul Rahman",
    avatarLetter: "A",
    avatarBgColor: "bg-purple-600",
    rating: 5,
    text: `"Amazing bootcamp! Small batch sizes (max 15 students) meant personalized attention from mentorship to placement prep. The resume building and mock interview sessions helped me secure my job offer."`,
    date: "Verified Google Review",
    googleReviewUrl: "https://maps.google.com/?cid=neomindstechhub",
  },
  {
    id: 5,
    authorName: "Mohammed Azhar",
    avatarLetter: "M",
    avatarBgColor: "bg-emerald-600",
    rating: 5,
    text: `"Real client dealing skills and real engineering work - that's what makes NeoMinds unique. You don't just solve dummy assignments; you build actual software products that real companies use."`,
    date: "Verified Google Review",
    googleReviewUrl: "https://maps.google.com/?cid=neomindstechhub",
  },
];

const GoogleIcon = () => (
  <svg className="w-4 h-4 inline-block shrink-0" viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.26v3.15C3.25 21.3 7.31 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.26C.46 8.18 0 9.99 0 12s.46 3.82 1.26 5.42l4.02-3.15z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.7 1.26 6.58l4.02 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
    />
  </svg>
);

interface GoogleReviewsProps {
  reviews?: GoogleReviewItem[];
  autoPlayInterval?: number;
  /** Jotform Website Widget ID (e.g. "01a00a04f460700080c9e68754cd3591c384") */
  jotformWidgetId?: string;
  /** Elfsight Widget ID */
  elfsightWidgetId?: string;
  /** Custom Third-Party Widget Script URL */
  widgetScriptUrl?: string;
  /** Custom Third-Party Widget Iframe URL */
  iframeUrl?: string;
}

export const GoogleReviews: React.FC<GoogleReviewsProps> = ({
  reviews = DEFAULT_REVIEWS,
  autoPlayInterval = 6000,
  jotformWidgetId = import.meta.env.VITE_JOTFORM_WIDGET_ID || "01a00a04f460700080c9e68754cd3591c384",
  elfsightWidgetId = import.meta.env.VITE_ELFSIGHT_WIDGET_ID || "",
  widgetScriptUrl = import.meta.env.VITE_GOOGLE_REVIEWS_WIDGET_SCRIPT || "",
  iframeUrl = import.meta.env.VITE_GOOGLE_REVIEWS_IFRAME_URL || "",
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Load Jotform Widget Script
  useEffect(() => {
    if (jotformWidgetId) {
      const scriptUrl = `https://www.jotform.com/website-widgets/embed/${jotformWidgetId}`;
      const existingScript = document.querySelector(`script[src="${scriptUrl}"]`);
      
      if (!existingScript) {
        const script = document.createElement("script");
        script.src = scriptUrl;
        script.async = true;
        document.body.appendChild(script);
      }
    }
  }, [jotformWidgetId]);

  // Auto-scroll effect for Jotform Widget
  useEffect(() => {
    if (!jotformWidgetId) return;

    const autoScrollInterval = setInterval(() => {
      const widgetContainer = document.getElementById(
        `JFWebsiteWidget-${jotformWidgetId}`
      );
      if (!widgetContainer) return;

      // Find next navigation arrow button inside the Jotform widget DOM or shadow container
      const nextBtn = widgetContainer.querySelector(
        'button[class*="next"], button[class*="right"], [aria-label*="next"], [aria-label*="Next"], [class*="arrow-right"], [class*="Next"], .swiper-button-next, .slick-next'
      ) as HTMLElement;

      if (nextBtn) {
        nextBtn.click();
      } else {
        // If iframe, attempt message dispatch
        const iframe = widgetContainer.querySelector("iframe");
        if (iframe && iframe.contentWindow) {
          try {
            iframe.contentWindow.postMessage({ action: "nextSlide", type: "next" }, "*");
          } catch {
            // ignore cross-origin errors
          }
        }
      }
    }, 4500);

    return () => clearInterval(autoScrollInterval);
  }, [jotformWidgetId]);

  // Load Elfsight / Third Party script if configured
  useEffect(() => {
    if (elfsightWidgetId || widgetScriptUrl) {
      const scriptSrc =
        widgetScriptUrl || "https://static.elfsight.com/platform/platform.js";
      if (!document.querySelector(`script[src="${scriptSrc}"]`)) {
        const script = document.createElement("script");
        script.src = scriptSrc;
        script.async = true;
        document.head.appendChild(script);
      }
    }
  }, [elfsightWidgetId, widgetScriptUrl]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  useEffect(() => {
    if (!isPaused && reviews.length > 1) {
      timerRef.current = setInterval(nextSlide, autoPlayInterval);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, currentIndex, reviews.length, autoPlayInterval]);

  const currentReview = reviews[currentIndex];

  // 1. Render Jotform Widget if provided
  if (jotformWidgetId) {
    return (
      <section className="relative py-16 sm:py-20 md:py-24 bg-transparent overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs sm:text-sm font-semibold tracking-wider uppercase">
              <GoogleIcon />
              <span>GOOGLE REVIEWS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-white">
              What Our <span className="text-sky-400">Students Say</span>
            </h2>
          </div>
          <div className="w-full flex justify-center min-h-[350px]">
            <div id={`JFWebsiteWidget-${jotformWidgetId}`} className="w-full" />
          </div>
        </div>
      </section>
    );
  }

  // 2. Render Elfsight Widget if provided
  if (elfsightWidgetId) {
    return (
      <section className="relative py-16 sm:py-20 md:py-24 bg-transparent overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs sm:text-sm font-semibold tracking-wider uppercase">
              <GoogleIcon />
              <span>LIVE GOOGLE REVIEWS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-white">
              What Our <span className="text-sky-400">Students Say</span>
            </h2>
          </div>
          <div
            className={`elfsight-app-${elfsightWidgetId}`}
            data-elfsight-app-lazy
          />
        </div>
      </section>
    );
  }

  // 3. Render Iframe Widget if provided
  if (iframeUrl) {
    return (
      <section className="relative py-16 sm:py-20 md:py-24 bg-transparent overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs sm:text-sm font-semibold tracking-wider uppercase">
              <GoogleIcon />
              <span>LIVE GOOGLE REVIEWS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-white">
              What Our <span className="text-sky-400">Students Say</span>
            </h2>
          </div>
          <div className="w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-[#08080d]">
            <iframe
              src={iframeUrl}
              title="Google Business Reviews"
              className="w-full min-h-[450px] border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    );
  }

  // 4. Default Custom UI Matching Screenshot Design
  return (
    <section className="relative py-16 sm:py-20 md:py-24 overflow-hidden bg-transparent">
      {/* Background Dot Grid Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center space-y-4 mb-10 sm:mb-12">
          {/* Google Reviews Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs sm:text-sm font-semibold tracking-wider uppercase shadow-sm"
          >
            <GoogleIcon />
            <span>GOOGLE REVIEWS</span>
          </motion.div>

          {/* Section Main Title */}
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-display text-white tracking-tight"
          >
            What Our <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">Students Say</span>
          </motion.h2>
        </div>

        {/* Testimonial Card Container */}
        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative rounded-3xl p-8 sm:p-12 md:p-14 bg-gradient-to-b from-[#eaf4ff]/95 to-[#dbeafe]/90 dark:from-[#0f172a]/90 dark:to-[#1e293b]/85 border border-sky-200/50 dark:border-sky-500/20 shadow-2xl backdrop-blur-xl transition-all duration-300">
            {/* Watermark Quote Icon */}
            <div className="absolute top-6 left-6 sm:top-8 sm:left-10 text-sky-400/15 dark:text-sky-400/10 pointer-events-none select-none font-serif text-8xl sm:text-9xl leading-none">
              “
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="relative z-10 flex flex-col items-center text-center space-y-6"
              >
                {/* 5-Star Rating */}
                <div className="flex items-center justify-center gap-1.5 text-amber-400 sm:gap-2">
                  {[...Array(currentReview.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 sm:w-6 sm:h-6 fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]"
                    />
                  ))}
                </div>

                {/* Main Review Quote Text */}
                <p className="text-base sm:text-lg md:text-xl font-medium italic text-slate-800 dark:text-slate-100 max-w-3xl leading-relaxed sm:leading-loose">
                  {currentReview.text}
                </p>

                {/* Author Info */}
                <div className="pt-4 flex flex-col items-center space-y-2">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md ${
                        currentReview.avatarBgColor || "bg-sky-600"
                      }`}
                    >
                      {currentReview.avatarLetter}
                    </div>
                    <div className="text-left">
                      <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                        {currentReview.authorName}
                      </h4>
                      <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
                        <GoogleIcon />
                        <span>VERIFIED REVIEWER</span>
                        <span>•</span>
                        <a
                          href={currentReview.googleReviewUrl || "https://maps.google.com"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sky-600 hover:text-sky-500 dark:text-sky-400 dark:hover:text-sky-300 underline font-semibold transition-colors flex items-center gap-1"
                        >
                          View on Google
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls & Slide Progress Indicator */}
          <div className="mt-8 flex items-center justify-between max-w-xs mx-auto">
            <button
              onClick={prevSlide}
              aria-label="Previous Review"
              className="p-2.5 rounded-full bg-white/10 hover:bg-sky-500/20 text-white/80 hover:text-sky-400 border border-white/10 hover:border-sky-400/40 transition-all shadow-md"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Pagination Line Indicators */}
            <div className="flex items-center gap-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? "w-8 bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]"
                      : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              aria-label="Next Review"
              className="p-2.5 rounded-full bg-white/10 hover:bg-sky-500/20 text-white/80 hover:text-sky-400 border border-white/10 hover:border-sky-400/40 transition-all shadow-md"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoogleReviews;
