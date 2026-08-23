import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, TrendingUp, Users, Award, FileText, Mic, Target, Compass, ShieldCheck, Presentation } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal from "@/components/ScrollReveal";
import SEO from "@/components/SEO";
import { getBreadcrumbSchema, getReviewSchema } from "@/lib/structuredData";
import { Breadcrumb } from "@/components/Breadcrumb";

const companyLogos = [
  { 
    name: "Google", 
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/google.svg",
    alt: "Google logo"
  },
  { 
    name: "Microsoft", 
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoft.svg",
    alt: "Microsoft logo"
  },
  { 
    name: "Amazon", 
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazon.svg",
    alt: "Amazon logo"
  },
  { 
    name: "Meta", 
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/meta.svg",
    alt: "Meta logo"
  },
  { 
    name: "IBM", 
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ibm.svg",
    alt: "IBM logo"
  },
  { 
    name: "Accenture", 
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/accenture.svg",
    alt: "Accenture logo"
  },
  { 
    name: "TCS", 
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/tcs.svg",
    alt: "TCS logo"
  },
  { 
    name: "Infosys", 
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/infosys.svg",
    alt: "Infosys logo"
  },
  { 
    name: "Wipro", 
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/wipro.svg",
    alt: "Wipro logo"
  },
  { 
    name: "NVIDIA", 
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/nvidia.svg",
    alt: "NVIDIA logo"
  },
];

const placementProcess = [
  {
    step: "1",
    title: "Resume That Gets Interviews",
    description: "Our experts craft an ATS-optimized resume that actually gets past recruiters and lands you interviews at top companies.",
  },
  {
    step: "2",
    title: "Skill Gap Analysis",
    description: "We identify exactly what companies want and help you build those skills through targeted projects and practice.",
  },
  {
    step: "3",
    title: "Real Interview Practice",
    description: "Mock interviews with actual AI engineers and hiring managers. Get real feedback, not generic advice.",
  },
  {
    step: "4",
    title: "Direct Company Connections",
    description: "We connect you directly with our partner companies actively hiring. Skip the job portal noise.",
  },
  {
    step: "5",
    title: "Interview Mastery",
    description: "Personalized coaching on technical rounds, system design, and behavioral interviews. We prep you for what actually comes up.",
  },
  {
    step: "6",
    title: "Ongoing Placement Support",
    description: "We don't stop after graduation. We're with you until you land your dream AI role. That's our promise.",
  },
];

const successMetrics = [
  {
    icon: TrendingUp,
    value: "5000+",
    label: "Community Members",
    color: "text-[#FF6B35]",
    bgColor: "bg-[#FF6B35]/10",
    borderColor: "border-[#FF6B35]/30",
  },
  {
    icon: Users,
    value: "500+",
    label: "AI Solutions Deployed",
    color: "text-[#FF6B35]",
    bgColor: "bg-[#FF6B35]/10",
    borderColor: "border-[#FF6B35]/30",
  },
  {
    icon: Award,
    value: "4.5 LPA",
    label: "Average Package",
    color: "text-[#FF6B35]",
    bgColor: "bg-[#FF6B35]/10",
    borderColor: "border-[#FF6B35]/30",
  },
  {
    icon: CheckCircle2,
    value: "100%",
    label: "Placement Guidance",
    color: "text-[#FF6B35]",
    bgColor: "bg-[#FF6B35]/10",
    borderColor: "border-[#FF6B35]/30",
  },
];

const Placements = () => {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Placements", url: "/placements" }
  ]);

  const reviewSchema = getReviewSchema([
    {
      author: "Rahul Sharma",
      rating: 5,
      reviewBody: "NeoMinds TechHub helped me land my dream job at Microsoft. The community support and real projects made all the difference. Highly recommend!",
      datePublished: "2024-11-15"
    },
    {
      author: "Priya Reddy",
      rating: 5,
      reviewBody: "Best techhub in Hyderabad! The learn-teach-grow model at NeoMinds TechHub is amazing. Got placed at Apollo with 7.2 LPA.",
      datePublished: "2024-10-20"
    }
  ]);

  return (
    <>
      <SEO
        title="Placements & Careers | NeoMinds TechHub"
        description="Train on real client projects, land your first AI role. 5000+ community members, 4.5 LPA average package, 500+ AI solutions deployed. Start your AI career today!"
        keywords="AI placements Hyderabad, AI career training, real client project experience, AI career placements, neomindstechhub placements"
        url="/placements"
        structuredData={breadcrumbSchema}
      />
      <div className="min-h-screen bg-transparent pt-24 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16">
        <Breadcrumb items={[{ label: "Placements", href: "/placements" }]} />
        {/* Header Section */}
        <div className="text-center space-y-4 mb-10 sm:mb-14 md:mb-16">
          <ScrollReveal
            size="xl"
            containerClassName="my-0"
            textClassName="font-bold leading-tight text-white"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35]">
              Where Our Community Members Land
            </h1>
          </ScrollReveal>
          <p className="text-base sm:text-lg md:text-xl text-white/50 max-w-2xl mx-auto px-4 break-words">
            Real community members. Real companies. Real salaries. See where NeoMinds TechHub members are building their AI careers right now.
          </p>
        </div>

        {/* Success Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 sm:mb-20">
          {successMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <Card
                key={index}
                className={`border ${metric.borderColor} bg-[#08080d] hover:scale-105 transition-transform duration-300`}
                style={{ boxShadow: "0 16px 48px rgba(0,0,0,0.6), 0 0 20px rgba(255,107,53,0.06)" }}
              >
                <CardContent className="p-6 text-center">
                  <div className={`inline-flex p-3 rounded-lg ${metric.bgColor} ${metric.borderColor} border mb-4`}>
                    <Icon className={`w-6 h-6 ${metric.color}`} />
                  </div>
                  <div className={`text-3xl sm:text-4xl font-bold ${metric.color} mb-2`}>
                    {metric.value}
                  </div>
                  <div className="text-sm text-white/70">{metric.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Company Logos Section */}
        <div className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-white">
            Top Companies Hiring Our Graduates
          </h2>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent p-8 sm:p-12 backdrop-blur-md">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,107,53,0.15),_transparent_45%)]" />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
              {companyLogos.map((company, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center p-6 rounded-lg border border-white/10 bg-black/30 hover:border-[#FF6B35]/50 hover:bg-[#FF6B35]/5 transition-all duration-300 group"
                >
                  <div className="w-20 h-20 sm:w-24 sm:h-24 group-hover:scale-110 transition-transform duration-300 flex items-center justify-center">
                    <img 
                      src={company.logo} 
                      alt={company.alt || `${company.name} logo`}
                      className="max-w-full max-h-full object-contain filter brightness-0 invert opacity-80 group-hover:opacity-100 transition-opacity"
                      loading="lazy"
                      onError={(e) => {
                        // Fallback to text if image fails to load
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent && !parent.querySelector('.fallback-text')) {
                          const fallback = document.createElement('div');
                          fallback.className = 'fallback-text text-2xl font-bold text-white/60';
                          fallback.textContent = company.name.charAt(0);
                          parent.appendChild(fallback);
                        }
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Placement Process */}
        <div className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-white">
            Our Placement Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {placementProcess.map((process, index) => (
              <Card
                key={index}
                className="border border-white/[0.08] bg-[#08080d] hover:border-[#FF6B35]/40 transition-all duration-300"
                style={{ boxShadow: "0 16px 48px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,107,53,0.04)" }}
              >
                <CardHeader>
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#FF6B35] flex items-center justify-center text-white font-bold text-lg">
                      {process.step}
                    </div>
                    <CardTitle className="text-lg break-words bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">{process.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-white/70 break-words">{process.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Placement Guarantee - We Build Confidence */}
        <div className="mb-16 sm:mb-20">
          <div className="text-center mb-8">
            <Badge className="bg-[#FF6B35]/20 text-[#FF6B35] border-[#FF6B35]/30 mb-4">
              <ShieldCheck className="w-4 h-4 mr-2" />
              PLACEMENT GUARANTEE
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-white">
              We Build Your Confidence to Crack Any Job
            </h2>
            <p className="text-base text-white/70 max-w-2xl mx-auto">
              Getting a job isn't just about skills—it's about confidence. We prepare you for every aspect of the job hunt, from resume to final handshake.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Perfect Resume Building */}
            <Card className="border border-white/[0.08] bg-[#08080d] hover:border-[#FF6B35]/40 transition-all duration-300 group" style={{ boxShadow: "0 16px 48px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,107,53,0.04)" }}>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-[#FF6B35]/10 border border-[#FF6B35]/30 flex items-center justify-center mb-4 group-hover:bg-[#FF6B35]/20 transition-all">
                  <FileText className="w-6 h-6 text-[#FF6B35]" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-white">Perfect Resume Building</h3>
                <p className="text-white/70 text-sm">
                  ATS-optimized resumes that get past recruiters. We help you highlight projects, skills, and achievements that matter to hiring managers.
                </p>
              </CardContent>
            </Card>

            {/* Technical Seminars */}
            <Card className="border border-white/[0.08] bg-[#08080d] hover:border-[#FF6B35]/40 transition-all duration-300 group" style={{ boxShadow: "0 16px 48px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,107,53,0.04)" }}>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-[#FF6B35]/10 border border-[#FF6B35]/30 flex items-center justify-center mb-4 group-hover:bg-[#FF6B35]/20 transition-all">
                  <Presentation className="w-6 h-6 text-[#FF6B35]" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-white">Technical Seminars by Industry Pros</h3>
                <p className="text-white/70 text-sm">
                  Learn directly from engineers at Google, Microsoft, Amazon. Get insider knowledge on what companies actually look for in candidates.
                </p>
              </CardContent>
            </Card>

            {/* Mock Interviews */}
            <Card className="border border-white/[0.08] bg-[#08080d] hover:border-[#FF6B35]/40 transition-all duration-300 group" style={{ boxShadow: "0 16px 48px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,107,53,0.04)" }}>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-[#FF6B35]/10 border border-[#FF6B35]/30 flex items-center justify-center mb-4 group-hover:bg-[#FF6B35]/20 transition-all">
                  <Mic className="w-6 h-6 text-[#FF6B35]" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-white">Mock Interviews</h3>
                <p className="text-white/70 text-sm">
                  Practice with real hiring managers and AI engineers. Get brutally honest feedback on technical skills, communication, and body language.
                </p>
              </CardContent>
            </Card>

            {/* Job Application Strategies */}
            <Card className="border border-white/[0.08] bg-[#08080d] hover:border-[#FF6B35]/40 transition-all duration-300 group" style={{ boxShadow: "0 16px 48px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,107,53,0.04)" }}>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-[#FF6B35]/10 border border-[#FF6B35]/30 flex items-center justify-center mb-4 group-hover:bg-[#FF6B35]/20 transition-all">
                  <Target className="w-6 h-6 text-[#FF6B35]" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-white">Smart Job Application Strategies</h3>
                <p className="text-white/70 text-sm">
                  Learn the loopholes—where to apply, when to apply, how to follow up, and how to stand out in a sea of applicants. Skip the job portal noise.
                </p>
              </CardContent>
            </Card>

            {/* Interview Guidance */}
            <Card className="border border-white/[0.08] bg-[#08080d] hover:border-[#FF6B35]/40 transition-all duration-300 group" style={{ boxShadow: "0 16px 48px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,107,53,0.04)" }}>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-[#FF6B35]/10 border border-[#FF6B35]/30 flex items-center justify-center mb-4 group-hover:bg-[#FF6B35]/20 transition-all">
                  <Compass className="w-6 h-6 text-[#FF6B35]" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-white">Interview Day Guidance</h3>
                <p className="text-white/70 text-sm">
                  From what to wear to how to negotiate salary—we guide you through every interview. Company-specific prep so you know exactly what to expect.
                </p>
              </CardContent>
            </Card>

            {/* Lifetime Support */}
            <Card className="border border-white/[0.08] bg-[#08080d] hover:border-[#FF6B35]/40 transition-all duration-300 group" style={{ boxShadow: "0 16px 48px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,107,53,0.04)" }}>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-[#FF6B35]/10 border border-[#FF6B35]/30 flex items-center justify-center mb-4 group-hover:bg-[#FF6B35]/20 transition-all">
                  <ShieldCheck className="w-6 h-6 text-[#FF6B35]" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-white">Until You Get Hired</h3>
                <p className="text-white/70 text-sm">
                  We don't abandon you after graduation. Our support continues until you land your dream job. That's our placement guarantee promise.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* 100% Placement Guidance Promise */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent px-6 py-10 sm:px-10 sm:py-12 md:px-16 md:py-16 lg:px-20 lg:py-20 backdrop-blur-md">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,107,53,0.15),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(255,107,53,0.12),_transparent_40%)]" />
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex p-4 rounded-full bg-[#FF6B35]/10 border border-[#FF6B35]/30 mb-4">
              <CheckCircle2 className="w-8 h-8 text-[#FF6B35]" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              We Don't Stop Until You're Hired
            </h2>
            <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto">
              No empty promises. We build your confidence with perfect resume building, mock interviews with industry professionals, smart job application strategies, and personalized interview guidance. Our focus on building 200% skills ensures you're industry-ready.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-4">
              <Badge variant="outline" className="border-[#FF6B35]/40 bg-[#FF6B35]/10 text-[#FF6B35] px-4 py-2">
                Resume Building
              </Badge>
              <Badge variant="outline" className="border-[#FF6B35]/40 bg-[#FF6B35]/10 text-[#FF6B35] px-4 py-2">
                Technical Seminars
              </Badge>
              <Badge variant="outline" className="border-[#FF6B35]/40 bg-[#FF6B35]/10 text-[#FF6B35] px-4 py-2">
                Mock Interviews
              </Badge>
              <Badge variant="outline" className="border-[#FF6B35]/40 bg-[#FF6B35]/10 text-[#FF6B35] px-4 py-2">
                Job Application Loopholes
              </Badge>
              <Badge variant="outline" className="border-[#FF6B35]/40 bg-[#FF6B35]/10 text-[#FF6B35] px-4 py-2">
                Interview Guidance
              </Badge>
            </div>
            <Button
              size="lg"
              asChild
              className="mt-6 bg-[#FF6B35] text-black hover:bg-[#FF8C42] font-semibold shadow-[0_0_30px_rgba(255,107,53,0.5)] hover:shadow-[0_0_40px_rgba(255,107,53,0.7)] transition-all duration-300"
            >
              <Link to="/courses">Start Your Journey</Link>
            </Button>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default Placements;

