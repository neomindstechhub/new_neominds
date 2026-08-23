"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface AnimatedTypographyProps {
  text: string;
  delay?: number;
  className?: string;
  gradient?: boolean;
}

export const AnimatedTypography = ({
  text,
  delay = 0,
  className = "",
  gradient = false,
}: AnimatedTypographyProps) => {
  const words = text.split(" ");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay * 1000);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div className={`flex flex-wrap items-center justify-center gap-2 sm:gap-3 ${className}`}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
          animate={
            isVisible
              ? {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                }
              : { opacity: 0, y: 50, filter: "blur(10px)" }
          }
          transition={{
            delay: delay + index * 0.1,
            duration: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className={`inline-block ${
            gradient
              ? "bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35]"
              : "text-white"
          }`}
          style={
            gradient
              ? {
                  backgroundSize: "200% auto",
                  animation: "gradient 3s ease infinite",
                }
              : {}
          }
        >
          {word}
        </motion.span>
      ))}
      <style>{`
        @keyframes gradient {
          0%, 100% {
            background-position: 0% center;
          }
          50% {
            background-position: 100% center;
          }
        }
      `}</style>
    </div>
  );
};

