"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface Course {
  id: number;
  title: string;
  duration: string;
  level: string;
  description: string;
  color: string;
}

const courses: Course[] = [
  {
    id: 1,
    title: "AI for Healthcare",
    duration: "6 Months",
    level: "Intermediate to Advanced",
    description:
      "Design diagnostic, triage, and hospital automation systems using real hospital datasets and compliance workflows.",
    color: "255,90,80",
  },
  {
    id: 2,
    title: "AI for E-commerce",
    duration: "5 Months",
    level: "Intermediate",
    description:
      "Build recommendation engines, demand forecasting models, and intelligent search tuned for retail and D2C brands.",
    color: "125,250,225",
  },
  {
    id: 3,
    title: "AI for Banking & FinTech",
    duration: "6 Months",
    level: "Advanced",
    description:
      "Create credit scoring, fraud detection, and regulatory reporting pipelines aligned with RBI and global standards.",
    color: "225,150,225",
  },
  {
    id: 4,
    title: "AI for Education & EdTech",
    duration: "4 Months",
    level: "Intermediate",
    description:
      "Develop adaptive learning platforms, assessment analytics, and student success tools for classrooms and LMS products.",
    color: "255,90,80",
  },
  {
    id: 5,
    title: "AI for Social Media & Marketing",
    duration: "5 Months",
    level: "Intermediate",
    description:
      "Ship content intelligence, sentiment monitoring, and campaign automation engines for modern marketing teams.",
    color: "125,250,225",
  },
];

const CourseCarousel = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      const cards = carouselRef.current?.querySelectorAll(".course-card");
      if (!cards || cards.length === 0) return;

      const tl = gsap
        .timeline({ defaults: { duration: 2 } })
        .set(".course-card", {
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
          ".course-card",
          {
            z: 10,
            rotateX: -3,
            stagger: -1,
          },
          0
        )
        .to(
          ".course-card",
          {
            yPercent: 100,
            stagger: -1,
            ease: "back.in(2)",
          },
          0
        )
        .to(
          ".course-card",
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
          ".course-card",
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
          ".course-card",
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
        .course-carousel-container {
          width: 100%;
          min-height: 700vh;
        }

        .course-carousel {
          width: 100vw;
          height: 100vh;
          perspective: 300px;
          overflow: hidden;
          opacity: 0;
          position: relative;
        }

        .course-card {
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

        .course-card-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .course-title {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          line-height: 1.2;
        }

        .course-meta {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
        }

        .course-meta-item {
          font-size: 0.9rem;
          opacity: 0.9;
          padding: 0.5rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 20px;
          backdrop-filter: blur(10px);
        }

        .course-description {
          font-size: 1.1rem;
          line-height: 1.6;
          opacity: 0.95;
          margin-bottom: 2rem;
        }

        .course-button {
          padding: 1rem 2rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 8px;
          color: #fff;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
          width: 100%;
          text-align: center;
        }

        .course-button:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.4);
          transform: translateY(-2px);
        }

        @media (max-width: 768px) {
          .course-card {
            width: 85%;
            max-width: 350px;
            padding: 1.5rem;
          }

          .course-title {
            font-size: 1.8rem;
          }

          .course-description {
            font-size: 1rem;
          }

          .course-meta-item {
            font-size: 0.8rem;
            padding: 0.4rem 0.8rem;
          }
        }
      `}</style>

      <div className="course-carousel-container">
        <div ref={carouselRef} className="course-carousel">
          {courses.map((course) => (
            <div key={course.id} className="course-card">
              <div className="course-card-content">
                <h3 className="course-title">{course.title}</h3>
                <div className="course-meta">
                  <span className="course-meta-item">{course.duration}</span>
                  <span className="course-meta-item">{course.level}</span>
                </div>
                <p className="course-description">{course.description}</p>
              </div>
              <button className="course-button">Learn More</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseCarousel;

