"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface Shape {
  id: number;
  type: "diamond" | "circle" | "outline";
  x: number;
  y: number;
  size: number;
  rotation: number;
  opacity: number;
}

interface GeometricShapesProps {
  count?: number;
  className?: string;
}

const GeometricShapes = ({
  count = 15,
  className = "",
}: GeometricShapesProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shapesRef = useRef<Shape[]>([]);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!containerRef.current) return;

    // Initialize shapes
    const shapes: Shape[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      type: (["diamond", "circle", "outline"] as const)[
        Math.floor(Math.random() * 3)
      ],
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 40 + 20,
      rotation: Math.random() * 360,
      opacity: Math.random() * 0.3 + 0.1,
    }));

    shapesRef.current = shapes;
    const container = containerRef.current;

    // Create shape elements and animate them
    shapes.forEach((shape, index) => {
      const shapeEl = document.createElement("div");
      shapeEl.className = `absolute geometric-shape-${shape.id}`;
      shapeEl.style.left = `${shape.x}%`;
      shapeEl.style.top = `${shape.y}%`;
      shapeEl.style.width = `${shape.size}px`;
      shapeEl.style.height = `${shape.size}px`;
      shapeEl.style.opacity = `${shape.opacity}`;
      shapeEl.style.transform = `rotate(${shape.rotation}deg)`;

      // Draw shape based on type
      if (shape.type === "diamond") {
        shapeEl.style.clipPath = "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)";
        shapeEl.style.background = "rgba(255, 107, 53, 0.2)";
        shapeEl.style.border = "1px solid rgba(255, 107, 53, 0.4)";
      } else if (shape.type === "circle") {
        shapeEl.style.borderRadius = "50%";
        shapeEl.style.background = "rgba(255, 107, 53, 0.15)";
        shapeEl.style.border = "1px solid rgba(255, 107, 53, 0.3)";
      } else {
        shapeEl.style.borderRadius = "50%";
        shapeEl.style.background = "transparent";
        shapeEl.style.border = "2px solid rgba(255, 107, 53, 0.3)";
      }

      container.appendChild(shapeEl);

      // Animate with GSAP
      const tl = gsap.timeline({
        repeat: -1,
        yoyo: true,
        delay: index * 0.2,
      });

      tl.to(shapeEl, {
        x: gsap.utils.random(-50, 50),
        y: gsap.utils.random(-50, 50),
        rotation: `+=${gsap.utils.random(-180, 180)}`,
        opacity: gsap.utils.random(0.1, 0.4),
        duration: gsap.utils.random(3, 6),
        ease: "sine.inOut",
      });

      // Parallax effect on scroll
      gsap.to(shapeEl, {
        y: `+=${gsap.utils.random(-100, 100)}`,
        scrollTrigger: {
          trigger: container,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => {
      // Cleanup
      if (container) {
        const shapeElements = container.querySelectorAll(
          "[class*='geometric-shape']"
        );
        shapeElements.forEach((shape) => shape.remove());
      }
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars?.trigger === container) {
          trigger.kill();
        }
      });
    };
  }, [count]);

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 pointer-events-none z-0 overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
};

export default GeometricShapes;

