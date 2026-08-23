import { Sparkles, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AskAIButtonProps {
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "default" | "lg";
  className?: string;
  showStar?: boolean;
  courseName?: string;
  shortText?: boolean;
}

export const AskAIButton = ({
  variant = "default",
  size = "default",
  className,
  showStar = true,
  courseName,
  shortText = false,
}: AskAIButtonProps) => {
  const handleClick = () => {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "ask_ai_click", {
        location: "course_card",
        course_name: courseName || "general",
        event_category: "Engagement",
      });
    }
    window.open("https://aicounsellor.neomindstechhub.com", "_blank", "noopener,noreferrer");
  };

  return (
    <motion.div
      className={cn("relative inline-block", className)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {showStar && (
        <motion.div
          className="absolute -top-2 -right-2 z-10"
          animate={{
            rotate: [0, 10, -10, 10, 0],
            scale: [1, 1.1, 1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Sparkles className="w-5 h-5 text-yellow-400 drop-shadow-lg" fill="currentColor" />
        </motion.div>
      )}
      <Button
        onClick={handleClick}
        variant={variant}
        size={size}
        className={cn(
          "relative overflow-hidden group whitespace-nowrap",
          variant === "default" &&
            "bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 hover:from-purple-700 hover:via-blue-700 hover:to-purple-700 text-white border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105",
          variant === "outline" &&
            "border-2 border-purple-500/60 bg-purple-500/15 hover:bg-purple-500/25 hover:border-purple-400 text-purple-200 hover:text-purple-100 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300",
          showStar && "pr-8 sm:pr-10"
        )}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-purple-400/0 via-white/30 to-purple-400/0"
          animate={{
            x: ["-100%", "100%"],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
            repeatDelay: 0.5,
          }}
        />
        <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 mr-2 relative z-10" />
        <span className="relative z-10 font-semibold text-sm sm:text-base">{shortText ? "Ask AI" : "Ask AI Counsellor"}</span>
      </Button>
    </motion.div>
  );
};

