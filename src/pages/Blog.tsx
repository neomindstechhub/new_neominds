import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, ArrowRight, TrendingUp, BookOpen, FileText, Code, Clock } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import ScrollReveal from "@/components/ScrollReveal";
import SEO from "@/components/SEO";
import { getBreadcrumbSchema, getItemListSchema } from "@/lib/structuredData";
import { Breadcrumb } from "@/components/Breadcrumb";

const blogCategories = [
  { name: "Technology Trends", icon: TrendingUp, color: "255,107,53" },
  { name: "Career Guidance", icon: BookOpen, color: "255,107,53" },
  { name: "Industry Insights", icon: FileText, color: "255,140,66" },
  { name: "Student Projects", icon: Code, color: "255,107,53" },
];

export const blogPosts = [
  {
    id: 1,
    title: "OpenAI's Stargate Project: The $500 Billion AI Infrastructure Revolution",
    category: "Technology Trends",
    author: "Dr. Shaik Asgar",
    date: "Jan 25, 2025",
    readTime: "8 min read",
    description:
      "Breaking down OpenAI's massive Stargate Project partnership with Oracle, SoftBank, and MGX. How this $500 billion initiative will reshape AI infrastructure and what it means for developers.",
    image: "🚀",
    featured: true,
  },
  {
    id: 2,
    title: "How to Land Your First AI Job in 2025: Complete Career Guide",
    category: "Career Guidance",
    author: "Mohammed Abdul Khadar",
    date: "Jan 22, 2025",
    readTime: "10 min read",
    description:
      "The 2025 AI job market is booming. Learn the exact skills employers want, how to build a portfolio that stands out, and proven strategies to land your first AI role at top companies.",
    image: "💼",
    featured: true,
  },
  {
    id: 3,
    title: "Google DeepMind's Veo 3: AI Video Generation with Synchronized Audio",
    category: "Technology Trends",
    author: "Tanveer",
    date: "Jan 20, 2025",
    readTime: "6 min read",
    description:
      "DeepMind's latest breakthrough in AI video generation. Veo 3 can create videos with perfectly synchronized dialogue, sound effects, and ambient noise. What this means for content creators and the industry.",
    image: "🎬",
    featured: true,
  },
  {
    id: 4,
    title: "AI in Journalism: 9% of News Articles Are Now AI-Generated",
    category: "Industry Insights",
    author: "Dr. Shaik Asgar",
    date: "Jan 18, 2025",
    readTime: "7 min read",
    description:
      "A recent study reveals that nearly 1 in 10 news articles are AI-generated. Explore the implications for journalism, transparency, and how AI is reshaping media production.",
    image: "📰",
    featured: false,
  },
  {
    id: 5,
    title: "Top 15 AI Skills Employers Are Desperately Hiring For in 2025",
    category: "Career Guidance",
    author: "Mohammed Abdul Khadar",
    date: "Jan 15, 2025",
    readTime: "9 min read",
    description:
      "Based on real job postings from Google, Microsoft, and Amazon. Discover which AI and ML skills command the highest salaries and how to develop them through hands-on projects.",
    image: "📊",
    featured: false,
  },
  {
    id: 6,
    title: "Anthropic's Claude 4: How It Outperforms GPT-4 and What Developers Need to Know",
    category: "Technology Trends",
    author: "Tanveer",
    date: "Jan 12, 2025",
    readTime: "7 min read",
    description:
      "Claude 4's enhanced reasoning, tool use, and parallel processing capabilities are changing how developers build AI applications. Learn the practical differences and when to use Claude vs GPT-4.",
    image: "🤖",
    featured: false,
  },
  {
    id: 7,
    title: "Student Success: Building an AI-Powered Fraud Detection System for Banking",
    category: "Student Projects",
    author: "NeoMinds Team",
    date: "Jan 10, 2025",
    readTime: "5 min read",
    description:
      "How one of our students built a real-time fraud detection system deployed at a major bank. Learn about the challenges, solutions, and the real-world impact of hands-on AI training.",
    image: "🏦",
    featured: false,
  },
  {
    id: 8,
    title: "E-commerce AI Revolution: How Machine Learning Transforms Online Retail",
    category: "Industry Insights",
    author: "Dr. Shaik Asgar",
    date: "Jan 8, 2025",
    readTime: "6 min read",
    description:
      "From recommendation engines to demand forecasting and intelligent search. Discover how Amazon, Flipkart, and other e-commerce giants use AI to boost sales and customer satisfaction.",
    image: "🛒",
    featured: false,
  },
  {
    id: 9,
    title: "AI Safety Report 2025: What 30 Nations Say About AI Risks",
    category: "Technology Trends",
    author: "Mohammed Abdul Khadar",
    date: "Jan 5, 2025",
    readTime: "8 min read",
    description:
      "The first International AI Safety Report highlights misuse, technical failures, and systemic risks. Understand what this means for AI developers and how to build safer AI systems.",
    image: "🛡️",
    featured: false,
  },
  {
    id: 10,
    title: "From Zero to AI Engineer: A 6-Month Learning Path That Actually Works",
    category: "Career Guidance",
    author: "Tanveer",
    date: "Jan 3, 2025",
    readTime: "12 min read",
    description:
      "A proven roadmap based on successful student outcomes. Learn the exact sequence of skills, projects, and certifications that helped our students land jobs at top tech companies.",
    image: "🎯",
    featured: false,
  },
  {
    id: 11,
    title: "Healthcare AI: Real-World Applications Saving Lives in 2025",
    category: "Industry Insights",
    author: "Dr. Shaik Asgar",
    date: "Dec 30, 2024",
    readTime: "7 min read",
    description:
      "Explore how AI is transforming healthcare with diagnostic systems, personalized treatment recommendations, and drug discovery. Real case studies from hospitals using AI today.",
    image: "🏥",
    featured: false,
  },
  {
    id: 12,
    title: "Student Project: Building an AI Chatbot for Customer Support",
    category: "Student Projects",
    author: "NeoMinds Team",
    date: "Dec 28, 2024",
    readTime: "5 min read",
    description:
      "Follow our student's journey building an AI chatbot that reduced customer support costs by 60% for an e-commerce client. Learn the technical stack and deployment strategies.",
    image: "💬",
    featured: false,
  },
  {
    id: 13,
    title: "OpenAI Acquires io: What Jony Ive's $6.5B Deal Means for AI Hardware",
    category: "Technology Trends",
    author: "Mohammed Abdul Khadar",
    date: "Dec 25, 2024",
    readTime: "6 min read",
    description:
      "OpenAI's acquisition of Jony Ive's AI hardware startup signals a major shift. How Apple's former design chief will shape the future of AI devices and what developers should watch.",
    image: "💻",
    featured: false,
  },
  {
    id: 14,
    title: "AI Salary Guide 2025: What AI Engineers Really Earn in India",
    category: "Career Guidance",
    author: "Tanveer",
    date: "Dec 22, 2024",
    readTime: "8 min read",
    description:
      "Real salary data from AI engineers at TCS, Infosys, Wipro, and startups. Learn which skills command the highest pay and how experience level affects compensation.",
    image: "💰",
    featured: false,
  },
  {
    id: 15,
    title: "FinTech AI: How Banks Use Machine Learning for Risk Management",
    category: "Industry Insights",
    author: "Dr. Shaik Asgar",
    date: "Dec 20, 2024",
    readTime: "6 min read",
    description:
      "Deep dive into how leading banks use AI for credit scoring, fraud detection, and regulatory compliance. Real examples from HDFC, ICICI, and international banks.",
    image: "📈",
    featured: false,
  },
];

const Blog = () => {
  const navigate = useNavigate();
  const featuredPosts = blogPosts.filter((post) => post.featured);
  const regularPosts = blogPosts.filter((post) => !post.featured);

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blog" }
  ]);

  const blogListSchema = getItemListSchema(
    blogPosts.map(post => ({ name: post.title, description: post.description }))
  );

  return (
    <>
      <SEO
        title="AI Blog | Industry Insights | NeoMinds TechHub"
        description="AI trends, career tips, and success stories from NeoMinds TechHub. Learn from industry experts."
        keywords="AI blog, hands-on training blog, real client project stories, AI trends, career guidance, student project showcases, neomindstechhub blog"
        url="/blog"
        structuredData={breadcrumbSchema}
      />
      <div className="min-h-screen bg-transparent pt-24 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16">
        <Breadcrumb items={[{ label: "Blog", href: "/blog" }]} />
        {/* Header Section */}
        <div className="text-center space-y-4 mb-10 sm:mb-14 md:mb-16">
          <ScrollReveal
            size="xl"
            containerClassName="my-0"
            textClassName="font-bold leading-tight text-white"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FF6B35]">
              Blog & Resources
            </h1>
          </ScrollReveal>
          <p className="text-base sm:text-lg md:text-xl text-white/50 max-w-2xl mx-auto px-4">
            Stay updated with the latest AI trends, career guidance, industry insights, and student success stories.
          </p>
        </div>

        {/* Categories */}
        <div className="mb-16 sm:mb-20">
          <h2 className="text-2xl font-bold mb-6 text-white">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {blogCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Card
                  key={index}
                  className="border border-white/[0.08] bg-[#08080d] hover:border-[#FF6B35]/40 transition-all duration-300 cursor-pointer group"
                  style={{
                    boxShadow: `0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,107,53,0.05)`,
                  }}
                >
                  <CardContent className="p-6 text-center">
                    <div
                      className="inline-flex p-3 rounded-xl mb-4 transition-all duration-200 group-hover:scale-110"
                      style={{
                        backgroundColor: `rgba(${category.color}, 0.1)`,
                        border: `1px solid rgba(${category.color}, 0.3)`,
                        boxShadow: `0 0 16px rgba(${category.color},0.15)`,
                      }}
                    >
                      <Icon
                        className="w-5 h-5"
                        style={{
                          color: `rgb(${category.color})`,
                        }}
                      />
                    </div>
                    <div className="text-sm font-semibold text-white">{category.name}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
          <div className="mb-16 sm:mb-20">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-white">Featured Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredPosts.map((post) => (
                <Card
                  key={post.id}
                  className="border border-white/[0.08] bg-[#08080d] hover:border-[#FF6B35]/40 transition-all duration-300 group cursor-pointer"
                  style={{ boxShadow: "0 16px 48px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,107,53,0.04)" }}
                  onClick={() => navigate(`/blog/${post.id}`)}
                >
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="outline" className="border-[#FF6B35]/40 bg-[#FF6B35]/10 text-[#FF6B35]">
                        {post.category}
                      </Badge>
                      <Badge variant="outline" className="border-[#FF6B35]/40 bg-[#FF6B35]/10 text-[#FF6B35]">
                        Featured
                      </Badge>
                    </div>
                    <div className="text-4xl sm:text-5xl mb-4">{post.image}</div>
                    <CardTitle className="text-xl sm:text-2xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347] group-hover:opacity-80 transition-opacity">
                      {post.title}
                    </CardTitle>
                    <CardDescription className="text-white/70">{post.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 text-sm text-white/60 mb-4">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      asChild
                      className="border-[#FF6B35] text-[#FF6B35] hover:bg-[#FF6B35]/10 w-full sm:w-auto cursor-pointer"
                    >
                      <Link to={`/blog/${post.id}`}>
                        Read More <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Regular Posts */}
        <div className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-white">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularPosts.map((post) => (
                <Card
                  key={post.id}
                  className="border border-white/[0.08] bg-[#08080d] hover:border-[#FF6B35]/40 transition-all duration-300 group cursor-pointer"
                  style={{ boxShadow: "0 16px 48px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,107,53,0.04)" }}
                  onClick={() => navigate(`/blog/${post.id}`)}
                >
                <CardHeader>
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="outline" className="border-white/20 bg-white/5 text-white/90">
                      {post.category}
                    </Badge>
                  </div>
                  <div className="text-4xl mb-3">{post.image}</div>
                  <CardTitle className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-[#FF6B35] transition-colors line-clamp-2">
                    {post.title}
                  </CardTitle>
                  <CardDescription className="text-white/70 text-sm line-clamp-2">{post.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3 text-xs text-white/60 mb-4">
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    asChild
                    className="text-[#FF6B35] hover:text-[#FF6B35] hover:bg-[#FF6B35]/10 p-0 h-auto cursor-pointer"
                  >
                    <Link to={`/blog/${post.id}`} onClick={(e) => e.stopPropagation()}>
                      Read More <ArrowRight className="w-3 h-3 ml-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Newsletter CTA */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent px-6 py-10 sm:px-10 sm:py-12 md:px-16 md:py-16 lg:px-20 lg:py-20 backdrop-blur-md">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,107,53,0.15),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(255,107,53,0.12),_transparent_40%)]" />
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Stay Updated with AI Insights
            </h2>
            <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto">
              Subscribe to our newsletter and get the latest AI trends, career tips, and industry insights delivered to
              your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto pt-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-black/50 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-[#FF6B35]"
              />
              <Button
                size="lg"
                className="bg-[#FF6B35] text-black hover:bg-[#FF8C42] font-semibold shadow-[0_0_30px_rgba(255,107,53,0.5)] hover:shadow-[0_0_40px_rgba(255,107,53,0.7)] transition-all duration-300"
              >
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default Blog;

