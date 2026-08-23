import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface NavbarProps {
  children: React.ReactNode;
  className?: string;
  menuOpen?: boolean;
}

const NavbarContext = React.createContext<{ visible: boolean; isHidden: boolean }>({
  visible: false,
  isHidden: false,
});

export const useNavbar = () => {
  const context = React.useContext(NavbarContext);
  if (!context) {
    throw new Error("useNavbar must be used within Navbar");
  }
  return context;
};

export const Navbar = ({ children, className, menuOpen = false }: NavbarProps) => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastY = useRef(0);

  useMotionValueEvent(scrollY, "change", (current) => {
    if (menuOpen) {
      setIsHidden(false);
      return;
    }
    setVisible(current > 50);
    const scrollingDown = current > lastY.current;
    setIsHidden(scrollingDown && current > 100);
    lastY.current = current;
  });

  return (
    <motion.div
      animate={{
        y: isHidden ? -120 : 0,
      }}
      transition={{
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1], // premium cubic bezier
      }}
      className={cn(
        "fixed top-4 inset-x-0 z-[200] flex justify-center w-full px-4 sm:px-6 md:px-8",
        className
      )}
      style={{ position: 'fixed' }}
    >
      <NavbarContext.Provider value={{ visible, isHidden }}>
        {children}
      </NavbarContext.Provider>
    </motion.div>
  );
};

export const NavBody = ({ children }: { children: React.ReactNode }) => {
  const { visible } = useNavbar();

  return (
    <motion.div
      animate={{
        y: visible ? 6 : 0,
        width: visible ? "95%" : "100%",
        maxWidth: visible ? "1150px" : "1240px",
        backgroundColor: visible ? "rgba(10, 10, 10, 0.85)" : "rgba(10, 10, 10, 0.4)",
        backdropFilter: visible ? "blur(24px)" : "blur(12px)",
        borderColor: visible ? "rgba(255, 107, 53, 0.35)" : "rgba(255, 255, 255, 0.08)",
        boxShadow: visible 
          ? "0 20px 60px rgba(0, 0, 0, 0.75), 0 0 15px rgba(255, 107, 53, 0.1) inset" 
          : "0 4px 20px rgba(0, 0, 0, 0.15)",
        paddingTop: visible ? "8px" : "14px",
        paddingBottom: visible ? "8px" : "14px",
        paddingLeft: visible ? "20px" : "28px",
        paddingRight: visible ? "20px" : "28px",
      }}
      transition={{
        duration: 0.4,
        ease: [0.25, 1, 0.5, 1],
      }}
      className={cn(
        "hidden lg:flex w-full mx-auto items-center border rounded-full relative overflow-hidden",
        "pointer-events-auto text-white"
      )}
    >
      {/* Subtle orange accent glow behind content when scrolled */}
      {visible && (
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute -top-12 left-1/4 w-80 h-10 bg-[#FF6B35]/30 blur-[40px] rounded-full" />
          <div className="absolute -top-12 right-1/4 w-80 h-10 bg-[#FF8C42]/20 blur-[40px] rounded-full" />
        </div>
      )}
      
      {/* Thin top highlight line */}
      <div 
        className="absolute top-0 inset-x-12 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-opacity duration-300"
        style={{ opacity: visible ? 0.3 : 0.6 }}
      />
      
      <div className="relative z-10 w-full flex items-center justify-between">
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
    <div className="flex items-center gap-1.5 sm:gap-3 md:gap-5 lg:gap-6 justify-center flex-nowrap whitespace-nowrap">
      {items.map((item, idx) => {
        const isActive = currentPath === item.link;
        return (
          <Link
            key={`nav-item-${idx}`}
            to={item.link}
            className={cn(
              "relative text-xs sm:text-sm font-display uppercase tracking-widest font-semibold transition-all px-3 sm:px-4 py-2 rounded-xl whitespace-nowrap",
              isActive
                ? "text-[#FF6B35] bg-[#2a2a2a]/40"
                : "text-gray-300 hover:text-white"
            )}
          >
            {item.name}
            {isActive && (
              <motion.span 
                layoutId="activeNavTab"
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-[#FF6B35] rounded-full" 
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </Link>
        );
      })}
    </div>
  );
};

export const MobileNav = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="lg:hidden w-full pt-2">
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
      <img 
        src="/images/neominds-logo.png" 
        alt="NeoMinds TechHub Logo" 
        className="h-9 sm:h-11 md:h-12 w-auto object-contain transition-all"
        width="160"
        height="160"
        loading="eager"
        fetchpriority="high"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
          const fallback = target.nextElementSibling as HTMLElement;
          if (fallback) fallback.style.display = 'flex';
        }}
      />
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
  const { visible } = useNavbar();

  return (
    <motion.div 
      animate={{
        paddingTop: visible ? "8px" : "12px",
        paddingBottom: visible ? "8px" : "12px",
        paddingLeft: visible ? "16px" : "24px",
        paddingRight: visible ? "16px" : "24px",
        backgroundColor: visible ? "rgba(10, 10, 10, 0.85)" : "rgba(10, 10, 10, 0.4)",
        backdropFilter: visible ? "blur(24px)" : "blur(12px)",
        borderColor: visible ? "rgba(255, 107, 53, 0.35)" : "rgba(255, 255, 255, 0.08)",
        boxShadow: visible 
          ? "0 15px 40px rgba(0, 0, 0, 0.65), 0 0 10px rgba(255, 107, 53, 0.1) inset" 
          : "0 4px 15px rgba(0, 0, 0, 0.15)",
      }}
      transition={{
        duration: 0.4,
        ease: [0.25, 1, 0.5, 1],
      }}
      className="relative flex items-center justify-between w-full border rounded-full overflow-hidden transition-all text-white"
    >
      {/* Thin top highlight line */}
      <div 
        className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"
        style={{ opacity: visible ? 0.3 : 0.6 }}
      />
      
      <div className="relative z-10 w-full flex items-center justify-between">
        {children}
      </div>
    </motion.div>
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
        className="w-5 h-0.5 bg-white absolute rounded-full"
      />
      <motion.span
        animate={{
          opacity: isOpen ? 0 : 1,
        }}
        className="w-5 h-0.5 bg-white absolute rounded-full"
      />
      <motion.span
        animate={{
          rotate: isOpen ? -45 : 0,
          y: isOpen ? -2 : 3,
        }}
        className="w-5 h-0.5 bg-white absolute rounded-full"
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
        className="relative flex flex-col gap-2 py-4 px-4 border border-white/10 bg-black/85 backdrop-blur-[24px] rounded-2xl mt-3 overflow-hidden shadow-[0_20px_120px_rgba(0,0,0,0.65)]"
      >
        <div className="relative z-10 flex flex-col gap-2">
          {children}
        </div>
      </div>
    </motion.div>
  );
};
