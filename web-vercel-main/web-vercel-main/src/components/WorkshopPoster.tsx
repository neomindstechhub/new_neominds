import { useState, useEffect } from "react";
import { X, ExternalLink, Calendar, Clock, MapPin, Phone, Mail, Globe, Award } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface WorkshopPosterProps {
  posterImage: string;
  title?: string;
  registrationLink?: string;
  onClose?: () => void;
  showOnce?: boolean; // If true, only show once per session
  delay?: number; // Delay before showing (in milliseconds)
}

const WorkshopPoster = ({
  posterImage = "/images/workshop1.png",
  title = "Workshop Announcement",
  registrationLink = "https://forms.gle/3Q9Fa3dRwxVPR1mZA",
  onClose,
  showOnce = false,
  delay = 1000,
}: WorkshopPosterProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    // Check if we should show the poster
    if (showOnce) {
      const shown = sessionStorage.getItem("workshop-poster-shown");
      if (shown === "true") {
        return;
      }
    }

    // Show after delay
    const timer = setTimeout(() => {
      setIsVisible(true);
      if (showOnce) {
        sessionStorage.setItem("workshop-poster-shown", "true");
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [showOnce, delay]);

  const handleClose = () => {
    setIsVisible(false);
    if (onClose) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[300] flex items-center justify-center p-4"
            onClick={handleClose}
          >
            {/* Poster Container - Organized with Image - Glossy & Transparent with Animations */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50, rotateX: -15 }}
              animate={{ 
                scale: 1, 
                opacity: 1, 
                y: 0,
                rotateX: 0,
              }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
              whileHover={{ 
                scale: 1.02,
                y: -5,
              }}
              className="relative max-w-3xl w-full bg-white/5 backdrop-blur-2xl rounded-2xl overflow-hidden border border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
                backdropFilter: 'blur(20px) saturate(180%)',
                WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 0 0 rgba(255, 255, 255, 0.1)',
                transformStyle: 'preserve-3d',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Animated Border Glow */}
              <motion.div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                  background: 'linear-gradient(45deg, transparent 30%, rgba(255,107,53,0.3) 50%, transparent 70%)',
                  backgroundSize: '200% 200%',
                }}
                animate={{
                  backgroundPosition: ['0% 0%', '100% 100%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />

              {/* Animated Corner Highlights */}
              <motion.div
                className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-[#FF6B35]/20 to-transparent rounded-br-full blur-xl"
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
              <motion.div
                className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-[#FF8C42]/20 to-transparent rounded-tl-full blur-xl"
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 2,
                }}
              />

              {/* Shimmer Effect */}
              <motion.div
                className="absolute inset-0 -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0"
                animate={{
                  x: ['-100%', '100%'],
                  opacity: [0, 0.5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: 'easeInOut',
                }}
                style={{
                  transform: 'rotate(45deg)',
                }}
              />
              {/* Close Button */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Button
                  onClick={handleClose}
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4 z-20 bg-black/60 hover:bg-black/80 text-white rounded-full w-10 h-10 backdrop-blur-sm border border-white/30 hover:border-white/50 transition-all"
                  aria-label="Close poster"
                >
                  <X className="w-5 h-5 text-white" />
                </Button>
              </motion.div>

              {/* Container Content */}
              <div className="flex flex-col relative" style={{ position: 'relative' }}>
                {/* Poster Image with Interactive Animations */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    y: 0,
                  }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  whileHover={{ 
                    scale: 1.02,
                    transition: { duration: 0.2 }
                  }}
                  className="relative w-full flex items-center justify-center bg-transparent p-4 sm:p-6 z-10"
                  style={{ position: 'relative' }}
                >
                  <motion.img
                    src={posterImage || "/images/workshop1.png"}
                    alt={title}
                    className="w-full h-auto max-h-[70vh] object-contain rounded-lg shadow-2xl relative z-10"
                    animate={{
                      y: [0, -5, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    whileHover={{
                      scale: 1.03,
                      transition: { duration: 0.3 }
                    }}
                    onError={(e) => {
                      console.error("Failed to load poster image:", posterImage);
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                    }}
                  />
                  {/* Glow effect behind image */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-[#FF6B35]/20 via-transparent to-[#FF8C42]/20 rounded-lg blur-2xl -z-10"
                    animate={{
                      opacity: [0.3, 0.6, 0.3],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </motion.div>

                {/* Registration Button - Below Poster */}
                {registrationLink && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, type: "spring" }}
                    className="px-4 sm:px-6 pb-4 sm:pb-6 relative"
                    style={{ position: 'relative' }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex justify-center relative"
                      style={{ position: 'relative' }}
                    >
                      <motion.div
                        animate={{
                          boxShadow: [
                            '0 0 25px rgba(255,107,53,0.6)',
                            '0 0 35px rgba(255,107,53,0.8)',
                            '0 0 25px rgba(255,107,53,0.6)',
                          ],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="relative"
                      >
                        <Button
                          onClick={() => {
                            window.open(registrationLink, "_blank", "noopener,noreferrer");
                          }}
                          className="bg-gradient-to-r from-[#FF6B35] to-[#FF8C42] text-white hover:from-[#FF8C42] hover:to-[#FF6B35] shadow-[0_0_25px_rgba(255,107,53,0.6)] hover:shadow-[0_0_35px_rgba(255,107,53,0.8)] transition-all duration-300 px-10 py-6 text-lg sm:text-xl font-bold rounded-xl w-full sm:w-auto min-w-[200px] relative overflow-hidden"
                          size="lg"
                        >
                          {/* Button Shine Effect */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                            animate={{
                              x: ['-100%', '100%'],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              repeatDelay: 1,
                              ease: 'easeInOut',
                            }}
                            style={{
                              transform: 'skewX(-20deg)',
                            }}
                          />
                          <span className="relative z-10 flex items-center justify-center">
                            Register Now
                            <motion.span
                              animate={{
                                x: [0, 3, 0],
                              }}
                              transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                ease: 'easeInOut',
                              }}
                            >
                              <ExternalLink className="w-5 h-5 ml-2" />
                            </motion.span>
                          </span>
                        </Button>
                      </motion.div>
                    </motion.div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default WorkshopPoster;

