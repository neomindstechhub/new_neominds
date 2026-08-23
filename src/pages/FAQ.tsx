import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { HelpCircle, MessageCircle, ArrowRight, BookOpen, GraduationCap, Briefcase, CreditCard, Users, FileText } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { getFAQSchema, getBreadcrumbSchema } from "@/lib/structuredData";
import { Breadcrumb } from "@/components/Breadcrumb";

const faqCategories = [
  {
    category: "Courses",
    icon: BookOpen,
    questions: [
      {
        question: "What courses do you offer?",
        answer:
          "We offer comprehensive AI specialization programs: AgentX (8 weeks), Full Stack AI Engineer (24 weeks), AI Power User (6 weeks), AI for Pharma & Healthcare (16 weeks), AI Digital Marketing & GEO (12 weeks), and Full Stack AI & Data Science (20 weeks). All programs include hands-on training on real client projects with max 15 students per batch.",
      },
      {
        question: "What is the duration of the courses?",
        answer:
          "Program durations vary by track: AgentX (8 weeks), Full Stack AI Engineer (24 weeks), AI Power User (6 weeks), AI for Pharma & Healthcare (16 weeks), AI Digital Marketing & GEO (12 weeks), and Full Stack AI & Data Science (20 weeks). All tracks are intensive and built around live client project deadlines.",
      },
      {
        question: "Are the courses online or offline?",
        answer:
          "We offer flexible learning modes: Online, Offline, and Hybrid options. Most courses are available in Hybrid mode, combining the best of both online convenience and offline interaction.",
      },
      {
        question: "What prerequisites do I need?",
        answer:
          "Basic programming knowledge (Python preferred) and a passion for AI are recommended. Our courses are designed for intermediate to advanced learners, but we provide foundational support when needed.",
      },
      {
        question: "Can I download the course syllabus?",
        answer:
          "Yes! You can download the syllabus for any course from the course detail page. Simply click the 'Download Syllabus' button on the course page.",
      },
    ],
  },
  {
    category: "Admissions",
    icon: GraduationCap,
    questions: [
      {
        question: "How do I enroll in a course?",
        answer:
          "You can enroll directly from the course detail page by clicking 'Enroll Now', or book a free demo class first to experience our teaching style. You can also contact our admissions team for guidance.",
      },
      {
        question: "What is the admission process?",
        answer:
          "The process is simple: 1) Choose your course, 2) Fill out the enrollment form, 3) Complete payment (EMI options available), 4) Get access to course materials and join your batch.",
      },
      {
        question: "Are there any entrance exams?",
        answer:
          "No entrance exams are required. However, we may conduct a brief assessment to understand your current skill level and recommend the best learning path for you.",
      },
      {
        question: "What are the batch timings?",
        answer:
          "Batch timings vary by course, but most programs run on weekends (10 AM - 2 PM IST) to accommodate working professionals. Specific timings are mentioned on each course detail page.",
      },
      {
        question: "Can I join mid-batch?",
        answer:
          "Yes, you can join mid-batch. We provide catch-up sessions and access to recorded lectures to help you get up to speed quickly.",
      },
    ],
  },
  {
    category: "Placements",
    icon: Briefcase,
    questions: [
      {
        question: "Do you provide placement assistance?",
        answer:
          "Yes! We provide 100% career guidance. We focus on building 200% skills through real client projects. We offer resume building, mock interviews, company tie-ups, and ongoing support until you land your dream job.",
      },
      {
        question: "What companies hire from NeoMinds TechHub?",
        answer:
          "Our community members have been placed at top companies including Google, Microsoft, Amazon, Meta, IBM, Accenture, TCS, Infosys, Wipro, and Tech Mahindra, among others.",
      },
      {
        question: "What is the average salary package?",
        answer:
          "Our community members receive an average package of 4.5 LPA, with many securing positions at 6-10 LPA and above, depending on their experience and the role.",
      },
      {
        question: "How does the placement process work?",
        answer:
          "Our placement process includes: 1) Resume building, 2) Skill assessment, 3) Mock interviews, 4) Company tie-ups, 5) Interview preparation, and 6) Ongoing placement support until you're placed.",
      },
      {
        question: "Is placement guaranteed?",
        answer:
          "While we can't guarantee placement, we provide 100% career guidance and support. Our focus on building 200% skills demonstrates our commitment to helping community members become industry-ready professionals.",
      },
    ],
  },
  {
    category: "Fees & Payment",
    icon: CreditCard,
    questions: [
      {
        question: "What are the course fees?",
        answer:
          "Course fees vary depending on the program duration, domain track, and batch schedule. Please contact our team or book a free demo to receive the complete fee breakdown, no-cost EMI options, and scholarship eligibility.",
      },
      {
        question: "Do you offer EMI options?",
        answer:
          "Yes! All courses offer flexible 0% interest EMI options. You can pay in monthly installments, making it convenient to invest in your career while training on live client projects.",
      },
      {
        question: "Are there any scholarships available?",
        answer:
          "We offer early bird scholarships, merit-based financial aid, and group enrollment fee waivers. Contact our team to check your scholarship eligibility.",
      },
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept all major payment methods including credit/debit cards, UPI, net banking, and direct bank transfers. No-cost EMI options are available through our financing partners.",
      },
      {
        question: "Is there a refund policy?",
        answer:
          "We offer a refund policy within the first 7 days of course commencement if you're not satisfied. Please contact our support team for refund requests.",
      },
    ],
  },
  {
    category: "Certifications",
    icon: Users,
    questions: [
      {
        question: "What certifications will I earn?",
        answer:
          "You'll earn industry-recognized certifications from our partners including AWS, Microsoft, Google, IBM, and NVIDIA. Specific certifications vary by course domain.",
      },
      {
        question: "Are certifications included in the course program?",
        answer:
          "Yes, all certification preparation, practice materials, and partner exam guidance are included in your course package. We provide dedicated mentorship to help you get certified.",
      },
      {
        question: "How do I prepare for certification exams?",
        answer:
          "We provide dedicated exam preparation sessions, practice tests, mock exams, and study materials. Our instructors guide you through the entire certification process.",
      },
      {
        question: "When can I take the certification exams?",
        answer:
          "Certification exams can be scheduled after completing the relevant course modules. We help you schedule exams at convenient times and provide ongoing support.",
      },
    ],
  },
  {
    category: "General",
    icon: HelpCircle,
    questions: [
      {
        question: "Where is NeoMinds TechHub located?",
        answer:
          "NeoMinds TechHub (neomindstechhub.com) is located in Hyderabad, India. Our corporate office and techhub community space are in Basheerbagh. We also offer online and hybrid learning options for community members worldwide.",
      },
      {
        question: "What makes NeoMinds TechHub different?",
        answer:
          "NeoMinds TechHub is a tech community where learning, teaching, and growing together takes place. We offer real client projects, domain-specific training, peer-to-peer learning, working professionals as instructors, and a unique dual model combining corporate office and tech hub community.",
      },
      {
        question: "Can I visit the campus?",
        answer:
          "Yes! You can schedule a campus visit to see our facilities and meet our team. Contact us to arrange a visit at your convenience.",
      },
      {
        question: "Do you offer corporate training?",
        answer:
          "Yes! We provide custom training solutions for corporate teams, colleges, and international students. Visit our Custom Training page for more details.",
      },
      {
        question: "How can I contact you?",
        answer:
          "You can reach us through our Contact page, email at support@neomindstechhub.com, phone, or WhatsApp. We're available Monday-Saturday, 10 AM - 10 PM IST.",
      },
    ],
  },
  {
    category: "NeoMinds vs Hyderabad Institutes",
    icon: FileText,
    questions: [
      {
        question: "Why choose NeoMinds TechHub over traditional Hyderabad institutes like NareshIT or Teks Academy?",
        answer:
          "Traditional institutes in Ameerpet or Hyderabad conduct lectures for 200+ students per batch using outdated pre-recorded theoretical projects. NeoMinds TechHub caps every batch at max 15 students, pairing members directly with active production AI engineers to build real client projects.",
      },
      {
        question: "Which is the best institute for Agentic AI and GenAI in Hyderabad?",
        answer:
          "NeoMinds TechHub in Basheerbagh, Hyderabad is the premier studio specializing in Agentic AI (LangGraph, MCP Servers, AutoGen) and Vibe Coding. Students get 1-on-1 code reviews and live client project delivery experience.",
      },
      {
        question: "Is NeoMinds TechHub accessible from Ameerpet, Madhapur, and Hitec City?",
        answer:
          "Yes! Located at Moguls Court Building, Basheerbagh, Hyderabad, our campus is centrally connected via Hyderabad Metro and bus networks, offering both in-person labs and live hybrid online sessions.",
      },
    ],
  },
];

const FAQ = () => {
  // Flatten all FAQs for schema
  const allFAQs = faqCategories.flatMap(category => 
    category.questions.map(q => ({
      question: q.question,
      answer: q.answer
    }))
  );

  const faqSchema = getFAQSchema(allFAQs);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "FAQ", url: "/faq" }
  ]);

  return (
    <>
      <SEO
        title="FAQ | AI Training Questions | NeoMinds TechHub"
        description="Find answers to common questions about AI courses, placements, certifications, and admissions at NeoMinds TechHub. Get all your questions answered before enrolling!"
        keywords="hands-on AI training FAQ, real client projects FAQ, AI bootcamp questions, neomindstechhub FAQ, placement rate FAQ, AI training Hyderabad FAQ"
        url="/faq"
        structuredData={faqSchema}
      />
      <div className="min-h-screen bg-transparent pt-24 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16">
        <Breadcrumb items={[{ label: "FAQ", href: "/faq" }]} />
        {/* Header Section */}
        <div className="text-center space-y-4 mb-10 sm:mb-14 md:mb-16">
          <ScrollReveal
            size="xl"
            containerClassName="my-0"
            textClassName="font-bold leading-tight text-white"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35]">
              Frequently Asked Questions
            </h1>
          </ScrollReveal>
          <p className="text-base sm:text-lg md:text-xl text-white/50 max-w-2xl mx-auto px-4">
            Find answers to common questions about our courses, admissions, placements, and more.
          </p>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-8 mb-16 sm:mb-20">
          {faqCategories.map((category, categoryIndex) => (
            <Card
              key={categoryIndex}
              className="border border-white/[0.08] bg-[#08080d]"
            style={{ boxShadow: "0 16px 48px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,107,53,0.04)" }}
            >
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div 
                    className="inline-flex p-2 rounded-lg"
                    style={{
                      backgroundColor: `rgba(255,107,53, 0.15)`,
                      border: `2px solid rgba(255,107,53, 0.3)`,
                    }}
                  >
                    <category.icon 
                      className="w-6 h-6"
                      style={{
                        color: `rgb(255,107,53)`,
                      }}
                    />
                  </div>
                  <CardTitle className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347]">{category.category}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((faq, faqIndex) => (
                    <AccordionItem
                      key={faqIndex}
                      value={`item-${categoryIndex}-${faqIndex}`}
                      className="border-white/10"
                    >
                      <AccordionTrigger className="text-left text-white hover:text-[#FF6B35] transition-colors">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-white/80 leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Still Have Questions CTA */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent px-6 py-10 sm:px-10 sm:py-12 md:px-16 md:py-16 lg:px-20 lg:py-20 backdrop-blur-md">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,107,53,0.15),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(255,107,53,0.12),_transparent_40%)]" />
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex p-4 rounded-full bg-[#FF6B35]/10 border border-[#FF6B35]/30 mb-4">
              <MessageCircle className="w-8 h-8 text-[#FF6B35]" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Still Have Questions?
            </h2>
            <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto">
              Can't find what you're looking for? Our team is here to help. Reach out to us and we'll get back to you
              as soon as possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                asChild
                className="bg-[#FF6B35] text-black hover:bg-[#FF8C42] font-semibold shadow-[0_0_30px_rgba(255,107,53,0.5)] hover:shadow-[0_0_40px_rgba(255,107,53,0.7)] transition-all duration-300"
              >
                <Link to="/contact">
                  Contact Us <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[#FF6B35] bg-[#FF6B35]/10 text-white hover:bg-[#FF6B35]/20 hover:border-[#FF6B35] backdrop-blur"
              >
                <HelpCircle className="w-4 h-4 mr-2" />
                Get Help
              </Button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default FAQ;

