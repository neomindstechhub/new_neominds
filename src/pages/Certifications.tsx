import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Award, CheckCircle2, BookOpen, Clock, Users, ArrowRight, Star } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { getBreadcrumbSchema, getItemListSchema } from "@/lib/structuredData";
import { Breadcrumb } from "@/components/Breadcrumb";

const certificationPartners = [
  {
    name: "AWS",
    fullName: "Amazon Web Services",
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonaws.svg",
    certifications: ["AWS Certified Machine Learning", "AWS Certified AI Engineer"],
    description: "Industry-leading cloud and AI certifications",
    color: "255,153,0",
  },
  {
    name: "Microsoft",
    fullName: "Microsoft Azure",
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoft.svg",
    certifications: ["Microsoft Azure AI Engineer", "Azure Data Scientist Associate"],
    description: "Comprehensive Azure AI and data science certifications",
    color: "0,120,212",
  },
  {
    name: "Google",
    fullName: "Google Cloud",
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/google.svg",
    certifications: ["Google Cloud ML Engineer", "Google Analytics Certification"],
    description: "Advanced machine learning and analytics certifications",
    color: "66,133,244",
  },
  {
    name: "IBM",
    fullName: "IBM",
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ibm.svg",
    certifications: ["IBM AI Engineering", "IBM Data Science Professional"],
    description: "Enterprise-grade AI and data science certifications",
    color: "0,112,187",
  },
  {
    name: "NVIDIA",
    fullName: "NVIDIA Corporation",
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/nvidia.svg",
    certifications: ["NVIDIA DLI Certifications", "AI & Deep Learning Specialization"],
    description: "Industry-leading AI and deep learning certifications from NVIDIA",
    color: "76,175,80",
  },
];

const whyCertifications = [
  {
    icon: Award,
    title: "Industry Recognition",
    description: "Certifications from leading tech companies are recognized globally and add credibility to your profile",
    color: "255,107,53",
  },
  {
    icon: BookOpen,
    title: "Skill Validation",
    description: "Prove your expertise with validated credentials that demonstrate your AI and ML capabilities",
    color: "255,107,53",
  },
  {
    icon: Users,
    title: "Career Advancement",
    description: "Certified professionals have better job prospects and higher earning potential",
    color: "255,140,66",
  },
  {
    icon: CheckCircle2,
    title: "Competitive Edge",
    description: "Stand out in the job market with industry-recognized certifications on your resume",
    color: "255,107,53",
  },
];

const howToEarn = [
  {
    step: "1",
    title: "Enroll in Our Programs",
    description: "Join any of our domain-specific AI programs that include certification preparation",
  },
  {
    step: "2",
    title: "Complete Coursework",
    description: "Finish all modules, projects, and assessments with required passing grades",
  },
  {
    step: "3",
    title: "Prepare for Exams",
    description: "Get dedicated exam preparation support, practice tests, and study materials",
  },
  {
    step: "4",
    title: "Take Certification Exams",
    description: "Schedule and take official certification exams with our guidance",
  },
  {
    step: "5",
    title: "Earn Your Certificate",
    description: "Receive your industry-recognized certification and add it to your professional profile",
  },
];

const Certifications = () => {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Certifications", url: "/certifications" }
  ]);

  const certificationsList = certificationPartners.flatMap(partner => 
    partner.certifications.map(cert => ({ name: cert }))
  );

  return (
    <>
      <SEO
        title="Certifications | AWS, Google, Microsoft | NeoMinds TechHub"
        description="Earn AWS, Google, Microsoft AI certifications with hands-on training. Industry credentials included."
        keywords="AI certifications, hands-on training certifications, AWS ML certification, Microsoft AI certification, Google Cloud certification, real project certifications"
        url="/certifications"
        structuredData={breadcrumbSchema}
      />
      <div className="min-h-screen bg-transparent pt-24 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16">
        <Breadcrumb items={[{ label: "Certifications", href: "/certifications" }]} />
        {/* Header Section */}
        <div className="text-center space-y-4 mb-10 sm:mb-14 md:mb-16">
          <ScrollReveal
            size="xl"
            containerClassName="my-0"
            textClassName="font-bold leading-tight text-white"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35]">
              Industry Certifications
            </h1>
          </ScrollReveal>
          <p className="text-base sm:text-lg md:text-xl text-white/50 max-w-2xl mx-auto px-4">
            Earn industry-recognized certifications from leading tech companies. Validate your AI skills and advance
            your career with credentials that matter.
          </p>
        </div>

        {/* Certification Partners */}
        <div className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">Our Certification Partners</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificationPartners.map((partner, index) => (
              <Card
                key={index}
                className="border border-white/[0.08] bg-[#08080d] hover:border-[#FF6B35]/40 transition-all duration-300 group"
                style={{
                  boxShadow: `0 16px 48px rgba(0,0,0,0.55), 0 0 20px rgba(${partner.color},0.06)`,
                }}
              >
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 flex items-center justify-center flex-shrink-0">
                      <img 
                        src={partner.logo} 
                        alt={`${partner.name} logo`}
                        className="max-w-full max-h-full object-contain filter brightness-0 invert opacity-80 group-hover:opacity-100 transition-opacity"
                        loading="lazy"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          const parent = target.parentElement;
                          if (parent && !parent.querySelector('.fallback-text')) {
                            const fallback = document.createElement('div');
                            fallback.className = 'fallback-text text-2xl font-bold text-white/60';
                            fallback.textContent = partner.name.charAt(0);
                            parent.appendChild(fallback);
                          }
                        }}
                      />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">{partner.name}</CardTitle>
                      <CardDescription className="text-white/60 text-xs">{partner.fullName}</CardDescription>
                    </div>
                  </div>
                  <CardDescription className="text-white/80">{partner.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-white/90 mb-2">Available Certifications:</p>
                    {partner.certifications.map((cert, certIndex) => (
                      <div key={certIndex} className="flex items-center gap-2 p-2 rounded bg-black/30">
                        <Star
                          className="w-4 h-4 flex-shrink-0"
                          style={{
                            color: `rgb(${partner.color})`,
                          }}
                        />
                        <span className="text-sm text-white/80">{cert}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Why Certifications Matter */}
        <div className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">Why Certifications Matter</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyCertifications.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <Card
                  key={index}
                  className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md hover:border-[#FF6B35]/50 transition-all duration-300"
                  style={{
                    boxShadow: `0 2px 8px rgba(${reason.color}, 0.2)`,
                  }}
                >
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-3">
                      <div
                        className="inline-flex p-3 rounded-lg flex-shrink-0"
                        style={{
                          backgroundColor: `rgba(${reason.color}, 0.1)`,
                          border: `1px solid rgba(${reason.color}, 0.3)`,
                        }}
                      >
                        <Icon
                          className="w-5 h-5"
                          style={{
                            color: `rgb(${reason.color})`,
                          }}
                        />
                      </div>
                      <CardTitle className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">{reason.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-white/70 text-sm">{reason.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* How to Earn Certifications */}
        <div className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">How to Earn Certifications</h2>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent px-6 py-12 sm:px-10 md:px-16 backdrop-blur-md">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,107,53,0.15),_transparent_45%)]" />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {howToEarn.map((step, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#FF6B35] flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">{step.title}</h3>
                  <p className="text-white/70 text-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certification Support */}
        <div className="mb-16 sm:mb-20">
          <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">
                Certification Support & Preparation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-white mb-3">What We Provide:</h4>
                  <ul className="space-y-2">
                    {[
                      "Dedicated exam preparation sessions",
                      "Practice tests and mock exams",
                      "Study materials and resources",
                      "Exam scheduling assistance",
                      "Post-certification support",
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2 text-white/80">
                        <CheckCircle2 className="w-4 h-4 text-[#FF6B35] flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="text-lg font-semibold text-white mb-3">Certification Benefits:</h4>
                  <ul className="space-y-2">
                    {[
                      "Enhanced job prospects",
                      "Higher salary potential",
                      "Industry recognition",
                      "Professional credibility",
                      "Career advancement opportunities",
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2 text-white/80">
                        <CheckCircle2 className="w-4 h-4 text-[#FF6B35] flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent px-6 py-10 sm:px-10 sm:py-12 md:px-16 md:py-16 lg:px-20 lg:py-20 backdrop-blur-md">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,107,53,0.15),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(255,107,53,0.12),_transparent_40%)]" />
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">
              Start Your Certification Journey Today
            </h2>
            <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto">
              Join our programs and earn industry-recognized certifications that will boost your career. Get expert
              guidance and support throughout your certification journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                asChild
                className="bg-[#FF6B35] text-black hover:bg-[#FF8C42] font-semibold shadow-[0_0_30px_rgba(255,107,53,0.5)] hover:shadow-[0_0_40px_rgba(255,107,53,0.7)] transition-all duration-300"
              >
                <Link to="/courses">
                  Explore Courses <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-[#FF6B35] bg-[#FF6B35]/10 text-white hover:bg-[#FF6B35]/20 hover:border-[#FF6B35] backdrop-blur"
              >
                <Link to="/courses">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default Certifications;

