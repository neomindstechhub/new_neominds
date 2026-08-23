"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface TechIcon {
  name: string;
  icon: string;
  color: string;
}

const techIcons: TechIcon[] = [
  { name: "Python", icon: "🐍", color: "#3776AB" },
  { name: "TensorFlow", icon: "🧠", color: "#FF6F00" },
  { name: "PyTorch", icon: "🔥", color: "#EE4C2C" },
  { name: "AWS", icon: "☁️", color: "#FF9900" },
  { name: "Docker", icon: "🐳", color: "#2496ED" },
  { name: "Kubernetes", icon: "⚓", color: "#326CE5" },
  { name: "React", icon: "⚛️", color: "#61DAFB" },
  { name: "Node.js", icon: "🟢", color: "#339933" },
];

export const HeroTechVisual = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 700 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      // Subtle parallax effect
      mouseX.set((e.clientX - centerX) * 0.05);
      mouseY.set((e.clientY - centerY) * 0.05);
      
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      return () => container.removeEventListener("mousemove", handleMouseMove);
    }
  }, [mouseX, mouseY]);

  // Calculate positions in a circular/network pattern
  const getPosition = (index: number, total: number) => {
    const angle = (index / total) * Math.PI * 2;
    const radius = 120;
    const centerX = 50;
    const centerY = 50;
    
    return {
      x: centerX + Math.cos(angle) * radius * 0.8,
      y: centerY + Math.sin(angle) * radius * 0.8,
    };
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[500px] flex items-center justify-center overflow-hidden rounded-2xl"
    >
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 rounded-2xl"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255, 107, 53, 0.15), transparent 70%)`,
        }}
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Connecting lines (neural network style) */}
      <svg className="absolute inset-0 w-full h-full opacity-20">
        {techIcons.map((_, i) => {
          const pos1 = getPosition(i, techIcons.length);
          const nextIndex = (i + 1) % techIcons.length;
          const pos2 = getPosition(nextIndex, techIcons.length);
          
          return (
            <line
              key={`line-${i}`}
              x1={`${pos1.x}%`}
              y1={`${pos1.y}%`}
              x2={`${pos2.x}%`}
              y2={`${pos2.y}%`}
              stroke="rgba(255, 107, 53, 0.3)"
              strokeWidth="1"
              className="animate-pulse"
              style={{
                animationDelay: `${i * 0.1}s`,
              }}
            />
          );
        })}
      </svg>

      {/* Floating tech icons */}
      <div className="relative w-full h-full">
        {techIcons.map((tech, index) => {
          const position = getPosition(index, techIcons.length);
          const isHovered = hoveredIndex === index;

          return (
            <motion.div
              key={tech.name}
              className="absolute cursor-pointer group"
              style={{
                left: `${position.x}%`,
                top: `${position.y}%`,
                x,
                y,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: 1,
                scale: isHovered ? 1.2 : 1,
              }}
              transition={{
                delay: index * 0.1,
                type: "spring",
                stiffness: 300,
                damping: 20,
              }}
              whileHover={{ scale: 1.3, zIndex: 10 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
            >
              <motion.div
                className="relative flex flex-col items-center justify-center"
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 3 + index * 0.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.2,
                }}
              >
                {/* Icon container with glassmorphism */}
                <div
                  className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-xl flex items-center justify-center transition-all duration-300 shadow-lg"
                  style={{
                    boxShadow: isHovered
                      ? `0 0 30px ${tech.color}40, 0 8px 32px rgba(0, 0, 0, 0.37)`
                      : "0 8px 32px rgba(0, 0, 0, 0.37)",
                  }}
                >
                  <span className="text-3xl sm:text-4xl md:text-5xl">
                    {tech.icon}
                  </span>
                  
                  {/* Glow effect on hover */}
                  {isHovered && (
                    <motion.div
                      className="absolute inset-0 rounded-2xl"
                      style={{
                        background: `radial-gradient(circle, ${tech.color}20, transparent 70%)`,
                      }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    />
                  )}
                </div>

                {/* Tech name label */}
                <motion.div
                  className="mt-2 px-3 py-1 rounded-lg border border-white/10 bg-black/40 backdrop-blur-sm text-white text-xs sm:text-sm font-medium whitespace-nowrap"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{
                    opacity: isHovered ? 1 : 0.7,
                    y: isHovered ? 0 : -5,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {tech.name}
                </motion.div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Center glow effect */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="w-32 h-32 rounded-full bg-gradient-to-r from-[#FF6B35]/20 to-[#FF8C42]/20 blur-3xl" />
      </motion.div>
    </div>
  );
};

