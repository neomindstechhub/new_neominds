"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ScrollRevealItemProps {
  children: React.ReactNode;
  className?: string;
  enableBlur?: boolean;
  baseOpacity?: number;
  blurStrength?: number;
  threshold?: number;
  duration?: number;
  delay?: number;
  springConfig?: {
    damping?: number;
    stiffness?: number;
    mass?: number;
  };
}

export function ScrollRevealItem({
  children,
  className,
  enableBlur = true,
  baseOpacity = 0.2,
  blurStrength = 4,
  threshold = 0.5,
  duration = 0.8,
  delay = 0,
  springConfig = {
    damping: 25,
    stiffness: 100,
    mass: 1,
  },
}: ScrollRevealItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    amount: threshold,
    once: false,
  });

  return (
    <motion.div
      ref={ref}
      className={cn("inline-block", className)}
      initial={{
        opacity: baseOpacity,
        filter: enableBlur ? `blur(${blurStrength}px)` : "blur(0px)",
        y: 20,
      }}
      animate={
        isInView
          ? {
              opacity: 1,
              filter: "blur(0px)",
              y: 0,
            }
          : {
              opacity: baseOpacity,
              filter: enableBlur ? `blur(${blurStrength}px)` : "blur(0px)",
              y: 20,
            }
      }
      transition={{
        ...springConfig,
        duration,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

export default ScrollRevealItem;

