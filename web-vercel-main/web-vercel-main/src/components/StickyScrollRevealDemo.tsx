"use client";
import React from "react";
import { StickyScroll } from "@/components/ui/sticky-scroll-reveal";

const content = [
  {
    title: "Interactive 3D Experiences",
    description:
      "Create stunning 3D experiences that captivate your audience. With Spline integration, you can bring your designs to life with interactive elements that respond to user interactions in real-time.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--emerald-500))] text-white">
        <div className="text-center p-8">
          <h3 className="text-3xl font-bold">3D Graphics</h3>
        </div>
      </div>
    ),
  },
  {
    title: "Smooth Animations",
    description:
      "Experience fluid animations powered by Framer Motion. Every interaction is carefully crafted to provide the best user experience with smooth transitions and delightful micro-interactions.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--pink-500),var(--indigo-500))] text-white">
        <div className="text-center p-8">
          <h3 className="text-3xl font-bold">Motion Design</h3>
        </div>
      </div>
    ),
  },
  {
    title: "Dark Mode Ready",
    description:
      "Built with a beautiful dark theme by default, with seamless theme switching capabilities. The animated theme toggle provides a smooth transition between light and dark modes.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--orange-500),var(--yellow-500))] text-white">
        <div className="text-center p-8">
          <h3 className="text-3xl font-bold">Theme System</h3>
        </div>
      </div>
    ),
  },
  {
    title: "Modern Stack",
    description:
      "Built with the latest technologies including React, TypeScript, Tailwind CSS, and Framer Motion. A fully responsive design that works seamlessly across all devices and screen sizes.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--emerald-500))] text-white">
        <div className="text-center p-8">
          <h3 className="text-3xl font-bold">Tech Stack</h3>
        </div>
      </div>
    ),
  },
];

export default function StickyScrollRevealDemo() {
  return (
    <div className="w-full py-4">
      <StickyScroll content={content} />
    </div>
  );
}
