"use client";
import React, { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll, useInView } from "framer-motion";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const MobileCard = ({ item, index }: { item: any; index: number }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: false, amount: 0.5 });

  return (
    <div ref={cardRef} className="my-12 sm:my-16 md:my-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-3 sm:mb-4">
          {item.title}
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
          {item.description}
        </p>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-md overflow-hidden h-48 sm:h-56 md:h-64 w-full"
        >
          {item.content}
        </motion.div>
      </motion.div>
    </div>
  );
};

export const StickyScroll = ({
  content,
  contentClassName,
}: {
  content: {
    title: string;
    description: string;
    content?: React.ReactNode | any;
  }[];
  contentClassName?: string;
}) => {
  const [activeCard, setActiveCard] = React.useState(0);
  const ref = useRef<any>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const cardLength = content.length;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Calculate breakpoints: each card should activate at evenly spaced intervals
    // For 4 cards: [0, 0.33, 0.66, 1.0] - each card gets 1/3 of the scroll progress
    const cardsBreakpoints = content.map((_, index) => {
      if (cardLength === 1) return 0;
      return index / (cardLength - 1);
    });
    
    const closestBreakpointIndex = cardsBreakpoints.reduce(
      (acc, breakpoint, index) => {
        const distance = Math.abs(latest - breakpoint);
        if (distance < Math.abs(latest - cardsBreakpoints[acc])) {
          return index;
        }
        return acc;
      },
      0,
    );
    setActiveCard(closestBreakpointIndex);
  });

  const backgroundColors = [
    "#0f172a", // slate-900
    "#000000", // black
    "#171717", // neutral-900
  ];
  const linearGradients = [
    "linear-gradient(to bottom right, #FF6B35, #FF8C42)", // Orange gradient
    "linear-gradient(to bottom right, #FF8C42, #FF6B35)", // Orange gradient variant
    "linear-gradient(to bottom right, #FF6B35, #FF8C42)", // Orange gradient
  ];

  const [backgroundGradient, setBackgroundGradient] = useState(
    linearGradients[0],
  );

  useEffect(() => {
    setBackgroundGradient(linearGradients[activeCard % linearGradients.length]);
  }, [activeCard]);

  return (
    <div ref={ref} className="relative w-full" style={{ position: 'relative' }}>
      {/* Mobile Layout */}
      <div className="lg:hidden px-4">
        {content.map((item, index) => (
          <MobileCard key={item.title + index} item={item} index={index} />
        ))}
        <div className="h-20" />
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:flex lg:justify-between lg:space-x-10">
        <div className="relative flex flex-col px-4 lg:w-1/2">
          {content.map((item, index) => (
            <div key={item.title + index} className="my-80 min-h-[300px]">
              <motion.h2
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: activeCard === index ? 1 : 0.3,
                }}
                transition={{ duration: 0.3 }}
                className="text-2xl font-bold text-foreground"
              >
                {item.title}
              </motion.h2>
              <motion.p
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: activeCard === index ? 1 : 0.3,
                }}
                transition={{ duration: 0.3 }}
                className="text-base mt-6 max-w-lg text-muted-foreground"
              >
                {item.description}
              </motion.p>
            </div>
          ))}
          <div className="h-[150vh]" />
        </div>
        
        <div className="lg:w-1/2 relative">
          <div className="sticky top-28">
            <motion.div
              style={{ background: backgroundGradient }}
              animate={{
                background: backgroundGradient,
              }}
              transition={{ duration: 0.3 }}
              className={cn(
                "h-96 w-full overflow-hidden rounded-md",
                contentClassName,
              )}
            >
              {content[activeCard].content ?? null}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
