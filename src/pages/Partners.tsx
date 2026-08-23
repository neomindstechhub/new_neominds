import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building2, Code, Award, Handshake, CheckCircle2, ArrowRight, Users, Briefcase } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { getBreadcrumbSchema } from "@/lib/structuredData";
import { Breadcrumb } from "@/components/Breadcrumb";

const hiringPartners = [
  { name: "Google", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/google.svg", description: "Top tech company hiring AI engineers" },
  { name: "Microsoft", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoft.svg", description: "Leading cloud and AI solutions provider" },
  { name: "Amazon", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazon.svg", description: "E-commerce and cloud services leader" },
  { name: "Meta", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/meta.svg", description: "Social media and AI innovation" },
  { name: "IBM", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ibm.svg", description: "Enterprise AI and data solutions" },
  { name: "Accenture", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/accenture.svg", description: "Global consulting and technology services" },
  { name: "TCS", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/tcs.svg", description: "IT services and consulting" },
  { name: "Infosys", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/infosys.svg", description: "Digital services and consulting" },
  { name: "Wipro", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/wipro.svg", description: "IT consulting and business process services" },
  { name: "NVIDIA", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/nvidia.svg", description: "AI and graphics processing leader" },
];

const technologyPartners = [
  { name: "AWS", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonaws.svg", description: "Cloud infrastructure and AI services" },
  { name: "Microsoft Azure", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoftazure.svg", description: "Cloud platform and AI tools" },
  { name: "Google Cloud", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/googlecloud.svg", description: "Cloud computing and ML services" },
  { name: "IBM Cloud", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ibm.svg", description: "Enterprise cloud and AI platform" },
  { name: "TensorFlow", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/tensorflow.svg", description: "Open-source ML framework" },
  { name: "PyTorch", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/pytorch.svg", description: "Deep learning framework" },
];

const certificationPartners = [
  { name: "AWS", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/amazonaws.svg", description: "AWS Certified Machine Learning, AI Engineer" },
  { name: "Microsoft", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/microsoft.svg", description: "Azure AI Engineer, Data Scientist Associate" },
  { name: "Google", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/google.svg", description: "Google Cloud ML Engineer, Analytics" },
  { name: "IBM", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/ibm.svg", description: "IBM AI Engineering, Data Science Professional" },
  { name: "NVIDIA", logo: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/nvidia.svg", description: "NVIDIA DLI Certifications, AI & Deep Learning Specialization" },
];

const partnershipBenefits = [
  {
    icon: Users,
    title: "Hiring Partners",
    description: "Connect with top companies actively hiring AI professionals",
    benefits: [
      "Direct access to job opportunities",
      "Priority placement for students",
      "Industry networking events",
      "Recruitment drives on campus",
    ],
    color: "255,107,53",
  },
  {
    icon: Code,
    title: "Technology Partners",
    description: "Access to cutting-edge tools and platforms for learning and development",
    benefits: [
      "Latest technology access",
      "Platform credits and resources",
      "Technical support and training",
      "Innovation collaboration",
    ],
    color: "255,107,53",
  },
  {
    icon: Award,
    title: "Certification Partners",
    description: "Industry-recognized certifications that validate skills",
    benefits: [
      "Official certification programs",
      "Exam preparation support",
      "Discounted exam fees",
      "Credential recognition",
    ],
    color: "255,140,66",
  },
];

const Partners = () => {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Partners", url: "/partners" }
  ]);

  return (
    <>
      <SEO
        title="Partners | Hiring & Tech Partners | NeoMinds TechHub"
        description="Our partner network: Google, Microsoft, Amazon, IBM hiring partners. Technology and certification partners."
        keywords="AI training partners, hiring partners, technology partners, certification partners, Google hiring partner, Microsoft partner, hands-on training partners"
        url="/partners"
        structuredData={breadcrumbSchema}
      />
      <div className="min-h-screen bg-transparent pt-24 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16">
        <Breadcrumb items={[{ label: "Partners", href: "/partners" }]} />
        {/* Header Section */}
        <div className="text-center space-y-4 mb-10 sm:mb-14 md:mb-16">
          <ScrollReveal
            size="xl"
            containerClassName="my-0"
            textClassName="font-bold leading-tight text-white"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35]">
              Our Partners & Tie-ups
            </h1>
          </ScrollReveal>
          <p className="text-base sm:text-lg md:text-xl text-white/50 max-w-2xl mx-auto px-4">
            Building strong partnerships with industry leaders to provide the best opportunities for our students and
            deliver exceptional AI solutions.
          </p>
        </div>

        {/* Partnership Types */}
        <div className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">Partnership Types</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {partnershipBenefits.map((partnership, index) => {
              const Icon = partnership.icon;
              return (
                <Card
                  key={index}
                  className="border border-white/[0.08] bg-[#08080d] hover:border-[#FF6B35]/40 transition-all duration-300"
                  style={{
                    boxShadow: `0 16px 48px rgba(0,0,0,0.55), 0 0 20px rgba(${partnership.color},0.06)`,
                  }}
                >
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className="inline-flex p-3 rounded-lg flex-shrink-0"
                        style={{
                          backgroundColor: `rgba(${partnership.color}, 0.1)`,
                          border: `1px solid rgba(${partnership.color}, 0.3)`,
                        }}
                      >
                        <Icon
                          className="w-6 h-6"
                          style={{
                            color: `rgb(${partnership.color})`,
                          }}
                        />
                      </div>
                      <CardTitle className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">{partnership.title}</CardTitle>
                    </div>
                    <CardDescription className="text-white/80">{partnership.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {partnership.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-start gap-2 text-white/80">
                          <CheckCircle2
                            className="w-4 h-4 flex-shrink-0 mt-0.5"
                            style={{
                              color: `rgb(${partnership.color})`,
                            }}
                          />
                          <span className="text-sm">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Hiring Partners */}
        <div className="mb-16 sm:mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-[#FF6B35]/10 border border-[#FF6B35]/30">
              <Briefcase className="w-5 h-5 text-[#FF6B35]" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">Hiring Partners</h2>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent p-8 sm:p-12 backdrop-blur-md">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,107,53,0.15),_transparent_45%)]" />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
              {hiringPartners.map((partner, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center p-6 rounded-lg border border-white/10 bg-black/30 hover:border-[#FF6B35]/50 hover:bg-[#FF6B35]/5 transition-all duration-300 group"
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 mb-2 group-hover:scale-110 transition-transform duration-300 flex items-center justify-center">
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
                  <div className="text-sm sm:text-base text-white/80 font-medium text-center">{partner.name}</div>
                  <div className="text-xs text-white/60 text-center mt-1">{partner.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Technology Partners */}
        <div className="mb-16 sm:mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-[#FF6B35]/10 border border-[#FF6B35]/30">
              <Code className="w-5 h-5 text-[#FF6B35]" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">Technology Partners</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {technologyPartners.map((partner, index) => (
              <Card
                key={index}
                className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md hover:border-[#FF6B35]/50 transition-all duration-300 text-center"
              >
                <CardContent className="p-6">
                  <div className="w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                    <img 
                      src={partner.logo} 
                      alt={`${partner.name} logo`}
                      className="max-w-full max-h-full object-contain filter brightness-0 invert opacity-80 hover:opacity-100 transition-opacity"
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
                  <div className="text-sm font-semibold text-white mb-1">{partner.name}</div>
                  <div className="text-xs text-white/60">{partner.description}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Certification Partners */}
        <div className="mb-16 sm:mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-[#FF6B35]/10 border border-[#FF6B35]/30">
              <Award className="w-5 h-5 text-[#FF6B35]" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">Certification Partners</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {certificationPartners.map((partner, index) => (
              <Card
                key={index}
                className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md hover:border-[#FF6B35]/50 transition-all duration-300"
              >
                <CardHeader>
                  <div className="w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                    <img 
                      src={partner.logo} 
                      alt={`${partner.name} logo`}
                      className="max-w-full max-h-full object-contain filter brightness-0 invert opacity-80 hover:opacity-100 transition-opacity"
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
                  <CardTitle className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">{partner.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-white/70 text-sm">{partner.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Become a Partner Section */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent px-6 py-10 sm:px-10 sm:py-12 md:px-16 md:py-16 lg:px-20 lg:py-20 backdrop-blur-md">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,107,53,0.15),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(255,140,66,0.12),_transparent_40%)]" />
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex p-4 rounded-full bg-[#FF6B35]/10 border border-[#FF6B35]/30 mb-4">
              <Handshake className="w-8 h-8 text-[#FF6B35]" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">Become a Partner</h2>
            <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto">
              Join our network of partners and help shape the future of AI education. Whether you're a hiring company,
              technology provider, or certification body, we'd love to collaborate with you.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
              {[
                { title: "Hiring Partner", description: "Recruit top AI talent" },
                { title: "Technology Partner", description: "Provide tools and platforms" },
                { title: "Certification Partner", description: "Offer recognized credentials" },
              ].map((option, index) => (
                <Card
                  key={index}
                  className="border border-white/10 bg-black/30 backdrop-blur-md text-center"
                >
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-white mb-2">{option.title}</h3>
                    <p className="text-sm text-white/70">{option.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                asChild
                className="bg-[#FF6B35] text-white hover:bg-[#FF8C42] font-semibold shadow-[0_0_30px_rgba(255,107,53,0.5)] hover:shadow-[0_0_40px_rgba(255,107,53,0.7)] transition-all duration-300"
              >
                <Link to="/contact">
                  Partner With Us <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-[#FF6B35] bg-[#FF6B35]/10 text-white hover:bg-[#FF6B35]/20 hover:border-[#FF6B35] backdrop-blur"
              >
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default Partners;

