import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const words = [
  "get hired.",
  "build real AI systems.",
  "work with real companies.",
  "master your domain.",
  "land your dream job.",
  "ship production AI.",
  "learn from industry experts.",
  "transform your career.",
  "earn industry certifications.",
  "join top tech companies.",
];

const ScrollWords = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLLIElement | null)[]>([]);
  const youCanTextRef = useRef<HTMLElement | null>(null);
  const textVisibilityRef = useRef<ScrollTrigger | null>(null);
  const dimmerScrubRef = useRef<ScrollTrigger | null>(null);
  const scrollerScrubRef = useRef<ScrollTrigger | null>(null);
  const chromaEntryRef = useRef<gsap.core.Tween | null>(null);
  const chromaExitRef = useRef<gsap.core.Tween | null>(null);
  const wordGradientTriggersRef = useRef<ScrollTrigger[]>([]);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      const items = itemsRef.current.filter(Boolean) as HTMLLIElement[];
      if (items.length === 0) return;

      const contentSection = containerRef.current?.querySelector(".scroll-words-content") as HTMLElement;
      const youCanText = youCanTextRef.current || contentSection?.querySelector("h2") as HTMLElement;
      if (!youCanText || !contentSection) return;

      gsap.set(youCanText, { opacity: 0, visibility: "hidden" });

      textVisibilityRef.current = ScrollTrigger.create({
        trigger: contentSection,
        start: "top 80%",
        end: "bottom 20%",
        onEnter: () => gsap.to(youCanText, { opacity: 1, visibility: "visible", duration: 0.3 }),
        onLeave: () => gsap.to(youCanText, { opacity: 0, visibility: "hidden", duration: 0.3 }),
        onEnterBack: () => gsap.to(youCanText, { opacity: 1, visibility: "visible", duration: 0.3 }),
        onLeaveBack: () => gsap.to(youCanText, { opacity: 0, visibility: "hidden", duration: 0.3 }),
      });

      gsap.set(items, { opacity: (i) => (i !== 0 ? 0.2 : 1) });
      items.forEach((item, i) => {
        if (i === 0) item.classList.add("gradient-active");
        else item.classList.remove("gradient-active");
      });

      wordGradientTriggersRef.current = items.map((item) =>
        ScrollTrigger.create({
          trigger: item,
          start: "center center",
          end: "center center",
          onEnter: () => item.classList.add("gradient-active"),
          onLeave: () => item.classList.remove("gradient-active"),
          onEnterBack: () => item.classList.add("gradient-active"),
          onLeaveBack: () => item.classList.remove("gradient-active"),
        })
      );

      const dimmer = gsap
        .timeline()
        .to(items.slice(1), { opacity: 1, stagger: 0.5 })
        .to(items.slice(0, items.length - 1), { opacity: 0.2, stagger: 0.5 }, 0);

      dimmerScrubRef.current = ScrollTrigger.create({
        trigger: items[0],
        endTrigger: items[items.length - 1],
        start: "center center",
        end: "center center",
        animation: dimmer,
        scrub: 0.12,
      });

      const scroller = gsap
        .timeline()
        .fromTo(document.documentElement, { "--hue": 0 }, { "--hue": 360, ease: "none" });

      scrollerScrubRef.current = ScrollTrigger.create({
        trigger: items[0],
        endTrigger: items[items.length - 1],
        start: "center center",
        end: "center center",
        animation: scroller,
        scrub: 0.12,
      });

      chromaEntryRef.current = gsap.fromTo(
        document.documentElement,
        { "--chroma": 0 },
        {
          "--chroma": 0.3,
          ease: "none",
          scrollTrigger: {
            scrub: 0.12,
            trigger: items[0],
            start: "center center+=40",
            end: "center center",
          },
        }
      );

      chromaExitRef.current = gsap.fromTo(
        document.documentElement,
        { "--chroma": 0.3 },
        {
          "--chroma": 0,
          ease: "none",
          scrollTrigger: {
            scrub: 0.12,
            trigger: items[items.length - 2],
            start: "center center",
            end: "center center-=40",
          },
        }
      );

      document.documentElement.style.setProperty("--start", "0");
      document.documentElement.style.setProperty("--hue", "0");
      document.documentElement.style.setProperty("--end", "360");
      document.documentElement.style.setProperty("--count", String(words.length));

      return () => {
        textVisibilityRef.current?.kill();
        dimmerScrubRef.current?.kill();
        scrollerScrubRef.current?.kill();
        chromaEntryRef.current?.kill();
        chromaExitRef.current?.kill();
        wordGradientTriggersRef.current.forEach((t) => t.kill());
        ScrollTrigger.getAll().forEach((t) => t.kill());
      };
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="w-full bg-transparent text-white relative">
      <style>{`
        :root {
          --start: 0;
          --end: 360;
          --lightness: 75%;
          --base-chroma: 0.3;
          --hue: 0;
          --chroma: 0;
          --count: ${words.length};
          --step: calc((var(--end) - var(--start)) / (var(--count) - 1));
        }

        .fluid {
          font-size: clamp(1.5rem, 5vw + 1rem, 8rem);
        }
        .fluid-level-6 {
          font-size: clamp(2rem, 8vw + 1rem, 4.375rem);
        }
        .fluid-level-8 {
          font-size: clamp(1.875rem, 12vw + 1rem, 5rem);
        }

        /* ── Header ── */
        .scroll-words-header {
          min-height: 85vh;
          display: flex;
          align-items: center;
          width: 100%;
          padding-inline: 5rem;
        }

        .scroll-words-header-inner {
          display: flex;
          flex-direction: column;
          gap: 0.15em;
        }

        /* Badge above headline */
        .scroll-words-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.35rem 0.85rem;
          border-radius: 999px;
          border: 1px solid rgba(255, 107, 53, 0.35);
          background: rgba(255, 107, 53, 0.1);
          color: #FF9B6B;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          margin-bottom: 1rem;
          width: fit-content;
        }

        .scroll-words-badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #FF6B35;
          animation: sw-pulse 1.8s ease-in-out infinite;
        }

        @keyframes sw-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.75); }
        }

        /* Headline lines */
        .scroll-words-line {
          display: block;
          text-wrap: pretty;
          line-height: 1.08;
          margin: 0;
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        /* Line 1: orange gradient */
        .scroll-words-line-1 {
          background: linear-gradient(105deg, #FF6B35 0%, #FF8C42 50%, #FFB347 100%);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
        }

        /* Line 2: brand orange gradient + glow */
        .scroll-words-line-2 {
          background: linear-gradient(105deg, #FF9B6B 0%, #FF6B35 45%, #FFD200 100%);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          filter: drop-shadow(0 0 32px rgba(255, 107, 53, 0.45));
        }

        /* Line 3: orange shimmer */
        .scroll-words-line-3 {
          background: linear-gradient(
            105deg,
            #FF6B35 0%,
            #FF8C42 40%,
            #FFB347 80%,
            #FF6B35 100%
          );
          background-size: 200% auto;
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          animation: sw-shimmer 4s linear infinite;
        }

        @keyframes sw-shimmer {
          0%   { background-position: 0% center; }
          100% { background-position: 200% center; }
        }

        /* Decorative underline accent under line 2 */
        .scroll-words-line-2-wrap {
          position: relative;
          width: fit-content;
        }
        .scroll-words-line-2-wrap::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -6px;
          width: 55%;
          height: 3px;
          border-radius: 2px;
          background: linear-gradient(90deg, #FF6B35, #FFD200, transparent);
          opacity: 0.7;
        }

        /* ── Scroll content section ── */
        .scroll-words-content {
          display: block;
          line-height: 1.25;
          width: 100%;
          padding-left: 5rem;
          position: relative;
        }

        .scroll-words-content h2 {
          position: fixed;
          top: 50%;
          left: 5rem;
          transform: translateY(-50%);
          font-size: inherit;
          margin: 0;
          display: inline-block;
          height: fit-content;
          font-weight: 700;
          white-space: nowrap;
          z-index: 10;
          opacity: 0;
          visibility: hidden;
        }

        /* "you can" accent — orange gradient, no structural additions */
        .scroll-words-you-can {
          background: linear-gradient(90deg, #FF9B6B, #FF6B35);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
        }

        /* ── Words list ──
           padding-left must match the rendered width of "you can ".
           At fluid-level-6 (bold) "you can " ≈ 4em. Keep in sync. */
        .scroll-words-list {
          font-weight: 700;
          padding-inline: 0;
          margin: 0;
          list-style-type: none;
          display: block;
          padding-left: 4em;
        }

        .scroll-words-list li {
          background: linear-gradient(135deg, #e0e0e0 0%, #a8a8a8 45%, #d4d4d4 100%);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          opacity: 0.2;
          display: flex;
          align-items: center;
          white-space: nowrap;
          line-height: 1.25;
          min-height: 70vh;
          position: relative;
          transition: opacity 0.15s;
        }

        /* Active word: full silver gradient */
        .scroll-words-list li.gradient-active {
          background: linear-gradient(135deg, #e0e0e0 0%, #a8a8a8 45%, #d4d4d4 100%);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          opacity: 1;
          filter: drop-shadow(0 0 24px rgba(220, 220, 220, 0.25));
        }

        /* Subtle left accent bar on active word */
        .scroll-words-list li.gradient-active::before {
          content: '';
          position: absolute;
          left: -1.5em;
          top: 50%;
          transform: translateY(-50%);
          width: 4px;
          height: 0.7em;
          border-radius: 2px;
          background: linear-gradient(180deg, #e0e0e0, #a8a8a8);
          box-shadow: 0 0 10px rgba(220, 220, 220, 0.5);
          opacity: 1;
        }

        /* ── Finale ── */
        .scroll-words-fin {
          min-height: 80vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2.5rem;
          width: 100%;
          padding-inline: 2rem;
        }

        .scroll-words-fin-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
          text-align: center;
        }

        .scroll-words-fin h2 {
          background: linear-gradient(
            105deg,
            #ffffff 0%,
            #FF9B6B 45%,
            #FFD200 100%
          );
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          white-space: normal;
          max-width: 90%;
          line-height: 1.15;
          font-weight: 800;
          letter-spacing: -0.025em;
          margin: 0;
        }

        .scroll-words-fin-sub {
          font-size: clamp(0.9rem, 1.5vw, 1.15rem);
          color: rgba(255,255,255,0.45);
          max-width: 520px;
          line-height: 1.6;
          font-weight: 400;
        }

        .scroll-words-fin-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.875rem 2rem;
          border-radius: 999px;
          font-size: 0.95rem;
          font-weight: 700;
          letter-spacing: 0.01em;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.25s ease;
          background: linear-gradient(105deg, #FF6B35, #FFD200);
          color: #000;
          border: none;
          box-shadow: 0 8px 32px rgba(255, 107, 53, 0.35), 0 0 0 0 rgba(255, 107, 53, 0);
        }

        .scroll-words-fin-cta:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 12px 40px rgba(255, 107, 53, 0.55), 0 0 0 4px rgba(255, 107, 53, 0.12);
        }

        .scroll-words-fin-cta svg {
          transition: transform 0.2s ease;
        }

        .scroll-words-fin-cta:hover svg {
          transform: translateX(3px);
        }

        /* Scrollbar chroma */
        html {
          scrollbar-color: oklch(var(--lightness) var(--chroma, 0) var(--hue)) transparent;
        }

        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border-width: 0;
        }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .scroll-words-header {
            padding-inline: 2rem;
          }
          .scroll-words-line-2-wrap::after {
            display: none;
          }
        }

        @media (min-width: 640px) and (max-width: 1024px) {
          .scroll-words-content h2 { left: 2rem; }
          .scroll-words-list {
            padding-left: 6em;
            padding-right: 2rem;
            max-width: calc(100% - 6em - 2rem);
          }
          .scroll-words-list li {
            display: block;
            white-space: normal;
            word-wrap: break-word;
            text-align: left;
          }
          .scroll-words-content { padding-left: 2rem; }
        }

        @media (max-width: 639px) {
          .scroll-words-header h1 {
            font-size: clamp(1.875rem, 3vw + 1rem, 2.1875rem);
          }
          .scroll-words-content {
            padding-left: 1rem;
            padding-right: 1rem;
          }
          .scroll-words-content h2 {
            left: 1rem;
            font-size: 1.25rem;
          }
          .scroll-words-list {
            padding-left: 4em;
            font-size: 1.25rem;
            max-width: calc(100% - 4em - 1rem);
          }
          .scroll-words-list li {
            font-size: inherit;
            white-space: normal;
            line-height: 1.4;
            max-width: 100%;
            word-wrap: break-word;
            display: block;
            text-align: left;
          }
          .scroll-words-fin h2 {
            max-width: 85%;
            padding: 0 1rem;
            word-wrap: break-word;
          }
        }
      `}</style>

      {/* ── Header ── */}
      <header className="scroll-words-header">
        <div className="scroll-words-header-inner">
          {/* Badge */}
          <div className="scroll-words-badge">
            <span className="scroll-words-badge-dot" />
            Bootcamp → Real Work → Career
          </div>

          {/* Line 1 */}
          <span className="scroll-words-line scroll-words-line-1 fluid fluid-level-8">
            Learn AI.
          </span>

          {/* Line 2 with underline accent */}
          <div className="scroll-words-line-2-wrap">
            <span className="scroll-words-line scroll-words-line-2 fluid fluid-level-8">
              Build Real Stuff.
            </span>
          </div>

          {/* Line 3 */}
          <span className="scroll-words-line scroll-words-line-3 fluid fluid-level-8">
            Get Hired.
          </span>
        </div>
      </header>

      <main>
        {/* ── Scroll Words Section ── */}
        <section className="scroll-words-content fluid fluid-level-6">
          <h2
            ref={(el) => {
              youCanTextRef.current = el;
            }}
          >
            <span aria-hidden="true" className="scroll-words-you-can">you can&nbsp;</span>
            <span className="sr-only">you can ship things.</span>
          </h2>
          <ul className="scroll-words-list" aria-hidden="true">
            {words.map((word, index) => (
              <li
                key={index}
                style={{ "--i": index } as React.CSSProperties}
                ref={(el) => {
                  itemsRef.current[index] = el;
                }}
              >
                {word}
              </li>
            ))}
          </ul>
        </section>

        {/* ── Finale ── */}
        <section className="scroll-words-fin">
          <div className="scroll-words-fin-inner">
            <h2 className="fluid fluid-level-6">
              Ready to level up?&nbsp;Let's build.
            </h2>
            <p className="scroll-words-fin-sub">
              Join engineers who skipped the theory and went straight to shipping real AI.
              Your portfolio, your career, your future — built here.
            </p>
            <a
              href="https://calendly.com/neominds90/30min"
              className="scroll-words-fin-cta"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a Free Demo Session
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ScrollWords;
