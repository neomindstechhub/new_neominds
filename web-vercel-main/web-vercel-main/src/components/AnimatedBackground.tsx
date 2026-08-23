"use client";

import { useEffect, useRef, useMemo } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
}

interface AnimatedBackgroundProps {
  particleCount?: number;
  intensity?: number;
  className?: string;
}

const AnimatedBackground = ({
  particleCount = 50,
  intensity = 1,
  className = "",
}: AnimatedBackgroundProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number>();

  const orangeColors = useMemo(
    () => [
      "rgba(255, 69, 0, 1.0)", // #FF4500 - OrangeRed (fire)
      "rgba(255, 99, 71, 1.0)", // #FF6347 - Tomato (fire)
      "rgba(255, 140, 0, 1.0)", // #FF8C00 - DarkOrange (fire)
      "rgba(255, 165, 0, 1.0)", // #FFA500 - Orange (fire)
      "rgba(255, 215, 0, 1.0)", // #FFD700 - Gold (fire)
    ],
    []
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initialize particles
    particlesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5 * intensity,
      vy: (Math.random() - 0.5) * 0.5 * intensity,
      size: Math.random() * 3 + 2, // Larger particles (2-5px)
      opacity: Math.random() * 0.4 + 0.6, // More visible (0.6-1.0)
      color: orangeColors[Math.floor(Math.random() * orangeColors.length)],
    }));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((particle) => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color.replace(
          /[\d.]+\)$/,
          `${particle.opacity})`
        );
        ctx.fill();

        // Draw connections to nearby particles
        particlesRef.current.forEach((other) => {
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);
            // Fire-colored connections with higher opacity
            const connectionOpacity = (1 - distance / 150) * 0.5;
            ctx.strokeStyle = `rgba(255, 140, 0, ${connectionOpacity})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [particleCount, intensity, orangeColors]);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 pointer-events-none z-0 ${className}`}
      style={{ background: "transparent" }}
    />
  );
};

export default AnimatedBackground;

