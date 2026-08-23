"use client";

import React, { useEffect } from "react";

const TextReveal = ({ onComplete }: { onComplete: () => void }) => {
  const text = "Welcome to neominds, where innovation meets education. We transform your passion for technology into real-world expertise through cutting-edge AI and data science programs. Join thousands of students who have accelerated their careers with our comprehensive curriculum. Your journey to becoming an AI expert starts here.";
  const textLength = text.length;
  const spanRef = React.useRef<HTMLSpanElement>(null);
  
  // Find the position where "AI expert" appears
  const triggerText = "AI expert";
  const triggerIndex = text.indexOf(triggerText);
  // Calculate progress: position of "AI expert" / total length
  // Add length of "AI expert" to ensure it's fully revealed
  const triggerProgress = triggerIndex >= 0 
    ? (triggerIndex + triggerText.length) / textLength 
    : 0.9; // Default to 90% if not found

  // Cleanup: reset body height and scroll position when component unmounts
  useEffect(() => {
    return () => {
      // Reset body height when component unmounts
      document.body.style.height = "";
      document.documentElement.style.height = "";
      // Reset scroll position so homepage starts at top
      window.scrollTo(0, 0);
    };
  }, []);

  return (
    <>
      <style>{`
        html, body {
          overflow-x: hidden;
          overflow-y: scroll;
          height: 100%;
        }

        body {
          height: 200%;
        }

        .text-reveal-container {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: min(90%, 40em);
          max-width: 600px;
          z-index: 10000;
        }

        .text-reveal-container h1 {
          font: clamp(1rem, 2.5vw, 2rem) 'Inter', system-ui, sans-serif;
          margin: 0;
          line-height: 1.6;
          font-weight: 400;
        }

        .text-reveal-container span {
          background: 
            linear-gradient(90deg, rgba(255, 255, 255, 0.9) 0 0) 
            0/ calc(var(--n) * 1ch) no-repeat 
            rgba(255, 255, 255, 0.3);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: text-reveal 0.1s steps(var(--n, 100)) forwards;
          animation-timeline: scroll(root);
        }

        @keyframes text-reveal {
          0% {
            background-size: 0;
          }
        }
      `}</style>

      <div className="text-reveal-container">
        <h1 style={{ "--n": textLength } as React.CSSProperties}>
          <span ref={spanRef}>
            {text}
          </span>
        </h1>
      </div>

      {/* Scroll listener to detect when text is fully revealed */}
      <ScrollCompleteDetector spanRef={spanRef} textLength={textLength} triggerProgress={triggerProgress} onComplete={onComplete} />
      <div style={{ height: "200vh" }}></div>
    </>
  );
};

const ScrollCompleteDetector = ({ spanRef, textLength, triggerProgress, onComplete }: { spanRef: React.RefObject<HTMLSpanElement>; textLength: number; triggerProgress: number; onComplete: () => void }) => {
  useEffect(() => {
    let completed = false;
    
    const checkScroll = () => {
      if (completed) return;
      
      // Use the ref to get the span element
      const spanElement = spanRef.current;
      if (!spanElement) return;
      
      // Check if animation has reached the "AI expert" point by inspecting background-size
      let animationProgress = 0;
      try {
        const computedStyle = window.getComputedStyle(spanElement);
        const backgroundSize = computedStyle.backgroundSize;
        
        // Extract the width value from background-size (format: "XXXpx 0px" or "XXXch 0px")
        const backgroundSizeMatch = backgroundSize.match(/([\d.]+)(ch|px)/);
        if (backgroundSizeMatch) {
          const currentSize = parseFloat(backgroundSizeMatch[1]);
          const unit = backgroundSizeMatch[2];
          
          // Calculate expected full size (in ch units)
          const expectedFullSize = textLength;
          
          // Convert current size to ch if needed
          let currentSizeInCh = currentSize;
          if (unit === 'px') {
            currentSizeInCh = currentSize / 16; // Rough conversion
          }
          
          animationProgress = expectedFullSize > 0 ? currentSizeInCh / expectedFullSize : 0;
        }
      } catch (e) {
        // If parsing fails, fall back to scroll position
      }
      
      // Trigger when animation reaches the "AI expert" point (triggerProgress)
      // Add a small buffer (0.02 = 2%) to ensure "AI expert" is fully visible
      if (animationProgress >= triggerProgress + 0.02) {
        completed = true;
        // Immediately transition - don't reset scroll as it causes animation to restart
        // The component will unmount and cleanup will handle resetting styles
        onComplete();
      }
    };

    // Wait a bit for DOM to be ready before checking
    setTimeout(() => {
      checkScroll();
    }, 200);
    
    window.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("wheel", checkScroll, { passive: true });
    // Check more frequently to catch animation progress
    const interval = setInterval(checkScroll, 50);

    return () => {
      window.removeEventListener("scroll", checkScroll);
      window.removeEventListener("wheel", checkScroll);
      clearInterval(interval);
    };
  }, [spanRef, textLength, triggerProgress, onComplete]);

  return null;
};

export default TextReveal;

