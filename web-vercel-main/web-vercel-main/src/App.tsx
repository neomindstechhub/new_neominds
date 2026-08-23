import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { HelmetProvider } from "react-helmet-async";
import { useState, Suspense, lazy } from "react";
import { Navigation } from "./components/Navigation";
import SplashScreen from "./components/SplashScreen";
import ScrollProgress from "./components/ScrollProgress";
import ScrollToTop from "./components/ScrollToTop";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import LiquidEther from "./components/LiquidEther";
import ErrorBoundary from "./components/ErrorBoundary";
import PageLoader from "./components/PageLoader";
import SkipToMain from "./components/SkipToMain";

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
const FAQ = lazy(() => import("./pages/FAQ"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => {
  // Show splash screen every time the website is reloaded
  const [showSplash, setShowSplash] = useState(true);

  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider attribute="class" defaultTheme="dark">
          <TooltipProvider>
            <ErrorBoundary>
              <Toaster />
              <Sonner />
              {showSplash ? (
                <SplashScreen onComplete={() => setShowSplash(false)} />
              ) : (
                <BrowserRouter
                  future={{
                    v7_startTransition: true,
                    v7_relativeSplatPath: true,
                  }}
                >
                  {/* Skip to Main Content - Accessibility */}
                  <SkipToMain />
                  
                  {/* Global Liquid Animation - Always running on all pages */}
                  <div 
                    className="fixed inset-0 z-0 pointer-events-none"
                    style={{ 
                      visibility: 'visible',
                      opacity: 1,
                      willChange: 'auto'
                    }}
                  >
                    <div 
                      className="absolute inset-0 w-full h-full"
                      style={{
                        minHeight: '100vh',
                        minWidth: '100vw'
                      }}
                    >
                      <LiquidEther
                        colors={['#FF4500', '#FF6347', '#FF8C00', '#FFA500', '#FFD700']}
                        mouseForce={20}
                        cursorSize={100}
                        isViscous={false}
                        viscous={30}
                        iterationsViscous={32}
                        iterationsPoisson={32}
                        resolution={0.5}
                        isBounce={false}
                        autoDemo={true}
                        autoSpeed={0.8}
                        autoIntensity={2.2}
                        takeoverDuration={0.25}
                        autoResumeDelay={0}
                        autoRampDuration={0.3}
                      />
                    </div>
                  </div>
                  
                  <ScrollToTop />
                  <ScrollProgress />
                  <Navigation />
                  
                  {/* Main Content */}
                  <main id="main-content">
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
                        <Route path="/faq" element={<FAQ />} />
                        <Route path="*" element={<NotFound />} />
                      </Routes>
                    </Suspense>
                  </main>
                  
                  <Footer />
                  <Chatbot />
                </BrowserRouter>
              )}
            </ErrorBoundary>
          </TooltipProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
};

export default App;
