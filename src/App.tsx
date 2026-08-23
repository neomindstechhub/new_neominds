import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { HelmetProvider } from "react-helmet-async";
import { useState, useEffect, useCallback, Suspense, lazy } from "react";
import { Navigation } from "./components/Navigation";
import SplashScreen from "./components/SplashScreen";
import ScrollProgress from "./components/ScrollProgress";
import ScrollToTop from "./components/ScrollToTop";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import SmokeyCursor from "./components/lightswind/smokey-cursor";
import ErrorBoundary from "./components/ErrorBoundary";
import PageLoader from "./components/PageLoader";
import SkipToMain from "./components/SkipToMain";
import { PWAInstallPrompt } from "./components/PWAInstallPrompt";
import { PWAUpdateNotification } from "./components/PWAUpdateNotification";
import { OfflineNotification } from "./components/OfflineNotification";
import { safeLocalStorage } from "./utils/safeStorage";
import ReactLenis from "lenis/react";
import { WhatsApp } from "./components/WhatsApp";

const SPLASH_SEEN_KEY = "nm_splash_seen";
const isMobileDevice = () => typeof window !== "undefined" && window.innerWidth < 768;
const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Lazy load pages for better performance
const Index = lazy(() => import("./pages/Index"));
const Courses = lazy(() => import("./pages/Courses"));
const CourseDetail = lazy(() => import("./pages/CourseDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const Placements = lazy(() => import("./pages/Placements"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const CustomTraining = lazy(() => import("./pages/CustomTraining"));
const Certifications = lazy(() => import("./pages/Certifications"));
const Partners = lazy(() => import("./pages/Partners"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogDetail = lazy(() => import("./pages/BlogDetail"));
const FAQ = lazy(() => import("./pages/FAQ"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => {
  // Skip splash for returning visitors
  const [showSplash, setShowSplash] = useState(
    () => !safeLocalStorage.getItem(SPLASH_SEEN_KEY)
  );
  const [isMobile, setIsMobile] = useState(isMobileDevice);
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMqChange);
    const onResize = () => setIsMobile(isMobileDevice());
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      mq.removeEventListener("change", onMqChange);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const handleSplashComplete = useCallback(() => {
    safeLocalStorage.setItem(SPLASH_SEEN_KEY, "1");
    setShowSplash(false);
  }, []);

  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider attribute="class" defaultTheme="dark">
          <TooltipProvider>
            <ErrorBoundary>
              <Toaster />
              <Sonner />
              {showSplash ? (
                <SplashScreen onComplete={handleSplashComplete} />
              ) : (
                <ReactLenis
                  root
                  options={{
                    lerp: 0.09,
                    duration: 1.2,
                    smoothWheel: true,
                    wheelMultiplier: 1.1,
                    touchMultiplier: 1.5,
                  }}
                >
                  <BrowserRouter
                    future={{
                      v7_startTransition: true,
                      v7_relativeSplatPath: true,
                    }}
                  >
                    {/* Skip to Main Content - Accessibility */}
                    <SkipToMain />
                    
                    {/* Smokey cursor effect – disabled on mobile & reduced-motion */}
                    {!isMobile && !reducedMotion && (
                      <SmokeyCursor
                        transparent={true}
                        autoColors={false}
                        enableShading={true}
                        splatRadius={0.18}
                        splatForce={5000}
                        densityDissipation={3.5}
                        velocityDissipation={2.5}
                        curl={4}
                        pressureIterations={20}
                      />
                    )}
                    
                    <ScrollToTop />
                    <ScrollProgress />
                    <Navigation />
                    
                    {/* Main Content */}
                    <main id="main-content" className="relative min-h-screen bg-black text-foreground grain vignette bg-mesh">
                      <Suspense fallback={<PageLoader />}>
                        <Routes>
                          <Route path="/" element={<Index />} />
                          <Route path="/courses" element={<Courses />} />
                          <Route path="/courses/:slug" element={<CourseDetail />} />
                          <Route path="/contact" element={<Contact />} />
                          <Route path="/placements" element={<Placements />} />
                          <Route path="/about" element={<About />} />
                          <Route path="/services" element={<Services />} />
                          <Route path="/custom-training" element={<CustomTraining />} />
                          <Route path="/certifications" element={<Certifications />} />
                          <Route path="/partners" element={<Partners />} />
                          <Route path="/blog" element={<Blog />} />
                          <Route path="/blog/:slug" element={<BlogDetail />} />
                          <Route path="/faq" element={<FAQ />} />
                          <Route path="*" element={<NotFound />} />
                        </Routes>
                      </Suspense>
                    </main>
                    
                    <Footer />
                    <Chatbot />
                    <WhatsApp />
                    <PWAInstallPrompt />
                    <PWAUpdateNotification />
                    <OfflineNotification />
                  </BrowserRouter>
                </ReactLenis>
              )}
            </ErrorBoundary>
          </TooltipProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
};

export default App;
