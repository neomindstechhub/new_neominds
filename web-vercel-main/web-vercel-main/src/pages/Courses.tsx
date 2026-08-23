import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Download, Filter, Zap, Code, Settings, Monitor, BarChart3, TrendingUp, Megaphone } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import CareerPathsTimeline from "@/components/CareerPathsTimeline";
import SEO from "@/components/SEO";
import { getBreadcrumbSchema } from "@/lib/structuredData";

interface Course {
  id: string;
  slug: string;
  title: string;
  domain: string;
  duration: string;
  mode: "Online" | "Offline" | "Hybrid";
  level: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  description: string;
  projects: number;
  certifications: string[];
  placementSupport: boolean;
  fee: string;
  emiAvailable: boolean;
  color: string;
}

const courses: Course[] = [
  {
    id: "0",
    slug: "ai-power-user",
    title: "AI Power User",
    domain: "Productivity",
    duration: "6 Weeks",
    mode: "Online",
    level: "Beginner to Intermediate",
    icon: Zap,
    description: "The course for everyone. Learn to leverage AI power and apply it in your domain. Master AI tools, automation, and workflows that transform any role—no technical background required.",
    projects: 4,
    certifications: ["Notion AI Pro", "Zapier Expert"],
    placementSupport: true,
    fee: "₹75,000",
    emiAvailable: true,
    color: "255,140,66",
  },
  {
    id: "0.5",
    slug: "ai-engineer",
    title: "AI Engineer",
    domain: "Engineering",
    duration: "24 Weeks",
    mode: "Hybrid",
    level: "Advanced",
    icon: Code,
    description: "Become a production-ready AI engineer with specializations in Education, Healthcare, E-commerce, Banking, Social Media, and Agentic AI. Build real AI systems that solve industry problems.",
    projects: 6,
    certifications: ["AWS Certified ML", "LangChain Pro"],
    placementSupport: true,
    fee: "₹1,80,000",
    emiAvailable: true,
    color: "255,107,53",
  },
  {
    id: "0.6",
    slug: "agentic-ai-automation",
    title: "Agentic AI & Automation",
    domain: "Automation",
    duration: "8 Weeks",
    mode: "Hybrid",
    level: "Intermediate to Advanced",
    icon: Settings,
    description: "Master the future of AI. Learn to build autonomous AI agents and automation systems that reduce manual work. Create intelligent workflows that think, decide, and act independently.",
    projects: 5,
    certifications: ["Agentic AI Specialist", "Automation Expert"],
    placementSupport: true,
    fee: "₹1,65,000",
    emiAvailable: true,
    color: "255,107,53",
  },
  {
    id: "0.7",
    slug: "full-stack-vibe-coding",
    title: "Full Stack Development (Vibe Coding)",
    domain: "Full Stack",
    duration: "12 Weeks",
    mode: "Hybrid",
    level: "Intermediate",
    icon: Monitor,
    description: "Build mobile and web applications with hands-on practice. Master frontend, backend, and full-stack development through real projects. Ship production-ready apps from day one.",
    projects: 5,
    certifications: ["Meta Frontend", "Node.js Pro"],
    placementSupport: true,
    fee: "₹1,40,000",
    emiAvailable: true,
    color: "255,140,66",
  },
  {
    id: "0.8",
    slug: "applied-data-science-genai",
    title: "AI Data Science",
    domain: "Data Science",
    duration: "20 Weeks",
    mode: "Hybrid",
    level: "Intermediate to Advanced",
    icon: BarChart3,
    description: "Become an expert in machine learning and deep learning with domain specializations in Healthcare, E-commerce, Banking, and Education. Master advanced algorithms, model training, and deployment.",
    projects: 6,
    certifications: ["Google Cloud ML Engineer", "Applied GenAI"],
    placementSupport: true,
    fee: "₹1,60,000",
    emiAvailable: true,
    color: "255,107,53",
  },
  {
    id: "0.9",
    slug: "advanced-data-analytics-genai",
    title: "AI Data Analytics",
    domain: "Analytics",
    duration: "12 Weeks",
    mode: "Online",
    level: "Beginner to Intermediate",
    icon: TrendingUp,
    description: "Transform raw data into actionable insights with AI-powered analytics. Master data visualization, statistical analysis, and predictive modeling to drive data-driven decisions.",
    projects: 4,
    certifications: ["Power BI Expert", "GenAI Analyst"],
    placementSupport: true,
    fee: "₹1,10,000",
    emiAvailable: true,
    color: "255,140,66",
  },
  {
    id: "0.97",
    slug: "digital-marketing-analyst",
    title: "AI Digital Marketing Analyst",
    domain: "Marketing",
    duration: "3 Months",
    mode: "Online",
    level: "Beginner to Intermediate",
    icon: Megaphone,
    description: "Explore the complete world of digital marketing with AI. Master SEO, social media analytics, campaign optimization, and AI-driven marketing strategies that deliver real results.",
    projects: 3,
    certifications: ["Google Analytics", "Meta Marketing Science"],
    placementSupport: true,
    fee: "₹95,000",
    emiAvailable: true,
    color: "255,140,66",
  },
];

const Courses = () => {
  const [selectedDomain, setSelectedDomain] = useState<string>("all");
  const [selectedDuration, setSelectedDuration] = useState<string>("all");
  const [selectedMode, setSelectedMode] = useState<string>("all");

  const domains = ["all", ...Array.from(new Set(courses.map((c) => c.domain)))];
  const durations = ["all", ...Array.from(new Set(courses.map((c) => c.duration)))];
  const modes = ["all", ...Array.from(new Set(courses.map((c) => c.mode)))];

  const filteredCourses = courses.filter((course) => {
    const domainMatch = selectedDomain === "all" || course.domain === selectedDomain;
    const durationMatch = selectedDuration === "all" || course.duration === selectedDuration;
    const modeMatch = selectedMode === "all" || course.mode === selectedMode;
    return domainMatch && durationMatch && modeMatch;
  });

  const handleDownloadSyllabus = (courseSlug: string) => {
    // In a real app, this would download the PDF
    // You can implement actual download logic here
  };

const breadcrumbSchema = getBreadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Courses", url: "/courses" }
      ]);

      return (
        <>
          <SEO
            title="AI Courses | Hands-on Training | neominds TechHub"
            description="AI Engineer, Data Science, Agentic AI courses with real client projects. 73% placement rate. Industry certifications included."
            keywords="hands-on AI courses, real client projects, AI training Hyderabad, AI engineer course, AI Power User, Agentic AI course, Data Science training, real world AI projects, neomindstechhub courses"
            url="/courses"
            structuredData={breadcrumbSchema}
          />
      <div className="min-h-screen bg-transparent pt-24 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16">
        {/* Header Section */}
        <div className="text-center space-y-4 mb-8 sm:mb-10 md:mb-12">
          <ScrollReveal
            size="xl"
            containerClassName="my-0"
            textClassName="font-bold leading-tight text-white"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35]">
              Domain-Specific AI Programs
            </h1>
          </ScrollReveal>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
            Specialized AI training tailored to real industry needs. Not generic courses—domain-focused programs that prepare you for actual roles.
          </p>
        </div>

        {/* Learning Roadmap Section */}
        <div id="learning-roadmap" className="py-8 sm:py-12 md:py-16 relative mb-8 sm:mb-10 md:mb-12">
          <div className="text-center space-y-4 mb-8 sm:mb-10 md:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35]">
              Your Learning Roadmap
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
              Your journey from application to placement in 5 simple steps
            </p>
          </div>
          <CareerPathsTimeline />
        </div>

        {/* Filters Section */}
        <div className="mb-8 sm:mb-10 md:mb-12">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent p-6 sm:p-8 backdrop-blur-md">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,107,53,0.15),_transparent_45%)]" />
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className="flex items-center gap-2 text-white">
                <Filter className="w-5 h-5 text-[#FF6B35]" />
                <span className="font-semibold text-lg">Filters</span>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 flex-1 w-full">
                <div className="flex-1 w-full sm:min-w-[150px]">
                  <Select value={selectedDomain} onValueChange={setSelectedDomain}>
                    <SelectTrigger className="bg-black/50 border-white/20 text-white w-full">
                      <SelectValue placeholder="Domain" />
                    </SelectTrigger>
                    <SelectContent className="bg-black border-white/20">
                      {domains.map((domain) => (
                        <SelectItem key={domain} value={domain} className="text-white">
                          {domain === "all" ? "All Domains" : domain}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex-1 w-full sm:min-w-[150px]">
                  <Select value={selectedDuration} onValueChange={setSelectedDuration}>
                    <SelectTrigger className="bg-black/50 border-white/20 text-white w-full">
                      <SelectValue placeholder="Duration" />
                    </SelectTrigger>
                    <SelectContent className="bg-black border-white/20">
                      {durations.map((duration) => (
                        <SelectItem key={duration} value={duration} className="text-white">
                          {duration === "all" ? "All Durations" : duration}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex-1 w-full sm:min-w-[150px]">
                  <Select value={selectedMode} onValueChange={setSelectedMode}>
                    <SelectTrigger className="bg-black/50 border-white/20 text-white w-full">
                      <SelectValue placeholder="Mode" />
                    </SelectTrigger>
                    <SelectContent className="bg-black border-white/20">
                      {modes.map((mode) => (
                        <SelectItem key={mode} value={mode} className="text-white">
                          {mode === "all" ? "All Modes" : mode}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredCourses.map((course) => (
            <Card
              key={course.id}
              className="relative overflow-hidden border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md hover:border-[#FF6B35]/50 transition-all duration-300 group"
              style={{
                boxShadow: `0 20px 60px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.05) inset, 0 2px 8px rgba(${course.color}, 0.2)`,
              }}
            >
              <div
                className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at center, rgba(${course.color}, 0.1), transparent 70%)`,
                }}
              />
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <div 
                    className="inline-flex p-3 rounded-xl"
                    style={{
                      backgroundColor: `rgba(${course.color}, 0.15)`,
                      border: `2px solid rgba(${course.color}, 0.3)`,
                    }}
                  >
                    <course.icon 
                      className="w-8 h-8 sm:w-10 sm:h-10"
                      style={{
                        color: `rgb(${course.color})`,
                      }}
                    />
                  </div>
                  <Badge
                    variant="outline"
                    className="border-[#FF6B35]/40 bg-[#FF6B35]/10 text-[#FF6B35]"
                  >
                    {course.mode}
                  </Badge>
                </div>
                <CardTitle className="text-xl sm:text-2xl font-bold text-white mb-2 break-words">
                  {course.title}
                </CardTitle>
                <CardDescription className="text-white/70 text-sm sm:text-base break-words">
                  {course.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="border-white/20 bg-white/5 text-white/90">
                    {course.duration}
                  </Badge>
                  <Badge variant="outline" className="border-white/20 bg-white/5 text-white/90">
                    {course.level}
                  </Badge>
                </div>
                <div className="space-y-2 text-sm text-white/80">
                  <div className="flex items-center gap-2">
                    <span className="text-[#FF6B35]">✓</span>
                    <span>{course.projects} Real Projects</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#FF6B35]">✓</span>
                    <span>{course.certifications.length} Certifications</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#FF6B35]">✓</span>
                    <span>{course.placementSupport ? "Placement Support" : "No Placement"}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col sm:flex-row gap-3">
                <Button
                  asChild
                  className="flex-1 bg-[#FF6B35] text-white hover:bg-[#FF8C42] font-semibold shadow-[0_0_30px_rgba(255,107,53,0.5)] hover:shadow-[0_0_40px_rgba(255,107,53,0.7)] transition-all duration-300"
                >
                  <Link to={`/courses/${course.slug}`}>Explore Program</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <p className="text-white/60 text-lg">No courses found matching your filters.</p>
            <Button
              variant="outline"
              className="mt-4 border-[#FF6B35] text-[#FF6B35] hover:bg-[#FF6B35]/10"
              onClick={() => {
                setSelectedDomain("all");
                setSelectedDuration("all");
                setSelectedMode("all");
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
      </div>
    </>
  );
};

export default Courses;

