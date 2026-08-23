import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Target, FileText, Users, Building2, GraduationCap, Briefcase, CheckCircle2, Rocket, Brain, Award, TrendingUp, Clock, Shield, Zap, Heart, Star } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal from "@/components/ScrollReveal";
import TeamCarousel from "@/components/TeamCarousel";
import SEO from "@/components/SEO";
import { getOrganizationSchema, getBreadcrumbSchema } from "@/lib/structuredData";

const About = () => {
  const organizationSchema = getOrganizationSchema();
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "About", url: "/about" }
  ]);

  return (
    <>
      <SEO
        title="About Us | AI Training Experts | neominds TechHub"
        description="India's first AI bootcamp with hands-on training. 5000+ students, 73% placement rate. Learn AI with real client projects."
        keywords="about neomindstechhub, hands-on AI training, real client projects, neominds techhub, tech community Hyderabad, learn teach grow together, AI techhub, neominds team, AI community"
        url="/about"
        structuredData={[organizationSchema, breadcrumbSchema]}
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
              About neominds TechHub
            </h1>
          </ScrollReveal>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
            Learn. Teach. Grow Together.
          </p>
        </div>

        {/* Vision & Mission Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 rounded-lg bg-[#FF6B35]/10 border border-[#FF6B35]/30">
                  <Target className="w-6 h-6 text-[#FF6B35]" />
                </div>
                <CardTitle className="text-2xl font-bold text-white">Our Vision</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-white/80 text-base leading-relaxed break-words">
                <strong className="text-white">A techhub where everyone learns, teaches, and grows together.</strong> We envision neomindstechhub.com as a thriving tech community where members don't just learn—they teach others, share knowledge, build real projects together, and grow their careers as a community. Our goal is to create a space where learning is collaborative, teaching is encouraged, and growth is collective.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 rounded-lg bg-[#FF6B35]/10 border border-[#FF6B35]/30">
                  <FileText className="w-6 h-6 text-[#FF6B35]" />
                </div>
                <CardTitle className="text-2xl font-bold text-white">Our Mission</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-white/80 text-base leading-relaxed break-words">
                <strong className="text-white">Build a techhub community where learning, teaching, and growing happens together.</strong> At neomindstechhub.com, we create a collaborative environment where members learn AI skills, teach others what they know, work on real client projects together, and grow their careers as a community. Through peer-to-peer learning, real projects, and community support, we ensure everyone doesn't just learn—they learn together, teach together, and grow together.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Dual Model Section */}
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 text-center">
            Corporate Office + Institute Dual Model
          </h2>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent px-6 py-12 sm:px-10 md:px-16 md:py-16 lg:px-20 lg:py-20 backdrop-blur-md">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,107,53,0.15),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(255,107,53,0.12),_transparent_40%)]" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-lg bg-[#FF6B35]/10 border border-[#FF6B35]/30">
                    <Building2 className="w-6 h-6 text-[#FF6B35]" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Corporate Office</h3>
                </div>
                <p className="text-white/80 leading-relaxed">
                  Our corporate office is where real AI projects happen. Students work on actual client projects in a
                  professional environment, learning not just the technology, but also how to work in teams, meet
                  deadlines, and deliver production-ready solutions.
                </p>
                <ul className="space-y-2">
                  {[
                    "Real client projects",
                    "Professional workspace",
                    "Industry-standard tools",
                    "Team collaboration",
                    "Project management",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-white/80">
                      <CheckCircle2 className="w-4 h-4 text-[#FF6B35] flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-lg bg-[#FF6B35]/10 border border-[#FF6B35]/30">
                    <GraduationCap className="w-6 h-6 text-[#FF6B35]" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Training Institute</h3>
                </div>
                <p className="text-white/80 leading-relaxed">
                  Our institute provides structured learning with domain-specific curricula, hands-on labs, and expert
                  guidance. Students learn the fundamentals, work on projects, and get certified—all while being
                  mentored by industry professionals.
                </p>
                <ul className="space-y-2">
                  {[
                    "Domain-specific curricula",
                    "Hands-on labs",
                    "Expert instructors",
                    "Certification programs",
                    "Placement support",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-white/80">
                      <CheckCircle2 className="w-4 h-4 text-[#FF6B35] flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-8 p-6 rounded-lg border border-[#FF6B35]/30 bg-[#FF6B35]/5">
              <p className="text-white/90 text-center">
                <strong className="text-white">The Best of Both Worlds:</strong> Learn in a structured environment,
                apply in a real corporate setting. This unique dual model ensures our students are not just trained, but
                truly prepared for the industry.
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <Badge className="bg-[#FF6B35]/20 text-[#FF6B35] border-[#FF6B35]/30 mb-4">
              <Star className="w-4 h-4 mr-2" />
              WHY WE'RE DIFFERENT
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Why Choose neominds?
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              We're not another tutorial factory. We're a launchpad for AI careers. Here's what makes us India's most trusted AI bootcamp.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Briefcase,
                title: "Real Client Projects, Real Deadlines",
                description: "Forget dummy projects. You'll work on actual client work with real stakeholders, real deadlines, and real pressure. Build a portfolio that hiring managers take seriously—because it's real work, not classroom exercises.",
                highlight: "100% Real Projects",
                color: "255,107,53",
              },
              {
                icon: Brain,
                title: "Active AI Engineers as Mentors",
                description: "Learn from people who ship production AI systems right now—not teachers who left the industry 5 years ago. Our mentors work at companies building cutting-edge AI and know exactly what gets you hired.",
                highlight: "Industry Insiders",
                color: "255,107,53",
              },
              {
                icon: Target,
                title: "Domain Specializations That Pay More",
                description: "Healthcare AI, Banking AI, E-commerce AI—pick your niche. Specialized AI engineers earn 30-50% more than generalists. We help you become the expert companies desperately need in their specific industry.",
                highlight: "Higher Salaries",
                color: "255,140,66",
              },
              {
                icon: Shield,
                title: "Placement Guarantee (We Mean It)",
                description: "73% placement rate isn't a marketing number—it's our track record. Resume building, mock interviews with real hiring managers, company connections, and interview coaching. We don't stop until you're hired.",
                highlight: "73% Get Hired",
                color: "255,107,53",
              },
              {
                icon: Users,
                title: "Small Batches, Personal Attention",
                description: "Max 15 students per batch. No getting lost in a crowd of 100. You get personal mentorship, 1-on-1 doubt clearing, and instructors who actually know your name and track your progress.",
                highlight: "Max 15 Per Batch",
                color: "255,107,53",
              },
              {
                icon: Building2,
                title: "Corporate Office Environment",
                description: "Train in a real office, not a cramped classroom. Experience corporate culture, professional communication, client meetings, and workplace dynamics before your first job. You'll fit in from Day 1.",
                highlight: "Real Office Experience",
                color: "255,140,66",
              },
              {
                icon: Rocket,
                title: "Curriculum Updated Every Month",
                description: "AI changes fast. Our curriculum is updated monthly based on real job postings and HR intel from top companies. You learn what's being hired for right now—not what was hot 2 years ago.",
                highlight: "Always Current",
                color: "255,107,53",
              },
              {
                icon: Award,
                title: "Industry Certifications Included",
                description: "AWS, Microsoft, Google Cloud, IBM certifications are part of your training. These credentials on your resume tell recruiters you're serious and verified by the biggest names in tech.",
                highlight: "AWS + Google + Microsoft",
                color: "255,107,53",
              },
              {
                icon: Heart,
                title: "Lifetime Community Access",
                description: "Join 5000+ alumni who help each other with job referrals, project collaborations, and career advice. Your peers today become your network for life. Alumni still get jobs through our community years later.",
                highlight: "5000+ Strong Network",
                color: "255,140,66",
              },
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md hover:border-[#FF6B35]/50 hover:scale-[1.02] transition-all duration-300 group"
                  style={{
                    boxShadow: `0 2px 8px rgba(${feature.color}, 0.15)`,
                  }}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between mb-3">
                      <div
                        className="inline-flex p-3 rounded-lg group-hover:scale-110 transition-transform"
                        style={{
                          backgroundColor: `rgba(${feature.color}, 0.1)`,
                          border: `1px solid rgba(${feature.color}, 0.3)`,
                        }}
                      >
                        <Icon
                          className="w-6 h-6"
                          style={{
                            color: `rgb(${feature.color})`,
                          }}
                        />
                      </div>
                      <Badge 
                        variant="outline" 
                        className="text-xs border-[#FF6B35]/40 bg-[#FF6B35]/10 text-[#FF6B35]"
                      >
                        {feature.highlight}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg font-bold text-white leading-tight">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-white/70 text-sm leading-relaxed">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="mt-10 text-center">
            <p className="text-white/60 mb-4">Still not convinced? Come see for yourself.</p>
            <Button
              size="lg"
              asChild
              className="bg-[#FF6B35] text-white hover:bg-[#FF8C42] font-semibold shadow-[0_0_30px_rgba(255,107,53,0.4)]"
            >
              <a href="https://forms.gle/NWNM93SsxUFJspq5A" target="_blank" rel="noopener noreferrer">
                Book a Free Demo →
              </a>
            </Button>
          </div>
        </div>

        {/* Our Team Section */}
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 text-center">
            Meet the Experts Who'll Get You Hired
          </h2>
          <p className="text-center text-white/70 mb-8 max-w-2xl mx-auto">
            Learn from active AI engineers building real systems right now. Not teachers who left the industry—actual professionals who ship production AI and know exactly what companies hire for.
          </p>
          <TeamCarousel />
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {[
            { value: "5000+", label: "Students Trained", color: "text-[#FF6B35]" },
            { value: "73%", label: "Placement Rate", color: "text-[#FF6B35]" },
            { value: "4.5 LPA", label: "Average Package", color: "text-[#FF6B35]" },
            { value: "100%", label: "Placement Guidance", color: "text-[#FF6B35]" },
          ].map((stat, index) => (
            <Card
              key={index}
              className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md text-center"
            >
              <CardContent className="p-4 sm:p-6">
                <div className={`text-2xl sm:text-3xl md:text-4xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
                <div className="text-xs sm:text-sm text-white/70 break-words">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent px-6 py-12 sm:px-10 md:px-16 md:py-16 lg:px-20 lg:py-20 backdrop-blur-md">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,107,53,0.15),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(255,107,53,0.12),_transparent_40%)]" />
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Ready to Start Your AI Journey?
            </h2>
            <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto">
              Join 5000+ students who are building real AI solutions for real industries. Experience the neominds
              difference—where learning meets reality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                asChild
                className="bg-[#FF6B35] text-black hover:bg-[#FF8C42] font-semibold shadow-[0_0_30px_rgba(255,107,53,0.5)] hover:shadow-[0_0_40px_rgba(255,107,53,0.7)] transition-all duration-300"
              >
                <Link to="/courses">Explore Courses</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-[#FF6B35] bg-[#FF6B35]/10 text-white hover:bg-[#FF6B35]/20 hover:border-[#FF6B35] backdrop-blur"
              >
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default About;

