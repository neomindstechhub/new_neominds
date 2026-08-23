import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, ArrowRight, TrendingUp, BookOpen, FileText, Code, Clock } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import SEO from "@/components/SEO";
import { getBreadcrumbSchema, getItemListSchema } from "@/lib/structuredData";

const blogCategories = [
  { name: "Technology Trends", icon: TrendingUp, color: "255,107,53" },
  { name: "Career Guidance", icon: BookOpen, color: "255,107,53" },
  { name: "Industry Insights", icon: FileText, color: "255,140,66" },
  { name: "Student Projects", icon: Code, color: "255,107,53" },
];

const blogPosts = [
  {
    id: 1,
    title: "The Future of AI in Healthcare: Trends to Watch in 2024",
    category: "AI Trends",
    author: "Dr. Shaik Asgar",
    date: "Dec 15, 2024",
    readTime: "5 min read",
    description:
      "Explore the latest AI trends transforming healthcare, from diagnostic systems to personalized treatment recommendations.",
    image: "🏥",
    featured: true,
  },
  {
    id: 2,
    title: "How to Land Your First AI Job: A Complete Guide",
    category: "Career Guidance",
    author: "Mohammed Abdul Khadar",
    date: "Dec 10, 2024",
    readTime: "8 min read",
    description:
      "Step-by-step guide to building your AI career, from skill development to interview preparation and job search strategies.",
    image: "💼",
    featured: true,
  },
  {
    id: 3,
    title: "E-commerce AI: Revolutionizing Retail with Machine Learning",
    category: "Industry Insights",
    author: "Tanveer",
    date: "Dec 5, 2024",
    readTime: "6 min read",
    description:
      "Discover how AI is transforming e-commerce through recommendation engines, demand forecasting, and intelligent search.",
    image: "🛒",
    featured: false,
  },
  {
    id: 4,
    title: "Student Spotlight: Building a Hospital Diagnostic System",
    category: "Student Projects",
    author: "neominds Team",
    date: "Nov 28, 2024",
    readTime: "4 min read",
    description:
      "Read about how our student built an AI-powered diagnostic system for a real hospital, including challenges and solutions.",
    image: "🎓",
    featured: false,
  },
  {
    id: 5,
    title: "Top 10 AI Skills Employers Are Looking For in 2024",
    category: "Career Guidance",
    author: "Dr. Shaik Asgar",
    date: "Nov 20, 2024",
    readTime: "7 min read",
    description:
      "Learn which AI and ML skills are most in-demand and how to develop them to advance your career.",
    image: "📊",
    featured: false,
  },
  {
    id: 6,
    title: "Banking AI: Fraud Detection and Risk Management",
    category: "Industry Insights",
    author: "Mohammed Abdul Khadar",
    date: "Nov 15, 2024",
    readTime: "5 min read",
    description:
      "Explore how AI is revolutionizing banking through fraud detection, credit scoring, and regulatory compliance.",
    image: "🏦",
    featured: false,
  },
];

const Blog = () => {
  const featuredPosts = blogPosts.filter((post) => post.featured);
  const regularPosts = blogPosts.filter((post) => !post.featured);

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blog" }
  ]);

  const blogListSchema = getItemListSchema(
    blogPosts.map(post => ({ name: post.title, description: post.excerpt }))
  );

  return (
    <>
      <SEO
        title="AI Blog | Industry Insights | neominds TechHub"
        description="AI trends, career tips, and success stories from neominds TechHub. Learn from industry experts."
        keywords="AI blog, hands-on training blog, real client project stories, AI trends, career guidance, student project showcases, neomindstechhub blog"
        url="/blog"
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
              Blog & Resources
            </h1>
          </ScrollReveal>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
            Stay updated with the latest AI trends, career guidance, industry insights, and student success stories.
          </p>
        </div>

        {/* Categories */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {blogCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Card
                  key={index}
                  className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md hover:border-[#FF6B35]/50 transition-all duration-300 cursor-pointer"
                  style={{
                    boxShadow: `0 2px 8px rgba(${category.color}, 0.2)`,
                  }}
                >
                  <CardContent className="p-6 text-center">
                    <div
                      className="inline-flex p-3 rounded-lg mb-3"
                      style={{
                        backgroundColor: `rgba(${category.color}, 0.1)`,
                        border: `1px solid rgba(${category.color}, 0.3)`,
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
          <div className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">Featured Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredPosts.map((post) => (
                <Card
                  key={post.id}
                  className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md hover:border-[#FF6B35]/50 transition-all duration-300 group"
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
                    <div className="text-5xl mb-4">{post.image}</div>
                    <CardTitle className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-[#FF6B35] transition-colors">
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
                      className="border-[#FF6B35] text-[#FF6B35] hover:bg-[#FF6B35]/10 w-full sm:w-auto"
                    >
                      Read More <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Regular Posts */}
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularPosts.map((post) => (
              <Card
                key={post.id}
                className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md hover:border-[#FF6B35]/50 transition-all duration-300 group"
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
                    className="text-[#FF6B35] hover:text-[#FF6B35] hover:bg-[#FF6B35]/10 p-0 h-auto"
                  >
                    Read More <ArrowRight className="w-3 h-3 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Newsletter CTA */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent px-6 py-12 sm:px-10 md:px-16 md:py-16 lg:px-20 lg:py-20 backdrop-blur-md">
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

