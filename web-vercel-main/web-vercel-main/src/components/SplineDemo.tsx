'use client'

import { SplineScene } from "@/components/ui/spline-scene";
import { Card } from "@/components/ui/card"
 
export function SplineDemo() {
  return (
    <Card className="w-full h-[400px] sm:h-[500px] md:h-[600px] bg-card border-border relative overflow-hidden">
      <div className="flex flex-col md:flex-row h-full">
        {/* Left content */}
        <div className="flex-1 p-4 sm:p-6 md:p-8 lg:p-12 relative z-10 flex flex-col justify-center items-center md:items-start">
          {/* Logo - Main Element */}
          <div className="mb-4 sm:mb-6">
            <img 
              src="/images/neominds-logo.png" 
              alt="neominds Logo" 
              className="h-20 sm:h-28 md:h-32 lg:h-40 w-auto object-contain drop-shadow-[0_0_30px_rgba(255,107,53,0.8)]"
              style={{
                animation: 'pulse 3s ease-in-out infinite'
              }}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
              }}
            />
          </div>
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35] text-center md:text-left">
            Interactive 3D Experience
          </h1>
          <p className="mt-3 sm:mt-4 text-muted-foreground max-w-lg text-sm sm:text-base md:text-lg text-center md:text-left">
            Experience the future of AI education with immersive 3D visualizations. 
            Explore our innovative learning platform.
          </p>
        </div>

        {/* Right content - 3D Scene */}
        <div className="flex-1 relative min-h-[250px] sm:min-h-[300px] md:min-h-0">
          <SplineScene 
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />
        </div>
      </div>
    </Card>
  )
}
