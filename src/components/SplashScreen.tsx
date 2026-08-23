import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { Volume2 } from "lucide-react";

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const [audioPlayed, setAudioPlayed] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isDark = resolvedTheme === "dark";

  const playAudio = async () => {
    if (audioRef.current && !audioPlayed) {
      try {
        audioRef.current.volume = 1.0;
        await audioRef.current.play();
        setAudioPlayed(true);
      } catch {
        // Autoplay blocked by browser — user must interact first; hint is already shown
      }
    }
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    // Show for 4 seconds, then fade out
    // Audio will only play on user interaction (click)
    const timer = setTimeout(() => {
      setIsFading(true);
      setTimeout(() => {
        // Stop audio when transitioning
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
        }
        onComplete();
      }, 500);
    }, 4000);

    return () => {
      clearTimeout(timer);
    };
  }, [mounted, onComplete]);

  // Handle click anywhere to play audio (required for browsers that block autoplay)
  const handleClick = (e: React.MouseEvent) => {
    // Only play audio on first click/interaction
    if (!audioPlayed) {
      playAudio();
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <div 
      className={`fixed inset-0 z-[9999] bg-background flex items-center justify-center transition-opacity duration-500 cursor-pointer ${
        isFading ? "opacity-0" : "opacity-100"
      }`}
      onClick={handleClick}
    >
      {/* Audio element for welcome sound */}
      <audio 
        ref={audioRef} 
        src="/audio/welcome.mp3" 
        preload="auto"
      />
      
      <div className="flex flex-col items-center justify-center">
        <div className="relative">
          {/* Logo with animation */}
          <img
            src="/images/neominds-logo.png"
            alt="NeoMinds TechHub Logo"
            className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 object-contain"
            width="384"
            height="384"
            style={{
              filter: isDark ? 'none' : 'brightness(0.9)',
              animation: 'logoFadeIn 1s ease-in-out, logoPulse 2s ease-in-out infinite 1s'
            }}
          />
          {/* Glow effect */}
          <div 
            className="absolute inset-0 -z-10 blur-3xl opacity-30"
            style={{
              background: 'radial-gradient(circle, rgba(255, 107, 53, 0.6), transparent 70%)',
              animation: 'glowPulse 2s ease-in-out infinite'
            }}
          />
        </div>

        {/* Tap to play hint - shows initially to indicate audio is available */}
        {!audioPlayed && (
          <div 
            className="mt-6 flex items-center gap-2 text-white/60 text-xs sm:text-sm animate-pulse cursor-pointer hover:text-[#FF6B35] transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              playAudio();
            }}
          >
            <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Click to play welcome sound</span>
          </div>
        )}
      </div>
      
      <style>{`
        @keyframes logoFadeIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes logoPulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        @keyframes glowPulse {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.1);
          }
        }
      `}</style>
    </div>
  );
}
