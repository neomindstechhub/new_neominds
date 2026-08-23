import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export const Breadcrumb = ({ items, className }: BreadcrumbProps) => {
  const location = useLocation();
  
  // Don't show breadcrumb on homepage
  if (location.pathname === "/") return null;

  return (
    <nav 
      aria-label="Breadcrumb" 
      className={cn("flex items-center gap-2 text-sm py-4 px-4 sm:px-6 md:px-8", className)}
    >
      <Link 
        to="/" 
        aria-label="Home"
        className="text-muted-foreground hover:text-[#FF6B35] transition-colors"
      >
        <Home className="w-4 h-4" />
      </Link>
      {items.map((item, index) => (
        <span key={item.href} className="flex items-center gap-2">
          <ChevronRight className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
          {index === items.length - 1 ? (
            <span className="text-foreground font-medium" aria-current="page">
              {item.label}
            </span>
          ) : (
            <Link 
              to={item.href} 
              className="text-muted-foreground hover:text-[#FF6B35] transition-colors"
            >
              {item.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
};

