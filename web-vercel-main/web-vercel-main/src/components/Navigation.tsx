import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Users } from "lucide-react";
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
// import ProfessionBanner from "./ProfessionBanner"; // Disabled - uncomment when needed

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
    <Navbar>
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
        
        {/* Demo button on the right */}
        <div className="flex-shrink-0">
          <a
            href="https://forms.gle/NWNM93SsxUFJspq5A"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 bg-[#FF6B35] text-white rounded-lg font-medium hover:bg-[#FF8C42] transition-colors text-xs sm:text-sm md:text-base whitespace-nowrap"
          >
            <Users className="w-3 h-3 sm:w-4 sm:h-4" />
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
                className={`w-full py-3 px-4 rounded-lg transition-all text-base sm:text-lg ${
                  isActive
                    ? "text-[#FF6B35] font-semibold bg-[#FF6B35]/10 border border-[#FF6B35]/30"
                    : "text-white/90 hover:text-[#FF6B35] hover:bg-white/5"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            );
          })}
          <a
            href="https://forms.gle/NWNM93SsxUFJspq5A"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-4 py-3 bg-[#FF6B35] text-white rounded-lg font-medium hover:bg-[#FF8C42] transition-colors mt-2 text-base sm:text-lg w-full"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Users className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Demo</span>
          </a>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
    {/* <ProfessionBanner /> */}
    </>
  );
}
