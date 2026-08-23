"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface NavbarProps {
  children: React.ReactNode;
  className?: string;
}

export const Navbar = ({ children, className }: NavbarProps) => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (current) => {
    if (current > 50) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  });

  return (
    <motion.div
      className={cn(
        "fixed top-4 inset-x-0 z-[200] flex justify-center",
        className
      )}
      style={{ position: 'fixed' }}
    >
      <NavbarContext.Provider value={{ visible }}>
        {children}
      </NavbarContext.Provider>
    </motion.div>
  );
};

const NavbarContext = React.createContext<{ visible: boolean }>({
  visible: false,
});

export const useNavbar = () => {
  const context = React.useContext(NavbarContext);
  if (!context) {
    throw new Error("useNavbar must be used within Navbar");
  }
  return context;
};

export const NavBody = ({ children }: { children: React.ReactNode }) => {
  const { visible } = useNavbar();

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{
        y: visible ? 10 : 0,
        width: visible ? "95%" : "100%",
      }}
      transition={{
        duration: 0.3,
        ease: "easeInOut",
      }}
      className={cn(
        "hidden lg:flex max-w-7xl mx-auto items-center py-2 sm:py-3 px-4 sm:px-6 md:px-8 rounded-full transition-all duration-300 relative overflow-hidden",
        "border border-white/20 bg-white/5 backdrop-blur-[28px]",
        "shadow-[0_20px_120px_rgba(0,0,0,0.45)]",
        "pointer-events-auto"
      )}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "140px 140px",
        }}
      />
      {/* Corner highlights */}
      <div className="absolute top-0 left-12 w-24 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
      <div className="absolute bottom-0 right-12 w-24 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
      
      <div className="relative z-10 w-full flex items-center">
        {children}
      </div>
    </motion.div>
  );
};

export const NavItems = ({ 
  items, 
  currentPath 
}: { 
  items: { name: string; link: string }[];
  currentPath: string;
}) => {
  return (
    <div className="flex items-center gap-2 sm:gap-4 md:gap-6 flex-wrap justify-center">
      {items.map((item, idx) => {
        const isActive = currentPath === item.link;
        return (
          <Link
            key={`nav-item-${idx}`}
            to={item.link}
            className={cn(
              "relative text-sm sm:text-base font-medium transition-all px-2 sm:px-3 py-1.5 rounded-lg whitespace-nowrap",
              isActive
                ? "text-[#FF6B35] bg-[#2a2a2a]"
                : "text-gray-300 hover:text-white"
            )}
          >
            {item.name}
            {isActive && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-[#FF6B35] rounded-full" />
            )}
          </Link>
        );
      })}
    </div>
  );
};

export const MobileNav = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="lg:hidden w-full px-4 pt-4">
      {children}
    </div>
  );
};

export const NavbarLogo = () => {
  return (
    <Link 
      to="/" 
      className="flex items-center gap-3"
    >
      {/* NEOMINDS Logo */}
      <img 
        src="/images/neominds-logo.png" 
        alt="NEOMINDS Logo" 
        className="h-10 sm:h-12 md:h-16 lg:h-20 w-auto object-contain"
        onError={(e) => {
          // Fallback if image doesn't exist yet
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
          const fallback = target.nextElementSibling as HTMLElement;
          if (fallback) fallback.style.display = 'flex';
        }}
      />
      <div 
        className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF6B35] to-[#FF8C42] flex items-center justify-center hidden"
        style={{ display: 'none' }}
      >
        <svg 
          width="20" 
          height="20" 
          viewBox="0 0 20 20" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="text-white"
        >
          <path 
            d="M5 5L15 15M15 5L5 15"
            stroke="currentColor" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </Link>
  );
};

export const NavbarButton = ({
  children,
  variant = "primary",
  className,
  onClick,
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  onClick?: () => void;
}) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-2 rounded-full text-sm font-medium transition-colors",
        variant === "primary"
          ? "bg-primary text-primary-foreground hover:bg-primary/90"
          : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        className
      )}
    >
      {children}
    </button>
  );
};

export const MobileNavHeader = ({ children }: { children: React.ReactNode }) => {
  return (
    <div 
      className="relative flex items-center justify-between w-full border border-white/20 bg-white/5 backdrop-blur-[28px] rounded-full px-3 sm:px-4 py-2.5 sm:py-3 overflow-hidden shadow-[0_20px_120px_rgba(0,0,0,0.45)]"
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "140px 140px",
        }}
      />
      {/* Corner highlights */}
      <div className="absolute top-0 left-8 w-16 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
      <div className="absolute bottom-0 right-8 w-16 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
      
      <div className="relative z-10 w-full flex items-center justify-between">
        {children}
      </div>
    </div>
  );
};

export const MobileNavToggle = ({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) => {
  return (
    <button
      onClick={onClick}
      className="relative w-7 h-7 sm:w-8 sm:h-8 flex flex-col justify-center items-center p-1.5 rounded-lg hover:bg-white/10 transition-colors"
      aria-label={isOpen ? "Close menu" : "Open menu"}
    >
      <motion.span
        animate={{
          rotate: isOpen ? 45 : 0,
          y: isOpen ? 2 : -3,
        }}
        className="w-6 h-0.5 bg-white absolute rounded-full"
      />
      <motion.span
        animate={{
          opacity: isOpen ? 0 : 1,
        }}
        className="w-6 h-0.5 bg-white absolute rounded-full"
      />
      <motion.span
        animate={{
          rotate: isOpen ? -45 : 0,
          y: isOpen ? -2 : 3,
        }}
        className="w-6 h-0.5 bg-white absolute rounded-full"
      />
    </button>
  );
};

export const MobileNavMenu = ({
  isOpen,
  children,
  onClose,
}: {
  isOpen: boolean;
  children: React.ReactNode;
  onClose: () => void;
}) => {
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{
        height: isOpen ? "auto" : 0,
        opacity: isOpen ? 1 : 0,
      }}
      transition={{
        duration: 0.3,
        ease: "easeInOut",
      }}
      className="overflow-hidden"
    >
      <div 
        className="relative flex flex-col gap-2 py-4 px-4 border border-white/20 bg-white/5 backdrop-blur-[28px] rounded-2xl mt-3 overflow-hidden shadow-[0_20px_120px_rgba(0,0,0,0.45)]"
      >
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "140px 140px",
          }}
        />
        {/* Corner highlights */}
        <div className="absolute top-0 left-8 w-16 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
        <div className="absolute bottom-0 right-8 w-16 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
        
        <div className="relative z-10 flex flex-col gap-2">
          {children}
        </div>
      </div>
    </motion.div>
  );
};
