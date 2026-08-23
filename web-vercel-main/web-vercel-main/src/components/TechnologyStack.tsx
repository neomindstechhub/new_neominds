"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface TechItem {
  name: string;
  layer: 1 | 2 | 3;
  icon: string; // Using emoji or text for now, can be replaced with actual logos
}

const technologies: TechItem[] = [
  { name: "Python", layer: 3, icon: "🐍" },
  { name: "TensorFlow", layer: 2, icon: "🧠" },
  { name: "PyTorch", layer: 3, icon: "🔥" },
  { name: "Scikit-learn", layer: 1, icon: "🤖" },
  { name: "Pandas", layer: 2, icon: "🐼" },
  { name: "NumPy", layer: 3, icon: "🔢" },
  { name: "AWS", layer: 1, icon: "☁️" },
  { name: "GCP", layer: 2, icon: "☁️" },
  { name: "Docker", layer: 3, icon: "🐳" },
  { name: "Kubernetes", layer: 1, icon: "⚓" },
];

const TechnologyStack = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      const zoomContainer = containerRef.current?.querySelector(".zoom-container") as HTMLElement;
      const zoomItems = containerRef.current?.querySelectorAll(".zoom-item") as NodeListOf<HTMLElement>;
      const heading = headingRef.current;

      if (!zoomContainer || !zoomItems || zoomItems.length === 0) return;

      // Set initial states - preserve x/y from CSS, set z for 3D effect
      gsap.set(".zoom-item[data-layer='3']", { 
        opacity: 0.6, 
        z: -2000,
        force3D: true
      });
      gsap.set(".zoom-item[data-layer='2']", { 
        opacity: 0.4, 
        z: -2000,
        force3D: true
      });
      gsap.set(".zoom-item[data-layer='1']", { 
        opacity: 0.2, 
        z: -2000,
        force3D: true
      });
      if (heading) {
        gsap.set(heading, { 
          opacity: 0.1, 
          z: -2000,
          force3D: true
        });
      }

      // Create zoom animation timeline
      const zoomTimeline = gsap
        .timeline({
          scrollTrigger: {
            trigger: zoomContainer,
            start: "top top",
            end: "+=150%",
            pin: true,
            scrub: 1,
          },
        })
        .to(
          ".zoom-item[data-layer='3']",
          {
            opacity: 1,
            z: 800,
            ease: "power1.inOut",
            force3D: true,
          },
          0
        )
        .to(
          ".zoom-item[data-layer='2']",
          {
            opacity: 1,
            z: 600,
            ease: "power1.inOut",
            force3D: true,
          },
          0
        )
        .to(
          ".zoom-item[data-layer='1']",
          {
            opacity: 1,
            z: 400,
            ease: "power1.inOut",
            force3D: true,
          },
          0
        );

      if (heading) {
        zoomTimeline.to(
          heading,
          {
            opacity: 1,
            z: 50,
            ease: "power1.inOut",
            force3D: true,
          },
          0
        );
      }

      return () => {
        ScrollTrigger.getAll().forEach((trigger) => {
          if (trigger.vars?.trigger === zoomContainer) {
            trigger.kill();
          }
        });
        zoomTimeline.kill();
      };
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="w-full bg-transparent relative" style={{ zIndex: 10, isolation: 'isolate' }}>
      <style>{`
        .zoom-container {
          height: 100vh;
          overflow: hidden;
          position: relative;
          perspective: 100vh;
          width: 100vw;
          z-index: 10;
          isolation: isolate;
        }

        .zoom-heading {
          font-size: clamp(3.125rem, 3.464vw + 2.229rem, 5rem);
          line-height: clamp(4.688rem, 3.349vw + 3.821rem, 6.5rem);
          margin: 0;
          text-align: center;
          opacity: 0.1;
          background: linear-gradient(135deg, #FF6B35, #FF6B35, #FF6B35);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate3d(-50%, -50%, -2000px);
          white-space: nowrap;
          color: white;
          font-weight: 700;
          z-index: 10;
          will-change: transform, opacity;
        }

        .zoom-item {
          position: absolute;
          transform-origin: center center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 1.5rem;
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
          left: 50%;
          top: 50%;
          will-change: transform, opacity;
        }

        .zoom-item:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .zoom-item[data-layer="3"] {
          opacity: 0.6;
          z-index: 3;
        }

        .zoom-item[data-layer="2"] {
          opacity: 0.4;
          z-index: 2;
        }

        .zoom-item[data-layer="1"] {
          opacity: 0.2;
          z-index: 1;
        }

        .tech-icon {
          font-size: 3rem;
          margin-bottom: 0.5rem;
        }

        .tech-name {
          color: white;
          font-size: 1rem;
          font-weight: 600;
          text-align: center;
        }

        /* Perfect circular arrangement - 10 items evenly spaced (36° apart) */
        /* Radius: 35vh, starting from top (0°) */
        .zoom-item:nth-child(2) {
          /* 0° - Top */
          transform: translate3d(calc(-50% + 0vh), calc(-50% - 35vh), 0);
        }

        .zoom-item:nth-child(3) {
          /* 36° */
          transform: translate3d(calc(-50% + 20.57vh), calc(-50% - 28.32vh), 0);
        }

        .zoom-item:nth-child(4) {
          /* 72° */
          transform: translate3d(calc(-50% + 33.29vh), calc(-50% - 10.82vh), 0);
        }

        .zoom-item:nth-child(5) {
          /* 108° */
          transform: translate3d(calc(-50% + 33.29vh), calc(-50% + 10.82vh), 0);
        }

        .zoom-item:nth-child(6) {
          /* 144° */
          transform: translate3d(calc(-50% + 20.57vh), calc(-50% + 28.32vh), 0);
        }

        .zoom-item:nth-child(7) {
          /* 180° - Bottom */
          transform: translate3d(calc(-50% + 0vh), calc(-50% + 35vh), 0);
        }

        .zoom-item:nth-child(8) {
          /* 216° */
          transform: translate3d(calc(-50% - 20.57vh), calc(-50% + 28.32vh), 0);
        }

        .zoom-item:nth-child(9) {
          /* 252° */
          transform: translate3d(calc(-50% - 33.29vh), calc(-50% + 10.82vh), 0);
        }

        .zoom-item:nth-child(10) {
          /* 288° */
          transform: translate3d(calc(-50% - 33.29vh), calc(-50% - 10.82vh), 0);
        }

        .zoom-item:nth-child(11) {
          /* 324° */
          transform: translate3d(calc(-50% - 20.57vh), calc(-50% - 28.32vh), 0);
        }

        /* Uniform sizing for all items */
        .zoom-item {
          width: 10vw;
          min-width: 100px;
        }

        @media (max-width: 1024px) {
          .zoom-item {
            padding: 1rem;
            width: 9vw;
            min-width: 90px;
          }

          .tech-icon {
            font-size: 2rem;
          }

          .tech-name {
            font-size: 0.875rem;
          }

          /* Reduce radius for tablet - maintain circular pattern (10 items, 36° apart) */
          .zoom-item:nth-child(2) {
            transform: translate3d(calc(-50% + 0vh), calc(-50% - 30vh), 0);
          }
          .zoom-item:nth-child(3) {
            transform: translate3d(calc(-50% + 17.63vh), calc(-50% - 24.27vh), 0);
          }
          .zoom-item:nth-child(4) {
            transform: translate3d(calc(-50% + 28.53vh), calc(-50% - 9.27vh), 0);
          }
          .zoom-item:nth-child(5) {
            transform: translate3d(calc(-50% + 28.53vh), calc(-50% + 9.27vh), 0);
          }
          .zoom-item:nth-child(6) {
            transform: translate3d(calc(-50% + 17.63vh), calc(-50% + 24.27vh), 0);
          }
          .zoom-item:nth-child(7) {
            transform: translate3d(calc(-50% + 0vh), calc(-50% + 30vh), 0);
          }
          .zoom-item:nth-child(8) {
            transform: translate3d(calc(-50% - 17.63vh), calc(-50% + 24.27vh), 0);
          }
          .zoom-item:nth-child(9) {
            transform: translate3d(calc(-50% - 28.53vh), calc(-50% + 9.27vh), 0);
          }
          .zoom-item:nth-child(10) {
            transform: translate3d(calc(-50% - 28.53vh), calc(-50% - 9.27vh), 0);
          }
          .zoom-item:nth-child(11) {
            transform: translate3d(calc(-50% - 17.63vh), calc(-50% - 24.27vh), 0);
          }
        }

        @media (max-width: 768px) {
          .zoom-heading {
            font-size: clamp(2rem, 5vw + 1rem, 3rem);
            line-height: clamp(2.5rem, 5vw + 1.5rem, 3.5rem);
          }

          .zoom-item {
            padding: 0.75rem;
            width: 8vw;
            min-width: 70px;
          }

          .tech-icon {
            font-size: 1.5rem;
          }

          .tech-name {
            font-size: 0.75rem;
          }

          /* Further reduce radius for mobile - maintain circular pattern (10 items, 36° apart) */
          .zoom-item:nth-child(2) {
            transform: translate3d(calc(-50% + 0vh), calc(-50% - 25vh), 0);
          }
          .zoom-item:nth-child(3) {
            transform: translate3d(calc(-50% + 14.70vh), calc(-50% - 20.23vh), 0);
          }
          .zoom-item:nth-child(4) {
            transform: translate3d(calc(-50% + 23.78vh), calc(-50% - 7.73vh), 0);
          }
          .zoom-item:nth-child(5) {
            transform: translate3d(calc(-50% + 23.78vh), calc(-50% + 7.73vh), 0);
          }
          .zoom-item:nth-child(6) {
            transform: translate3d(calc(-50% + 14.70vh), calc(-50% + 20.23vh), 0);
          }
          .zoom-item:nth-child(7) {
            transform: translate3d(calc(-50% + 0vh), calc(-50% + 25vh), 0);
          }
          .zoom-item:nth-child(8) {
            transform: translate3d(calc(-50% - 14.70vh), calc(-50% + 20.23vh), 0);
          }
          .zoom-item:nth-child(9) {
            transform: translate3d(calc(-50% - 23.78vh), calc(-50% + 7.73vh), 0);
          }
          .zoom-item:nth-child(10) {
            transform: translate3d(calc(-50% - 23.78vh), calc(-50% - 7.73vh), 0);
          }
          .zoom-item:nth-child(11) {
            transform: translate3d(calc(-50% - 14.70vh), calc(-50% - 20.23vh), 0);
          }
        }
      `}</style>

      <div className="zoom-container">
        <h2 ref={headingRef} className="zoom-heading">
          Industry-Current<br />Technology Stack
        </h2>
        {technologies.map((tech, index) => (
          <div
            key={tech.name}
            className="zoom-item"
            data-layer={tech.layer}
          >
            <div className="tech-icon">{tech.icon}</div>
            <div className="tech-name">{tech.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechnologyStack;

