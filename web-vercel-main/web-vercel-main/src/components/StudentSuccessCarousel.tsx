"use client";

import { useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SuccessStory {
  id: number;
  number: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

const successStories: SuccessStory[] = [
  {
    id: 1,
    number: "01",
    title: "Rahul Sharma",
    subtitle: "AI Engineer at Microsoft | ₹8.5 LPA",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
    alt: "Rahul Sharma - AI Engineer at Microsoft",
  },
  {
    id: 2,
    number: "02",
    title: "Priya Reddy",
    subtitle: "Healthcare AI Specialist at Apollo | ₹7.2 LPA",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&h=600&fit=crop",
    alt: "Priya Reddy - Healthcare AI Specialist",
  },
  {
    id: 3,
    number: "03",
    title: "Arjun Mehta",
    subtitle: "E-commerce AI Engineer at Flipkart | ₹9.0 LPA",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&h=600&fit=crop",
    alt: "Arjun Mehta - E-commerce AI Engineer",
  },
  {
    id: 4,
    number: "04",
    title: "Ananya Das",
    subtitle: "Banking AI Analyst at HDFC | ₹6.8 LPA",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&h=600&fit=crop",
    alt: "Ananya Das - Banking AI Analyst",
  },
  {
    id: 5,
    number: "05",
    title: "Vikram Singh",
    subtitle: "Gen AI Engineer at TCS | ₹7.5 LPA",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&h=600&fit=crop",
    alt: "Vikram Singh - Gen AI Engineer",
  },
  {
    id: 6,
    number: "06",
    title: "Sneha Patel",
    subtitle: "Data Scientist at Accenture | ₹8.0 LPA",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&h=600&fit=crop",
    alt: "Sneha Patel - Data Scientist",
  },
  {
    id: 7,
    number: "07",
    title: "Karan Malhotra",
    subtitle: "AI Product Manager at Infosys | ₹9.5 LPA",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
    alt: "Karan Malhotra - AI Product Manager",
  },
  {
    id: 8,
    number: "08",
    title: "Divya Nair",
    subtitle: "EdTech AI Specialist at BYJU'S | ₹7.8 LPA",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&h=600&fit=crop",
    alt: "Divya Nair - EdTech AI Specialist",
  },
];

const StudentSuccessCarousel = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const currentIndexRef = useRef(1);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      const carousel = carouselRef.current;
      if (!carousel) return;

      const itemDescriptions = carousel.querySelectorAll(".item-description");
      const chambers = carousel.querySelectorAll(".chamber");
      const totalSlides = chambers.length;

      function updateCarousel(animate = true) {
        const currentIndex = currentIndexRef.current;

        chambers.forEach((chamber, index) => {
          const slideIndex = index + 1;
          const element = chamber as HTMLElement;
          element.classList.remove(
            "active",
            "prev",
            "next",
            "hidden-up",
            "hidden-down"
          );

          if (slideIndex === currentIndex) {
            element.classList.add("active");
          } else if (slideIndex === currentIndex - 1 && currentIndex > 1) {
            element.classList.add("prev");
          } else if (
            slideIndex === currentIndex + 1 &&
            currentIndex < totalSlides
          ) {
            element.classList.add("next");
          } else {
            if (slideIndex < currentIndex) {
              element.classList.add("hidden-up");
            } else {
              element.classList.add("hidden-down");
            }
          }
        });

        itemDescriptions.forEach((desc, index) => {
          const element = desc as HTMLElement;
          element.classList.remove("active");
          if (index + 1 === currentIndex) {
            element.classList.add("active");
            if (animate) {
              gsap.fromTo(
                element,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
              );
            }
          }
        });
      }

      // Initialize
      updateCarousel(false);

      // ScrollTrigger implementation
      let scrollTween = gsap.to({}, {
        ease: "none",
        scrollTrigger: {
          trigger: carousel,
          start: "center center",
          end: `+=${totalSlides * 500}vh`,
          pin: carousel,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const progress = self.progress;
            const slideProgress = progress * (totalSlides - 1);
            const targetSlide = Math.round(slideProgress) + 1;

            if (
              targetSlide !== currentIndexRef.current &&
              targetSlide >= 1 &&
              targetSlide <= totalSlides
            ) {
              currentIndexRef.current = targetSlide;
              updateCarousel(false);
            }
          },
        },
      });

      return () => {
        scrollTween?.kill();
        ScrollTrigger.getAll().forEach((trigger) => {
          if (trigger.vars?.trigger === carousel) {
            trigger.kill();
          }
        });
      };
    },
    { scope: carouselRef }
  );

  return (
    <div ref={carouselRef} className="cylinder-carousel">
      <style>{`
        .cylinder-carousel {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;
          gap: 40px;
          min-height: 100vh;
          padding: 2rem;
          background: transparent;
        }

        .item-descriptions {
          flex: 1;
          max-width: 500px;
        }

        .item-description {
          display: none;
          opacity: 0;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          transform: translateY(20px);
        }

        .item-description.active {
          display: block;
          opacity: 1;
          transform: translateY(0);
        }

        .item-description p {
          margin: 0 0 10px 0;
        }

        .item-description p:first-child {
          font-size: clamp(3rem, 4.16vw, 6rem);
          line-height: 1;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.6);
          font-family: system-ui, -apple-system, sans-serif;
        }

        .item-description p.title {
          font-family: system-ui, -apple-system, sans-serif;
          font-size: clamp(2rem, 4.16vw, 5rem);
          line-height: 1.2;
          color: #fff;
          font-weight: 600;
        }

        .cylinder {
          flex: 1;
          position: relative;
          height: 52vw;
          max-height: 600px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding-right: 1.5rem;
          padding-left: 3rem;
          cursor: grab;
        }

        .cylinder:active {
          cursor: grabbing;
        }

        .carousel-navigation {
          position: absolute;
          top: 35%;
          left: 0;
          z-index: 4;
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .carousel-previous,
        .carousel-next {
          cursor: pointer;
          width: 2.5rem;
          height: 2.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
          transition: all 0.3s ease;
        }

        .carousel-previous:hover,
        .carousel-next:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.4);
          transform: scale(1.1);
        }

        .carousel-previous span,
        .carousel-next span {
          display: none;
        }

        .carousel-previous::before {
          content: "←";
          color: #fff;
          font-size: 1.2rem;
          font-weight: bold;
        }

        .carousel-next::after {
          content: "→";
          color: #fff;
          font-size: 1.2rem;
          font-weight: bold;
        }

        .chamber {
          position: absolute;
          transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          opacity: 0;
          z-index: 1;
          will-change: transform, opacity;
        }

        .chamber.active {
          opacity: 1;
          z-index: 3;
          transform: scale(1);
        }

        .chamber.prev {
          opacity: 0.6;
          transform: rotate(15deg) translate(-10%, -135%) scale(0.9);
          z-index: 2;
        }

        .chamber.next {
          opacity: 0.6;
          transform: rotate(-15deg) translate(-10%, 135%) scale(0.9);
          z-index: 2;
        }

        .chamber.hidden-up {
          opacity: 0;
          transform: rotate(20deg) translate(-15%, -270%);
          z-index: 0;
        }

        .chamber.hidden-down {
          opacity: 0;
          transform: rotate(-20deg) translate(-15%, 270%);
          z-index: 0;
        }

        @media (max-width: 768px) {
          .chamber.prev {
            opacity: 0;
            visibility: hidden;
          }

          .chamber.next {
            opacity: 0;
            visibility: hidden;
          }

          .chamber.hidden-up {
            transform: rotate(15deg) translate(-12%, -250%);
          }

          .chamber.hidden-down {
            transform: rotate(-15deg) translate(-12%, 250%);
          }
        }

        @media (max-width: 480px) {
          .chamber.prev {
            opacity: 0;
            visibility: hidden;
          }

          .chamber.next {
            opacity: 0;
            visibility: hidden;
          }

          .chamber.hidden-up {
            transform: rotate(12deg) translate(-10%, -230%);
          }

          .chamber.hidden-down {
            transform: rotate(-12deg) translate(-10%, 230%);
          }
        }

        .chamber img {
          width: 45vw;
          max-width: 600px;
          height: auto;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 
            0 20px 60px rgba(0, 0, 0, 0.6),
            0 10px 30px rgba(0, 0, 0, 0.4);
        }

        @media (max-width: 1024px) {
          .cylinder-carousel {
            flex-direction: column;
            gap: 30px;
            padding: 1.5rem;
            min-height: auto;
          }

          .item-descriptions {
            max-width: 100%;
            text-align: center;
            order: 1;
          }

          .cylinder {
            height: 50vw;
            max-height: 400px;
            padding-left: 1.5rem;
            padding-right: 1rem;
            order: 2;
          }

          .chamber img {
            width: 55vw;
            max-width: 450px;
          }
        }

        @media (max-width: 768px) {
          .cylinder-carousel {
            padding: 1rem;
            gap: 20px;
            min-height: auto;
          }

          .item-descriptions {
            padding: 0 1rem;
          }

          .item-description {
            padding-bottom: 1rem;
          }

          .item-description p:first-child {
            font-size: clamp(2rem, 8vw, 3.5rem);
            margin-bottom: 0.5rem;
          }

          .item-description p.title {
            font-size: clamp(1.25rem, 5vw, 2.5rem);
            margin-bottom: 0.5rem;
          }

          .cylinder {
            height: 70vw;
            max-height: 400px;
            min-height: 320px;
            padding-left: 1rem;
            padding-right: 0.5rem;
            overflow: visible;
          }

          .chamber img {
            width: 65vw;
            max-width: 350px;
          }

          .carousel-navigation {
            top: 30%;
            left: 0.5rem;
          }

          .carousel-previous,
          .carousel-next {
            width: 2rem;
            height: 2rem;
            font-size: 1rem;
          }
        }

        @media (max-width: 480px) {
          .cylinder-carousel {
            padding: 0.75rem;
            gap: 15px;
          }

          .item-description p:first-child {
            font-size: clamp(1.75rem, 10vw, 2.5rem);
          }

          .item-description p.title {
            font-size: clamp(1rem, 5.5vw, 2rem);
          }

          .cylinder {
            height: 80vw;
            max-height: 400px;
            min-height: 350px;
            padding-left: 0.75rem;
            padding-right: 0.25rem;
            overflow: visible;
          }

          .chamber img {
            width: 70vw;
            max-width: 300px;
          }

          .carousel-navigation {
            top: 25%;
            left: 0.25rem;
          }

          .carousel-previous,
          .carousel-next {
            width: 1.75rem;
            height: 1.75rem;
            font-size: 0.9rem;
          }
        }
      `}</style>

      <div className="item-descriptions">
        {successStories.map((story) => (
          <div
            key={story.id}
            className={`item-description ${story.id === 1 ? "active" : ""}`}
            data-index={story.id}
          >
            <p>{story.number}</p>
            <p className="title">{story.title}</p>
            <p className="title">{story.subtitle}</p>
          </div>
        ))}
      </div>

      <div className="cylinder">
        {successStories.map((story, index) => {
          let className = "chamber";
          if (index === 0) className += " active";
          else if (index === 1) className += " next";
          else className += " hidden-down";

          return (
            <div
              key={story.id}
              className={className}
              data-index={story.id}
            >
              <img
                src={story.image}
                alt={story.alt}
                loading="lazy"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StudentSuccessCarousel;

