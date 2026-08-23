import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Globe,
  ShoppingCart,
  Building2,
  GraduationCap,
  Smartphone,
  Settings,
  Code,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  Users,
  Target,
  TrendingUp,
  Shield,
  Award,
  Clock,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { getBreadcrumbSchema, getItemListSchema } from "@/lib/structuredData";

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Custom web applications and platforms built with modern technologies for enhanced user experiences, scalability, and performance.",
    features: ["Modern frameworks & libraries", "Responsive design", "Performance optimization", "SEO integration", "Cloud deployment"],
    color: "255,107,53",
  },
  {
    icon: Briefcase,
    title: "Product Development",
    description: "End-to-end product development across multiple industries with domain-specific expertise and scalable architecture.",
    industries: ["Healthcare", "E-commerce", "Banking", "Education", "Social Media"],
    color: "255,107,53",
  },
  {
    icon: Settings,
    title: "Automation Solutions",
    description: "Intelligent automation systems that streamline operations, reduce manual work, and improve efficiency across your organization.",
    features: ["Process automation", "Workflow optimization", "System integration", "API development", "Custom solutions"],
    color: "255,140,66",
  },
  {
    icon: Target,
    title: "Custom AI Projects",
    description: "Tailored AI solutions designed to meet your specific business needs, challenges, and strategic objectives.",
    features: ["Custom ML models", "Data analytics", "Predictive systems", "Technical consultation", "Solution architecture"],
    color: "255,107,53",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Native and cross-platform mobile applications with modern features, seamless user experience, and robust performance.",
    features: ["iOS & Android development", "Cross-platform solutions", "Push notifications", "App store optimization", "Performance tuning"],
    color: "255,140,66",
  },
  {
    icon: GraduationCap,
    title: "Custom Training Programs",
    description: "Bespoke training and upskilling programs designed for teams, colleges, and partner organizations.",
    features: ["Custom curriculum design", "Hands-on workshops", "Capstone projects", "Certification preparation", "Industry mentorship"],
    color: "255,107,53",
  },
];

const industries = [
  { 
    name: "Healthcare", 
    icon: Shield, 
    description: "Healthcare management systems, patient data analytics, hospital automation, and medical diagnostic solutions" 
  },
  { 
    name: "E-commerce", 
    icon: ShoppingCart, 
    description: "E-commerce platforms, recommendation systems, inventory management, and customer analytics" 
  },
  { 
    name: "Banking & FinTech", 
    icon: Building2, 
    description: "Financial systems, fraud detection, credit analysis, regulatory compliance, and payment solutions" 
  },
  { 
    name: "Education & EdTech", 
    icon: GraduationCap, 
    description: "Learning management systems, student analytics, assessment platforms, and educational tools" 
  },
  { 
    name: "Social Media & Marketing", 
    icon: TrendingUp, 
    description: "Social media platforms, content management, campaign analytics, and marketing automation tools" 
  },
];

const caseStudies = [
  {
    title: "Hospital Diagnostic System",
    industry: "Healthcare",
    description: "AI-powered diagnostic assistance system for a major hospital network, reducing diagnosis time by 40%.",
    technologies: ["Machine Learning", "Image Processing", "NLP"],
    results: ["40% faster diagnosis", "95% accuracy rate", "500+ daily consultations"],
  },
  {
    title: "E-commerce Recommendation Engine",
    industry: "E-commerce",
    description: "Personalized product recommendation system that increased conversion rates by 35% for a retail platform.",
    technologies: ["Collaborative Filtering", "Deep Learning", "Real-time Processing"],
    results: ["35% conversion increase", "2M+ products catalog", "Real-time personalization"],
  },
  {
    title: "Fraud Detection Pipeline",
    industry: "Banking",
    description: "Real-time fraud detection system processing millions of transactions daily with 99.8% accuracy.",
    technologies: ["Anomaly Detection", "Stream Processing", "ML Models"],
    results: ["99.8% accuracy", "Real-time processing", "Millions of transactions"],
  },
];

const Services = () => {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" }
  ]);

  const servicesList = services.map(s => ({ name: s.title, description: s.description }));

  return (
    <>
      <SEO
        title="AI Services | Web Dev & Automation | neominds TechHub"
        description="AI solutions, web development, automation services. Custom AI projects by trained professionals."
        keywords="AI services Hyderabad, real client projects, hands-on technology services, web development services, automation solutions, custom AI projects, neomindstechhub services"
        url="/services"
        structuredData={breadcrumbSchema}
      />
      <div className="min-h-screen bg-transparent pt-24 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16">
        {/* Header Section */}
        <div className="text-center space-y-6 mb-12 sm:mb-16 md:mb-20">
          <ScrollReveal
            size="xl"
            containerClassName="my-0"
            textClassName="font-bold leading-tight text-white"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35] mb-4">
              Professional Technology Solutions
            </h1>
          </ScrollReveal>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4 leading-relaxed">
            Transform your business with cutting-edge technology solutions. From web development to custom projects, we deliver enterprise-grade results that drive growth and innovation.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
          <div className="text-center p-4 sm:p-6 rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#FF6B35] mb-2">100+</div>
            <div className="text-xs sm:text-sm text-white/70">Projects Delivered</div>
          </div>
          <div className="text-center p-4 sm:p-6 rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#FF6B35] mb-2">50+</div>
            <div className="text-xs sm:text-sm text-white/70">Happy Clients</div>
          </div>
          <div className="text-center p-4 sm:p-6 rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#FF6B35] mb-2">5+</div>
            <div className="text-xs sm:text-sm text-white/70">Years Experience</div>
          </div>
          <div className="text-center p-4 sm:p-6 rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#FF6B35] mb-2">24/7</div>
            <div className="text-xs sm:text-sm text-white/70">Support Available</div>
          </div>
        </div>

        {/* Services We Offer */}
        <div className="mb-12 sm:mb-16">
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">Services We Offer</h2>
            <p className="text-white/70 max-w-2xl mx-auto">Comprehensive technology solutions tailored to your business needs</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              const cardId = service.title.toLowerCase().replace(/\s+/g, '-');
              return (
                <Card
                  key={index}
                  id={cardId}
                  className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md hover:border-[#FF6B35]/50 transition-all duration-300 group"
                  style={{
                    boxShadow: `0 2px 8px rgba(${service.color}, 0.2)`,
                  }}
                >
                  <CardHeader>
                    <div className="flex items-start gap-4 mb-4">
                      <div
                        className="inline-flex p-3 sm:p-4 rounded-xl group-hover:scale-110 transition-all duration-300 flex-shrink-0 shadow-lg"
                        style={{
                          backgroundColor: `rgba(${service.color}, 0.15)`,
                          border: `2px solid rgba(${service.color}, 0.3)`,
                        }}
                      >
                        <Icon
                          className="w-6 h-6 sm:w-7 sm:h-7"
                          style={{
                            color: `rgb(${service.color})`,
                          }}
                        />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl sm:text-2xl font-bold text-white break-words mb-2">{service.title}</CardTitle>
                        <CardDescription className="text-white/80 text-sm sm:text-base break-words leading-relaxed">{service.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {service.features && (
                      <ul className="space-y-2 mb-4">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center gap-2 text-white/80">
                            <CheckCircle2
                              className="w-4 h-4 flex-shrink-0"
                              style={{
                                color: `rgb(${service.color})`,
                              }}
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {service.industries && (
                      <div className="space-y-2">
                        <p className="text-sm font-semibold text-white/90 mb-2">Industries:</p>
                        <div className="flex flex-wrap gap-2">
                          {service.industries.map((industry, industryIndex) => (
                            <Badge
                              key={industryIndex}
                              variant="outline"
                              className="border-white/20 bg-white/5 text-white/90"
                            >
                              {industry}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Industries We Serve */}
        <div className="mb-12 sm:mb-16">
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">Industries We Serve</h2>
            <p className="text-white/70 max-w-2xl mx-auto">Expert solutions across diverse industry verticals</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {industries.map((industry, index) => {
              const IndustryIcon = industry.icon;
              return (
                <Card
                  key={index}
                  className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md hover:border-[#FF6B35]/50 transition-all duration-300 group"
                >
                  <CardHeader>
                    <div className="inline-flex p-3 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300"
                      style={{
                        backgroundColor: `rgba(255,107,53, 0.15)`,
                        border: `2px solid rgba(255,107,53, 0.3)`,
                      }}
                    >
                      <IndustryIcon className="w-6 h-6 text-[#FF6B35]" />
                    </div>
                    <CardTitle className="text-xl font-bold text-white mb-2">{industry.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-white/70 leading-relaxed">{industry.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Case Studies */}
        <div className="mb-12 sm:mb-16">
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">Success Stories</h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Real projects, real results. Here are some examples of solutions we've delivered for our clients.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudies.map((study, index) => (
              <Card
                key={index}
                className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md hover:border-[#FF6B35]/50 transition-all duration-300"
              >
                <CardHeader>
                  <Badge variant="outline" className="border-[#FF6B35]/40 bg-[#FF6B35]/10 text-[#FF6B35] w-fit mb-2">
                    {study.industry}
                  </Badge>
                  <CardTitle className="text-xl font-bold text-white">{study.title}</CardTitle>
                  <CardDescription className="text-white/70">{study.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-white/90 mb-2">Technologies:</p>
                    <div className="flex flex-wrap gap-2">
                      {study.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="outline" className="border-white/20 bg-white/5 text-white/90">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white/90 mb-2">Results:</p>
                    <ul className="space-y-1">
                      {study.results.map((result, resultIndex) => (
                        <li key={resultIndex} className="flex items-center gap-2 text-sm text-white/80">
                          <CheckCircle2 className="w-3 h-3 text-[#FF6B35] flex-shrink-0" />
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent px-6 py-12 sm:px-10 md:px-16 md:py-16 lg:px-20 lg:py-20 backdrop-blur-md">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,107,53,0.15),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(255,140,66,0.12),_transparent_40%)]" />
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
              Let's discuss how our technology solutions can help you achieve your business goals. From consultation to
              implementation, we're here to help you succeed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                asChild
                className="bg-[#FF6B35] text-white hover:bg-[#FF8C42] font-semibold shadow-[0_0_30px_rgba(255,107,53,0.5)] hover:shadow-[0_0_40px_rgba(255,107,53,0.7)] transition-all duration-300"
              >
                <Link to="/contact">
                  Discuss Your Project <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-[#FF6B35] bg-[#FF6B35]/10 text-white hover:bg-[#FF6B35]/20 hover:border-[#FF6B35] backdrop-blur"
              >
                <Link to="/#live-projects">View Our Work</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default Services;

