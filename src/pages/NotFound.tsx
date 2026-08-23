import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import SEO from "@/components/SEO";
import { Home, ArrowLeft, Search } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    if (import.meta.env.DEV) {
      console.warn("404 Error: User attempted to access non-existent route:", location.pathname);
    }
  }, [location.pathname]);

  return (
    <>
      <SEO
        title="404 - Page Not Found | NeoMinds TechHub"
        description="The page you're looking for doesn't exist. Return to NeoMinds TechHub homepage to explore our AI training programs."
        keywords="404, page not found, NeoMinds TechHub"
        url="/404"
      />
      <div className="relative flex min-h-screen items-center justify-center bg-transparent px-4 sm:px-6 overflow-hidden">

        {/* Ambient background glows */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#FF6B35] opacity-[0.04] blur-[120px]" />
          <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-[#a78bfa] opacity-[0.04] blur-[100px]" />
          <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-[#60a5fa] opacity-[0.04] blur-[90px]" />
        </div>

        {/* Card container */}
        <div
          className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/[0.08] bg-[#08080d] px-8 py-14 sm:px-12 sm:py-16 text-center"
          style={{ boxShadow: "0 40px 120px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,107,53,0.06)" }}
        >
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-3xl"
            style={{ background: "linear-gradient(90deg, transparent 0%, #FF6B35 40%, #FF8C42 60%, transparent 100%)" }}
          />

          {/* Corner glow */}
          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full blur-[80px] pointer-events-none"
            style={{ background: "rgba(255,107,53,0.08)" }}
          />

          {/* 404 number */}
          <div className="relative mb-6">
            <p
              className="text-[96px] sm:text-[120px] font-black leading-none tracking-tighter select-none"
              style={{
                background: "linear-gradient(135deg, #FF6B35 0%, #FF8C42 50%, #FFD700 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                filter: "drop-shadow(0 0 40px rgba(255,107,53,0.3))",
              }}
            >
              404
            </p>
          </div>

          {/* Icon */}
          <div className="inline-flex p-3 rounded-2xl mb-6"
            style={{
              background: "rgba(255,107,53,0.08)",
              border: "1px solid rgba(255,107,53,0.2)",
              boxShadow: "0 0 24px rgba(255,107,53,0.12)",
            }}
          >
            <Search className="w-6 h-6 text-[#FF6B35]" />
          </div>

          {/* Heading */}
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3 leading-tight">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-white/45 mb-10 leading-relaxed max-w-sm mx-auto">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-black transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%)",
                boxShadow: "0 0 28px rgba(255,107,53,0.45)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 40px rgba(255,107,53,0.65)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 28px rgba(255,107,53,0.45)";
              }}
            >
              <Home className="w-4 h-4" />
              Return to Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white/70 border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] hover:text-white transition-all duration-300"
            >
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </button>
          </div>

          {/* Monospace tag */}
          <p className="mt-10 font-mono text-[10px] tracking-widest text-white/15 uppercase">
            error · 404 · not_found
          </p>
        </div>
      </div>
    </>
  );
};

export default NotFound;
