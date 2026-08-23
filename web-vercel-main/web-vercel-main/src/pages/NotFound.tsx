import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-transparent">
      <div className="text-center">
        <h1 className="mb-4 text-4xl sm:text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35]">
          404
        </h1>
        <p className="mb-4 text-xl sm:text-2xl text-white/80">Oops! Page not found</p>
        <p className="mb-6 text-sm text-white/60">The page you're looking for doesn't exist.</p>
        <Link
          to="/"
          className="inline-block px-6 py-3 bg-[#FF6B35] text-white hover:bg-[#FF8C42] font-semibold rounded-lg transition-all duration-300 shadow-[0_0_30px_rgba(255,107,53,0.5)] hover:shadow-[0_0_40px_rgba(255,107,53,0.7)]"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
