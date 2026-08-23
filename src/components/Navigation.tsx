import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Users, MessageSquare } from "lucide-react";
import {
  Navbar,
  NavBody,
  NavItems,
  NavbarLogo,
  MobileNav,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { AskAIButton } from "@/components/AskAIButton";

const navItems = [
  { name: "Home", link: "/" },
  { name: "Services", link: "/services" },
  { name: "Training", link: "/courses" },
  { name: "About", link: "/about" },
  { name: "Contact", link: "/contact" },
];

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <>
    <Navbar menuOpen={mobileMenuOpen}>
      {/* Desktop Navigation */}
      <NavBody>
        {/* Logo on the left */}
        <div className="flex-shrink-0">
          <NavbarLogo />
        </div>
        
        {/* Navigation items in the center */}
        <div className="flex-1 flex justify-center">
          <NavItems items={navItems} currentPath={location.pathname} />
        </div>
        
        {/* Action buttons on the right */}
        <div className="flex-shrink-0 flex items-center gap-2 sm:gap-3">
          <AskAIButton 
            variant="outline" 
            size="default"
            shortText={true}
            className="text-xs sm:text-sm"
          />
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScEhR0UH4QBYOWjG8ADyqwzv10Hq1ud6f92DGhT_3Wws-uHUA/viewform?usp=dialog"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book a free demo class"
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 bg-[#FF6B35] text-white rounded-lg font-medium hover:bg-[#FF8C42] transition-colors text-xs sm:text-sm md:text-base whitespace-nowrap"
            onClick={() => {
              if (typeof window !== 'undefined' && window.gtag) {
                window.gtag('event', 'demo_booking', {
                  source: 'header',
                });
              }
            }}
          >
            <Users className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
            <span>Demo</span>
          </a>
        </div>
      </NavBody>

      {/* Mobile Navigation */}
      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo />
          <MobileNavToggle
            isOpen={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          />
        </MobileNavHeader>

        <MobileNavMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)}>
          {navItems.map((item, idx) => {
            const isActive = location.pathname === item.link;
            return (
              <Link
                key={idx}
                to={item.link}
                className={`w-full py-3 px-4 rounded-lg transition-all font-display text-sm uppercase tracking-wider font-semibold ${
                  isActive
                    ? "text-[#FF6B35] bg-[#FF6B35]/10 border border-[#FF6B35]/30"
                    : "text-white/90 hover:text-[#FF6B35] hover:bg-white/5"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            );
          })}
          <div className="mt-2 w-full flex justify-center">
            <AskAIButton 
              variant="outline" 
              size="default"
              className="w-full"
            />
          </div>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScEhR0UH4QBYOWjG8ADyqwzv10Hq1ud6f92DGhT_3Wws-uHUA/viewform?usp=dialog"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book a free demo class"
            className="flex items-center justify-center gap-2 px-4 py-3 bg-[#FF6B35] text-white rounded-lg font-medium hover:bg-[#FF8C42] transition-colors mt-2 text-base sm:text-lg w-full"
            onClick={() => {
              setMobileMenuOpen(false);
              if (typeof window !== 'undefined' && window.gtag) {
                window.gtag('event', 'demo_booking', {
                  source: 'mobile_menu',
                });
              }
            }}
          >
            <Users className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            <span>Demo</span>
          </a>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
    </>
  );
}
