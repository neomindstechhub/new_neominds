"use client";
import React, { useRef, useEffect, useCallback, useState } from "react";

const teamMembers = [
  {
    name: "Shaik Asgar",
    role: "Founder and Lead AI Engineer",
    description: "Visionary leader building the future of AI education. Passionate about transforming careers through real-world AI training.",
    image: "/images/asgar.jpg",
  },
  {
    name: "Mohd Abdul Khadar",
    role: "Co-Founder and AI Engineer",
    description: "Active AI engineer building production systems. Teaching what companies actually need right now.",
    image: "/images/khadar.jpg",
  },
  {
    name: "Kulsum Moosvi",
    role: "AI Project Manager",
    description: "Expert in managing AI projects from concept to deployment. Ensures students work on real, impactful projects.",
    image: "/images/kulsum.jpg",
  },
  {
    name: "Zainab Moosvi",
    role: "AI Product Manager",
    description: "Product strategist shaping AI solutions. Guides students in building products that solve real business problems.",
    image: "/images/zainab.jpg",
  },
  {
    name: "Mohd Abdul Rahman",
    role: "AI Digital Marketing Analyst",
    description: "Expert in AI-powered digital marketing strategies. Teaches students how to leverage AI for SEO, social media analytics, and campaign optimization.",
    image: "/images/rahman.jpg",
  },
];

export default function TeamCarousel() {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const autoScrollIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const userInteractionTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isUserInteractingRef = useRef(false);
  const isProgrammaticScrollRef = useRef(false);
  const isScrollingRef = useRef(false);
  const scrollEndTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const infiniteLoopTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const currentTargetIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  // Calculate which card is in the center
  const updateActiveIndex = useCallback(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const items = carousel.querySelectorAll(".team-item");
    if (items.length === 0) return;

    const carouselRect = carousel.getBoundingClientRect();
    const carouselCenter = carouselRect.left + carouselRect.width / 2;
    
    let closestIndex = 0;
    let closestDistance = Infinity;

    items.forEach((item, index) => {
      const itemRect = item.getBoundingClientRect();
      const itemCenter = itemRect.left + itemRect.width / 2;
      const distance = Math.abs(carouselCenter - itemCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    // Map to real index (since we have duplicates)
    const realIndex = closestIndex % teamMembers.length;
    setActiveIndex(realIndex);
  }, []);

  const scrollToIndex = useCallback((index: number, isUserAction = false) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const items = carousel.querySelectorAll(".team-item");
    if (items.length === 0) {
      // Retry after a short delay if items aren't ready
      setTimeout(() => scrollToIndex(index, isUserAction), 100);
      return;
    }

    // Normalize index to valid range
    const normalizedIndex = index % teamMembers.length;
    currentTargetIndexRef.current = normalizedIndex;

    // Scroll to the item in the middle set (for infinite loop)
    const targetIndex = normalizedIndex + teamMembers.length;
    const targetItem = items[targetIndex] as HTMLElement;
    if (!targetItem) {
      // Retry after a short delay if target item isn't ready
      setTimeout(() => scrollToIndex(index, isUserAction), 100);
      return;
    }

    const carouselRect = carousel.getBoundingClientRect();
    const itemRect = targetItem.getBoundingClientRect();
    const scrollLeft = carousel.scrollLeft;
    const targetLeft = scrollLeft + (itemRect.left - carouselRect.left) - (carouselRect.width / 2) + (itemRect.width / 2);

    // Mark as programmatic scroll if not user action
    if (!isUserAction) {
      isProgrammaticScrollRef.current = true;
      isScrollingRef.current = true;
    }

    carousel.scrollTo({
      left: targetLeft,
      behavior: "smooth",
    });

    // Reset programmatic flag after scroll animation completes
    if (!isUserAction) {
      setTimeout(() => {
        isScrollingRef.current = false;
        setTimeout(() => {
          isProgrammaticScrollRef.current = false;
        }, 100);
      }, 1000); // Smooth scroll typically takes ~500-1000ms
    }
  }, []);

  const scrollToNext = useCallback(() => {
    if (isUserInteractingRef.current) return;
    
    // Continuously increment without modulo - let infinite loop handle the visual reset
    const nextIndex = (currentTargetIndexRef.current + 1) % teamMembers.length;
    currentTargetIndexRef.current = nextIndex;
    scrollToIndex(nextIndex);
  }, [scrollToIndex]);

  const startAutoScroll = useCallback(() => {
    if (autoScrollIntervalRef.current) {
      clearInterval(autoScrollIntervalRef.current);
    }

    // Auto-scroll every 1 second for continuous engagement
    autoScrollIntervalRef.current = setInterval(() => {
      if (!isUserInteractingRef.current) {
        scrollToNext();
      }
    }, 1000);
  }, [scrollToNext]);

  const stopAutoScroll = useCallback(() => {
    if (autoScrollIntervalRef.current) {
      clearInterval(autoScrollIntervalRef.current);
      autoScrollIntervalRef.current = null;
    }
  }, []);

  const handleUserInteraction = useCallback(() => {
    // Don't treat programmatic scrolls as user interaction
    if (isProgrammaticScrollRef.current) return;

    isUserInteractingRef.current = true;
    stopAutoScroll();

    if (userInteractionTimeoutRef.current) {
      clearTimeout(userInteractionTimeoutRef.current);
    }

    // Resume auto-scroll after 5 seconds of no interaction for continuous flow
    userInteractionTimeoutRef.current = setTimeout(() => {
      isUserInteractingRef.current = false;
      startAutoScroll();
    }, 5000);
  }, [stopAutoScroll, startAutoScroll]);

  const handleCardClick = useCallback((index: number) => {
    // Stop auto-scroll when clicking on a card
    isUserInteractingRef.current = true;
    stopAutoScroll();
    
    // Clear any existing timeout
    if (userInteractionTimeoutRef.current) {
      clearTimeout(userInteractionTimeoutRef.current);
    }
    
    // Scroll to the clicked card
    scrollToIndex(index, true);
    
    // Resume auto-scroll after 8 seconds of no interaction
    userInteractionTimeoutRef.current = setTimeout(() => {
      isUserInteractingRef.current = false;
      startAutoScroll();
    }, 8000);
  }, [stopAutoScroll, startAutoScroll, scrollToIndex]);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    // Wait for DOM to be ready and items to be rendered
    const initScroll = setTimeout(() => {
      // Initialize: scroll to first item in the middle set
      currentTargetIndexRef.current = 0;
      scrollToIndex(0);
      
      // Initial update after scroll
      setTimeout(() => {
        updateActiveIndex();
      }, 300);
    }, 300);

    // Start auto-scroll after initial setup
    const initTimeout = setTimeout(() => {
      startAutoScroll();
    }, 2500);

    // Handle infinite loop - jump seamlessly when reaching clones
    const handleInfiniteLoop = () => {
      // Don't check during smooth scrolling animations
      if (isScrollingRef.current) return;

      const items = carousel.querySelectorAll(".team-item");
      if (items.length === 0) return;

      const scrollLeft = carousel.scrollLeft;
      
      // Calculate actual item width more accurately
      const firstItem = items[0] as HTMLElement;
      const secondItem = items[1] as HTMLElement;
      if (!firstItem || !secondItem) return;

      const firstRect = firstItem.getBoundingClientRect();
      const secondRect = secondItem.getBoundingClientRect();
      const itemWidth = firstRect.width;
      const gap = secondRect.left - firstRect.right;
      const itemWithGap = itemWidth + gap;
      const realContentWidth = teamMembers.length * itemWithGap;

      // Tuned: 100px threshold (was 50px) - less sensitive, prevents premature jumps
      const threshold = 100;

      // If scrolled past the middle set (into last set), jump back to middle set
      if (scrollLeft >= realContentWidth * 2 - threshold) {
        carousel.scrollTo({
          left: scrollLeft - realContentWidth,
          behavior: "auto",
        });
      }
      // If scrolled before middle set (into first set), jump to middle set
      else if (scrollLeft <= threshold) {
        carousel.scrollTo({
          left: scrollLeft + realContentWidth,
          behavior: "auto",
        });
      }
    };

    // Handle scroll events
    const handleScroll = () => {
      updateActiveIndex();
      handleUserInteraction();

      // Clear existing timeout
      if (scrollEndTimeoutRef.current) {
        clearTimeout(scrollEndTimeoutRef.current);
      }

      // Detect scroll end - wait for scroll to finish before checking infinite loop
      // Tuned: 300ms delay - waits for scroll momentum to settle
      scrollEndTimeoutRef.current = setTimeout(() => {
        handleInfiniteLoop();
      }, 300);

      // Debounce infinite loop check during active scrolling
      // Tuned: 150ms debounce (was 100ms) - prevents excessive checks
      if (infiniteLoopTimeoutRef.current) {
        clearTimeout(infiniteLoopTimeoutRef.current);
      }
      infiniteLoopTimeoutRef.current = setTimeout(() => {
        if (!isScrollingRef.current) {
          handleInfiniteLoop();
        }
      }, 150);
    };

    const handleTouchStart = () => handleUserInteraction();
    const handleMouseDown = () => handleUserInteraction();
    const handleWheel = () => handleUserInteraction();

    carousel.addEventListener("scroll", handleScroll, { passive: true });
    carousel.addEventListener("touchstart", handleTouchStart, { passive: true });
    carousel.addEventListener("mousedown", handleMouseDown);
    carousel.addEventListener("wheel", handleWheel, { passive: true });

    // Update on resize
    const handleResize = () => {
      updateActiveIndex();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(initScroll);
      clearTimeout(initTimeout);
      stopAutoScroll();
      if (userInteractionTimeoutRef.current) {
        clearTimeout(userInteractionTimeoutRef.current);
      }
      if (scrollEndTimeoutRef.current) {
        clearTimeout(scrollEndTimeoutRef.current);
      }
      if (infiniteLoopTimeoutRef.current) {
        clearTimeout(infiniteLoopTimeoutRef.current);
      }
      carousel.removeEventListener("scroll", handleScroll);
      carousel.removeEventListener("touchstart", handleTouchStart);
      carousel.removeEventListener("mousedown", handleMouseDown);
      carousel.removeEventListener("wheel", handleWheel);
      window.removeEventListener("resize", handleResize);
    };
  }, [updateActiveIndex, handleUserInteraction, startAutoScroll, stopAutoScroll, scrollToIndex, handleCardClick]);

  // Create infinite loop by duplicating items
  const duplicatedMembers = [...teamMembers, ...teamMembers, ...teamMembers];

  return (
    <div className="teams">
      <style>{`
        .teams {
          width: 100%;
          font-family: 'Raleway', sans-serif;
          background: transparent;
        }

        .teams-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
          width: 100%;
          overflow: hidden;
        }

        .team-carousel {
          display: flex;
          overflow-x: auto;
          overflow-y: hidden;
          scroll-snap-type: x mandatory;
          scroll-behavior: smooth;
          scrollbar-width: none;
          -ms-overflow-style: none;
          -webkit-overflow-scrolling: touch;
          padding: 2rem 0 4rem 0;
          gap: 1rem;
          width: 100%;
          position: relative;
        }

        .team-carousel::-webkit-scrollbar {
          display: none;
        }

        .team-item {
          flex: 0 0 calc(33.333% - 0.67rem);
          min-width: 280px;
          max-width: 350px;
          height: auto;
          min-height: 520px;
          padding: 50px 20px;
          margin-bottom: 80px;
          opacity: 0.6;
          transform: scale3d(0.9, 0.9, 1);
          transition: all 0.3s ease-in-out;
          scroll-snap-align: center;
          scroll-snap-stop: always;
          z-index: 1;
          position: relative;
          flex-shrink: 0;
        }

        @media (max-width: 768px) {
          .team-item {
            flex: 0 0 calc(50% - 0.5rem);
            min-width: 240px;
            max-width: 300px;
            min-height: 450px;
            padding: 30px 15px;
            margin-bottom: 60px;
          }
        }

        @media (max-width: 640px) {
          .team-item {
            flex: 0 0 85%;
            min-width: 220px;
            max-width: 280px;
            min-height: 400px;
            padding: 25px 15px;
            margin-bottom: 40px;
          }
        }

        .team-item.active {
          opacity: 1;
          transform: scale3d(1.0, 1.0, 1);
          z-index: 10;
          position: relative;
        }

        @media (max-width: 1170px) {
          .team-item {
            flex: 0 0 calc(50% - 0.5rem);
          }
        }

        @media (max-width: 768px) {
          .team-item {
            flex: 0 0 100%;
            min-width: 100%;
            height: auto;
            padding: 30px 20px;
            margin-bottom: 40px;
          }
        }

        .shadow-effect {
          background: linear-gradient(
            to bottom right, 
            rgba(255, 255, 255, 0.12), 
            rgba(255, 255, 255, 0.08),
            rgba(0, 0, 0, 0.5)
          );
          padding: 30px 20px;
          border-radius: 24px;
          text-align: center;
          border: 1px solid rgba(255, 255, 255, 0.15);
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.4),
            0 0 0 1px rgba(255, 255, 255, 0.1) inset,
            0 1px 0 rgba(255, 255, 255, 0.15) inset;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(20px) saturate(180%);
          -webkit-backdrop-filter: blur(20px) saturate(180%);
          transition: all 0.3s ease-in-out;
          position: relative;
          overflow: hidden;
        }

        .shadow-effect::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.3),
            transparent
          );
          opacity: 0.6;
        }

        .team-item.active .shadow-effect {
          border-color: rgba(255, 107, 53, 0.4);
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.4),
            0 0 0 1px rgba(255, 107, 53, 0.2) inset,
            0 1px 0 rgba(255, 255, 255, 0.2) inset,
            0 0 40px rgba(255, 107, 53, 0.3),
            0 0 80px rgba(255, 140, 66, 0.15);
          background: linear-gradient(
            to bottom right, 
            rgba(255, 107, 53, 0.08), 
            rgba(255, 140, 66, 0.05),
            rgba(0, 0, 0, 0.4)
          );
        }

        .team-item.active .shadow-effect::before {
          opacity: 1;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 107, 53, 0.6),
            transparent
          );
        }
        
        .team-item:not(.active) .shadow-effect {
          background: linear-gradient(
            to bottom right, 
            rgba(255, 255, 255, 0.08), 
            rgba(255, 255, 255, 0.05),
            rgba(0, 0, 0, 0.6)
          );
        }

        .team-item img {
          width: 170px;
          height: 170px;
          border-radius: 50%;
          object-fit: cover;
          margin: 0 auto 20px;
          transition: transform 0.5s;
          border: 3px solid rgba(255, 107, 53, 0.4);
          box-shadow: 0 0 20px rgba(255, 107, 53, 0.3);
        }

        .team-item.active img {
          border-color: rgba(255, 107, 53, 0.8);
          box-shadow: 0 0 30px rgba(255, 107, 53, 0.6), 0 0 50px rgba(255, 140, 66, 0.3);
        }

        .team-item:hover img {
          transform: scale(0.9);
        }

        .team-item h2 {
          font-size: clamp(18px, 4vw, 28px);
          font-weight: 500;
          margin: 0;
          color: white;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
        }

        .team-item .title {
          font-size: clamp(12px, 2.5vw, 14px);
          color: rgba(255, 255, 255, 0.9);
          margin: 10px 0;
          text-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
        }

        .team-item p {
          font-size: clamp(11px, 2vw, 12px);
          color: rgba(255, 255, 255, 0.85);
          margin: 5px 0;
          text-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
        }
        
        .team-item:not(.active) h2,
        .team-item:not(.active) .title,
        .team-item:not(.active) p {
          color: rgba(255, 255, 255, 0.75);
        }

        @media (max-width: 640px) {
          .team-item h2 {
            font-size: 18px;
          }
          .team-item .title {
            font-size: 12px;
          }
          .team-item p {
            font-size: 11px;
          }
        }

        .team-item .description {
          font-size: clamp(11px, 2.5vw, 13px);
          color: rgba(255, 255, 255, 0.9);
          margin: 15px 0 0 0;
          line-height: 1.6;
          max-width: 90%;
          text-align: center;
          text-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
        }
        
        .team-item:not(.active) .description {
          color: rgba(255, 255, 255, 0.7);
        }

        @media (max-width: 640px) {
          .team-item .description {
            font-size: 11px;
            margin: 10px 0 0 0;
          }
        }

        .team-item.active .description {
          color: rgba(255, 255, 255, 0.9);
        }

        .team-dots {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          margin-top: 50px;
          padding-bottom: 2rem;
        }

        @media (max-width: 1000px) {
          .team-dots {
            margin-top: 30px;
          }
        }

        .team-dot {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: rgba(255, 107, 53, 0.3);
          border: none;
          cursor: pointer;
          transition: all 250ms ease-out;
          transform: scale(0.3);
          outline: none;
        }

        .team-dot.active,
        .team-dot:hover {
          background: rgba(255, 107, 53, 0.9);
          transform: scale(0.7);
          box-shadow: 0 0 10px rgba(255, 107, 53, 0.6);
        }

        .team-dot:focus {
          outline: 0;
        }
      `}</style>

      <div className="teams-container">
        <div ref={carouselRef} className="team-carousel">
          {duplicatedMembers.map((member, index) => {
            const realIndex = index % teamMembers.length;
            // Check if this item is in the center (within the middle set of duplicates)
            const isInMiddleSet = index >= teamMembers.length && index < teamMembers.length * 2;
            const isActive = isInMiddleSet && realIndex === activeIndex;
            
            return (
              <div
                key={`${member.name}-${index}`}
                className={`team-item ${isActive ? 'active' : ''}`}
                onClick={() => {
                  // Only handle clicks on items in the middle set (visible items)
                  if (isInMiddleSet) {
                    handleCardClick(realIndex);
                  }
                }}
                style={{ cursor: 'pointer' }}
              >
                <div className="shadow-effect">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    onError={(e) => {
                      // Fallback to placeholder if image doesn't exist
                      const target = e.target as HTMLImageElement;
                      target.src = "/images/placeholder.jpg";
                    }}
                  />
                  <h2>{member.name}</h2>
                  <p className="title">{member.role}</p>
                  {member.description && (
                    <p className="description">{member.description}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="team-dots">
          {teamMembers.map((_, index) => (
            <button
              key={index}
              className={`team-dot ${index === activeIndex ? 'active' : ''}`}
              onClick={() => {
                handleUserInteraction();
                scrollToIndex(index, true);
              }}
              aria-label={`Go to team member ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}







