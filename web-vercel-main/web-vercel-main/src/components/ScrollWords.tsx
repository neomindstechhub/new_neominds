"use client";

import { useEffect, useRef } from "react";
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

      // Hide "you can" text initially
      gsap.set(youCanText, { opacity: 0, visibility: "hidden" });

      // Show "you can" text only when content section is in view
      textVisibilityRef.current = ScrollTrigger.create({
        trigger: contentSection,
        start: "top 80%",
        end: "bottom 20%",
        onEnter: () => {
          gsap.to(youCanText, { opacity: 1, visibility: "visible", duration: 0.3 });
        },
        onLeave: () => {
          gsap.to(youCanText, { opacity: 0, visibility: "hidden", duration: 0.3 });
        },
        onEnterBack: () => {
          gsap.to(youCanText, { opacity: 1, visibility: "visible", duration: 0.3 });
        },
        onLeaveBack: () => {
          gsap.to(youCanText, { opacity: 0, visibility: "hidden", duration: 0.3 });
        },
      });

      // Set initial state - all words dim except first
      gsap.set(items, { opacity: (i) => (i !== 0 ? 0.2 : 1) });
      // Set initial gradient class - only first word has gradient
      items.forEach((item, i) => {
        if (i === 0) {
          item.classList.add("gradient-active");
        } else {
          item.classList.remove("gradient-active");
        }
      });

      // Create individual ScrollTriggers for each word to toggle gradient when centered
      wordGradientTriggersRef.current = items.map((item) => {
        return ScrollTrigger.create({
          trigger: item,
          start: "center center",
          end: "center center",
          onEnter: () => item.classList.add("gradient-active"),
          onLeave: () => item.classList.remove("gradient-active"),
          onEnterBack: () => item.classList.add("gradient-active"),
          onLeaveBack: () => item.classList.remove("gradient-active"),
        });
      });

      // Create animation where words brighten as they scroll to center
      const dimmer = gsap
        .timeline()
        .to(items.slice(1), {
          opacity: 1,
          stagger: 0.5,
        })
        .to(
          items.slice(0, items.length - 1),
          {
            opacity: 0.2,
            stagger: 0.5,
          },
          0
        );

      dimmerScrubRef.current = ScrollTrigger.create({
        trigger: items[0],
        endTrigger: items[items.length - 1],
        start: "center center",
        end: "center center",
        animation: dimmer,
        scrub: 0.12,
      });

      // Register scrollbar changer (hue animation)
      const scroller = gsap
        .timeline()
        .fromTo(
          document.documentElement,
          {
            "--hue": 0,
          },
          {
            "--hue": 360,
            ease: "none",
          }
        );

      scrollerScrubRef.current = ScrollTrigger.create({
        trigger: items[0],
        endTrigger: items[items.length - 1],
        start: "center center",
        end: "center center",
        animation: scroller,
        scrub: 0.12,
      });

      // Chroma entry animation
      chromaEntryRef.current = gsap.fromTo(
        document.documentElement,
        {
          "--chroma": 0,
        },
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

      // Chroma exit animation
      chromaExitRef.current = gsap.fromTo(
        document.documentElement,
        {
          "--chroma": 0.3,
        },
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

      // Set CSS variables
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
        wordGradientTriggersRef.current.forEach((trigger) => trigger.kill());
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="w-full bg-transparent text-white relative">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap');
        
        :root {
          --font-size-min: 14;
          --font-size-max: 20;
          --font-ratio-min: 1.1;
          --font-ratio-max: 1.33;
          --font-width-min: 375;
          --font-width-max: 1500;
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

        .scroll-words-header {
          min-height: 85vh;
          display: flex;
          align-items: center;
          width: 100%;
          padding-inline: 5rem;
        }

        .scroll-words-header h1 {
          text-wrap: pretty;
          line-height: 1.1;
          margin: 0;
          font-weight: bold;
          background: linear-gradient(
            white 60%,
            color-mix(in oklch, black, white)
          );
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
        }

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
          font-weight: 600;
          background: linear-gradient(
            white 50%,
            color-mix(in oklch, black, white 25%)
          );
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          white-space: nowrap;
          z-index: 10;
          opacity: 0;
          visibility: hidden;
        }

        .scroll-words-list {
          font-weight: 600;
          padding-inline: 0;
          margin: 0;
          list-style-type: none;
          display: block;
          padding-left: 4em;
        }

        .scroll-words-list li {
          color: white;
          display: block;
          white-space: nowrap;
          line-height: 1.25;
          min-height: 70vh;
          display: flex;
          align-items: center;
        }

        .scroll-words-list li.gradient-active {
          background: linear-gradient(
            white 50%,
            color-mix(in oklch, black, white 25%)
          );
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
        }

        .scroll-words-fin {
          min-height: 80vh;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
        }

        .scroll-words-fin h2 {
          background: linear-gradient(
            white 50%,
            color-mix(in oklch, black, white 25%)
          );
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          text-align: center;
          white-space: normal;
          max-width: 90%;
          line-height: 1.2;
        }

        .scroll-words-footer {
          padding-block: 2rem;
          opacity: 0.5;
          text-align: center;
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

        html {
          scrollbar-color: oklch(var(--lightness) var(--chroma, 0) var(--hue)) transparent;
        }

        /* Tablet: 640px - 1024px - Side-by-side with reduced spacing */
        @media (min-width: 640px) and (max-width: 1024px) {
          .scroll-words-content h2 {
            left: 2rem;
          }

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

          .scroll-words-content {
            padding-left: 2rem;
          }
        }

        /* Mobile: < 640px - Side-by-side with smaller fonts and reduced spacing */
        @media (max-width: 639px) {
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
        }

        @media (max-width: 768px) {
          .scroll-words-header {
            padding-inline: 2rem;
          }
        }

        /* Mobile: Reduce title font size on narrow screens */
        @media (max-width: 639px) {
          .scroll-words-header h1 {
            font-size: clamp(1.875rem, 3vw + 1rem, 2.1875rem);
          }

          .scroll-words-fin h2 {
            max-width: 85%;
            padding: 0 1rem;
            word-wrap: break-word;
          }
        }
      `}</style>

      <header className="scroll-words-header">
        <h2 className="fluid fluid-level-8">
          Learn AI. Build Real Stuff. Get Hired.
        </h2>
      </header>

      <main>
        <section className="scroll-words-content fluid fluid-level-6">
          <h2
            ref={(el) => {
              youCanTextRef.current = el;
            }}
          >
            <span aria-hidden="true">you can&nbsp;</span>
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

        <section className="scroll-words-fin">
          <h2 className="fluid fluid-level-6">Ready to level up? Let's build.</h2>
        </section>
      </main>

    </div>
  );
};

export default ScrollWords;