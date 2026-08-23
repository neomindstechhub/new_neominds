"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface Project {
  id: number;
  name: string;
  domain: string;
  technologies: string;
  description: string;
  color: string;
}

const projects: Project[] = [
  {
    id: 1,
    name: "Hospital Diagnostic System",
    domain: "Healthcare",
    technologies: "Python, TensorFlow, Medical Imaging",
    description:
      "Built an AI-powered diagnostic system for a leading hospital using real patient data. Includes triage automation, X-ray analysis, and compliance reporting for HIPAA standards.",
    color: "255,107,53", // Orange
  },
  {
    id: 2,
    name: "E-commerce Recommendation Engine",
    domain: "E-commerce",
    technologies: "Python, Scikit-learn, AWS",
    description:
      "Developed a personalized product recommendation system for a D2C brand. Increased conversion rates by 35% using collaborative filtering and real-time analytics.",
    color: "255,140,66", // Orange light
  },
  {
    id: 3,
    name: "Fraud Detection Pipeline",
    domain: "Banking & FinTech",
    technologies: "Python, PyTorch, PostgreSQL",
    description:
      "Created a real-time fraud detection system for a financial institution. Processes 10,000+ transactions per minute with 99.2% accuracy, aligned with RBI compliance requirements.",
    color: "255,107,53", // Orange
  },
  {
    id: 4,
    name: "Adaptive Learning Platform",
    domain: "Education",
    technologies: "Python, NLP, Cloud ML",
    description:
      "Designed an intelligent learning management system that adapts to student performance. Features automated assessment, progress tracking, and personalized learning paths.",
    color: "255,107,53", // Orange
  },
  {
    id: 5,
    name: "Social Media Sentiment Analyzer",
    domain: "Marketing",
    technologies: "Python, BERT, API Integration",
    description:
      "Built a sentiment monitoring tool for marketing teams. Analyzes 50,000+ social media posts daily, providing real-time brand sentiment and campaign performance insights.",
    color: "255,140,66", // Orange light
  },
];

const LiveProjectsShowcase = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      const cards = carouselRef.current?.querySelectorAll(".project-card");
      if (!cards || cards.length === 0) return;

      const tl = gsap
        .timeline({ defaults: { duration: 2 } })
        .set(".project-card", {
          backgroundColor: "#1a1a1a",
          backgroundImage: (i, t, a) =>
            i === a.length - 1
              ? "radial-gradient(ellipse at 330px 120px, rgba(255,255,255,0.05) 30%, rgba(0,0,0,0.8) 150%)"
              : "radial-gradient(ellipse at 2500px -400px, rgba(255,255,255,0.05) 0%, rgba(0,0,0,0.6) 60%)",
          transformOrigin: "50% 999px -100px",
          backdropFilter: "blur(20px)",
          x: "-50%",
          y: "-45%",
          z: -500,
          rotateX: 2,
        })
        .to(
          ".project-card",
          {
            z: 10,
            rotateX: -3,
            stagger: -1,
          },
          0
        )
        .to(
          ".project-card",
          {
            yPercent: 100,
            stagger: -1,
            ease: "back.in(2)",
          },
          0
        )
        .to(
          ".project-card",
          {
            duration: 1,
            backdropFilter: "blur(8px)",
            backgroundImage:
              "radial-gradient(ellipse at 150px 250px, rgba(255,255,255,0.08) 80%, rgba(0,0,0,0.9) 300%)",
            stagger: -1,
            ease: "power3.in",
          },
          0
        )
        .to(
          ".project-card",
          {
            duration: 1,
            backdropFilter: "blur(1px)",
            backgroundImage:
              "radial-gradient(ellipse at -1000px 500px, rgba(255,255,255,0.05) 0%, rgba(0,0,0,0.7) 50%)",
            stagger: -1,
            ease: "sine.in",
          },
          1
        )
        .to(
          ".project-card",
          {
            duration: 0.1,
            autoAlpha: 0,
            stagger: -1,
          },
          1.9
        )
        .pause(1);

      // Initial animation
      gsap
        .timeline()
        .to(
          carouselRef.current,
          { duration: 0.8, opacity: 1, ease: "power2.inOut" },
          0
        )
        .fromTo(
          tl,
          { progress: 1 },
          {
            duration: 1.5,
            progress: 0.07,
            ease: "expo",
            onComplete: initScrollTrigger,
          },
          0
        );

      function initScrollTrigger() {
        if (document.body) {
          gsap.set(document.body, { overflow: "scroll" });
        }

        gsap.to(tl, {
          progress: 1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "0 0",
            end: "100% 100%",
            scrub: true,
            pin: carouselRef.current,
          },
        });
      }

      return () => {
        ScrollTrigger.getAll().forEach((trigger) => {
          if (trigger.vars?.trigger === containerRef.current) {
            trigger.kill();
          }
        });
        tl.kill();
      };
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="w-full bg-transparent relative">
      <style>{`
        .projects-carousel-container {
          width: 100%;
          min-height: 700vh;
        }

        .projects-carousel {
          width: 100vw;
          height: 100vh;
          perspective: 300px;
          overflow: hidden;
          opacity: 0;
          position: relative;
        }

        .project-card {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 60%;
          height: 80%;
          max-width: 400px;
          max-height: 600px;
          border-radius: 10px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 2rem;
          font-family: system-ui, -apple-system, sans-serif;
          color: #fff;
          box-shadow: 
            0 20px 60px rgba(0, 0, 0, 0.6),
            0 10px 30px rgba(0, 0, 0, 0.4),
            0 0 0 1px rgba(255, 255, 255, 0.05) inset,
            0 2px 8px rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .project-card-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .project-name {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          line-height: 1.2;
          background: linear-gradient(135deg, #FF6B35, #FF8C42, #FF6B35);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .project-meta {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
        }

        .project-meta-item {
          font-size: 0.9rem;
          opacity: 0.9;
          padding: 0.5rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 20px;
          backdrop-filter: blur(10px);
        }

        .project-domain {
          border-color: rgba(255, 107, 53, 0.4);
          color: #FF6B35;
        }

        .project-technologies {
          border-color: rgba(255, 107, 53, 0.4);
          color: #FF6B35;
        }

        .project-description {
          font-size: 1.1rem;
          line-height: 1.6;
          opacity: 0.95;
          margin-bottom: 2rem;
        }

        .project-button {
          padding: 1rem 2rem;
          background: rgba(255, 107, 53, 0.1);
          border: 1px solid rgba(255, 107, 53, 0.3);
          border-radius: 8px;
          color: #FF6B35;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
          width: 100%;
          text-align: center;
        }

        .project-button:hover {
          background: rgba(255, 107, 53, 0.2);
          border-color: rgba(255, 107, 53, 0.5);
          transform: translateY(-2px);
          box-shadow: 0 0 20px rgba(255, 107, 53, 0.3);
        }

        @media (max-width: 768px) {
          .project-card {
            width: 85%;
            max-width: 350px;
            padding: 1.5rem;
          }

          .project-name {
            font-size: 1.8rem;
          }

          .project-description {
            font-size: 1rem;
          }

          .project-meta-item {
            font-size: 0.8rem;
            padding: 0.4rem 0.8rem;
          }
        }
      `}</style>

      <div className="projects-carousel-container">
        <div ref={carouselRef} className="projects-carousel">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-card-content">
                <h3 className="project-name">{project.name}</h3>
                <div className="project-meta">
                  <span className="project-meta-item project-domain">{project.domain}</span>
                  <span className="project-meta-item project-technologies">{project.technologies}</span>
                </div>
                <p className="project-description">{project.description}</p>
              </div>
              <button className="project-button">View Project Details</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LiveProjectsShowcase;

