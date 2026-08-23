import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, Users, BookOpen, Award, Briefcase, Calendar, Download, Zap, Code, Settings, Monitor, BarChart3, TrendingUp, Megaphone, FileText, Mic, Target, Compass, ShieldCheck, Presentation } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import TeamCarousel from "@/components/TeamCarousel";
import SEO from "@/components/SEO";
import { getCourseSchema, getBreadcrumbSchema } from "@/lib/structuredData";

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
  overview: string;
  keySkills: string[];
  whoShouldEnroll: string[];
  curriculum: {
    module: string;
    topics: string[];
  }[];
  projects: {
    name: string;
    description: string;
    technologies: string[];
  }[];
  certifications: string[];
  careerOpportunities: string[];
  toolsYouWillLearn: string[];
  batchSchedule: {
    startDate: string;
    duration: string;
    timings: string;
  };
  instructors: string[];
  color: string;
}

const coursesData: Course[] = [
  {
    id: "1",
    slug: "ai-power-user",
    title: "AI Power User",
    domain: "Productivity",
    duration: "6 Weeks",
    mode: "Online",
    level: "Beginner to Intermediate",
    icon: Zap,
    description: "The course for everyone. Learn to leverage AI power and apply it in your domain. Master AI tools, automation, and workflows that transform any role.",
    overview: "In today's AI-driven world, every professional needs to know how to use AI tools effectively. This course transforms you from an AI beginner to a power user who can leverage ChatGPT, Claude, Gemini, and other AI tools to 10x your productivity. No coding required—just practical skills you can use immediately in your work.",
    keySkills: [
      "Prompt Engineering & AI Communication",
      "AI-Powered Content Creation",
      "Workflow Automation with AI",
      "AI Research & Analysis",
      "AI Image & Video Generation",
      "No-Code AI App Building",
    ],
    whoShouldEnroll: [
      "Working professionals wanting to boost productivity",
      "Content creators, writers, and marketers",
      "Business owners and entrepreneurs",
      "Students preparing for AI-first careers",
      "Anyone curious about using AI effectively",
    ],
    curriculum: [
      {
        module: "Module 1: AI Fundamentals & Prompt Engineering",
        topics: [
          "Understanding how AI models work (GPT, Claude, Gemini)",
          "Crafting effective prompts - the RICE framework",
          "Advanced prompting: Chain-of-thought, few-shot learning",
          "Getting consistent, high-quality outputs from AI",
        ],
      },
      {
        module: "Module 2: AI for Content & Communication",
        topics: [
          "Writing emails, reports, and documents with AI",
          "Creating social media content at scale",
          "AI-powered editing and proofreading",
          "Generating presentations and pitch decks",
        ],
      },
      {
        module: "Module 3: AI for Research & Analysis",
        topics: [
          "Using AI for market research and competitive analysis",
          "Summarizing long documents and extracting insights",
          "AI-powered data analysis without coding",
          "Building custom GPTs for your specific needs",
        ],
      },
      {
        module: "Module 4: AI Automation & No-Code Tools",
        topics: [
          "Automating workflows with Zapier, Make, and n8n",
          "Building AI chatbots without coding",
          "AI image generation with Midjourney, DALL-E, Stable Diffusion",
          "Video creation with AI tools (Runway, HeyGen, Synthesia)",
        ],
      },
      {
        module: "Module 5: AI in Your Domain",
        topics: [
          "AI for sales and customer service",
          "AI for HR and recruitment",
          "AI for finance and accounting",
          "AI for legal and compliance",
          "Building your personal AI toolkit",
        ],
      },
    ],
    projects: [
      {
        name: "Personal AI Assistant",
        description: "Build a custom GPT that handles your specific work tasks - from email drafting to research summaries.",
        technologies: ["ChatGPT", "Custom GPTs", "Prompt Engineering"],
      },
      {
        name: "Content Automation Pipeline",
        description: "Create an automated system that generates, schedules, and publishes content across platforms.",
        technologies: ["Zapier", "ChatGPT API", "Buffer", "Canva AI"],
      },
      {
        name: "AI-Powered Business Dashboard",
        description: "Build a no-code dashboard that analyzes your business data and provides AI insights.",
        technologies: ["Notion AI", "Google Sheets", "Make"],
      },
    ],
    certifications: ["AI Power User Certification", "Prompt Engineering Pro"],
    careerOpportunities: [
      "AI-Enhanced Professional (any domain)",
      "AI Content Specialist",
      "Automation Consultant",
      "AI Implementation Specialist",
      "Productivity Coach",
    ],
    toolsYouWillLearn: [
      "ChatGPT & GPT-4", "Claude", "Gemini", "Midjourney", "DALL-E",
      "Zapier", "Make (Integromat)", "Notion AI", "Canva AI", "Runway",
    ],
    batchSchedule: {
      startDate: "Every Monday",
      duration: "6 Weeks",
      timings: "Flexible - Self-paced with live sessions",
    },
    instructors: ["Shaik Asgar", "Mohd Abdul Khadar"],
    color: "255,140,66",
  },
  {
    id: "2",
    slug: "ai-engineer",
    title: "AI Engineer",
    domain: "Engineering",
    duration: "24 Weeks",
    mode: "Hybrid",
    level: "Advanced",
    icon: Code,
    description: "Become a production-ready AI engineer with specializations in Healthcare, E-commerce, Banking, Education, and Social Media. Build real AI systems that companies actually deploy.",
    overview: "This comprehensive program transforms you into a job-ready AI Engineer. Based on analysis of 500+ job postings from Google, Microsoft, Amazon, and top startups, we've designed a curriculum that covers exactly what companies are hiring for. You'll build 6+ production-grade projects, work with real clients, and graduate with a portfolio that gets interviews.",
    keySkills: [
      "Large Language Models (LLMs) & Fine-tuning",
      "RAG (Retrieval Augmented Generation)",
      "Vector Databases & Embeddings",
      "MLOps & Model Deployment",
      "Prompt Engineering at Scale",
      "AI System Design & Architecture",
    ],
    whoShouldEnroll: [
      "Software developers wanting to transition to AI",
      "Data scientists looking to build production systems",
      "Computer science graduates",
      "Backend engineers interested in AI",
      "Anyone with Python basics wanting an AI career",
    ],
    curriculum: [
      {
        module: "Module 1: Python & AI Foundations (Weeks 1-3)",
        topics: [
          "Python for AI - NumPy, Pandas, advanced data structures",
          "Understanding neural networks and deep learning basics",
          "Introduction to transformers and attention mechanisms",
          "Working with APIs and handling large datasets",
        ],
      },
      {
        module: "Module 2: Large Language Models (Weeks 4-7)",
        topics: [
          "GPT, Claude, Llama, Mistral - understanding different models",
          "Prompt engineering for production applications",
          "Fine-tuning LLMs with LoRA and QLoRA",
          "Building conversational AI systems",
          "Handling context windows and token optimization",
        ],
      },
      {
        module: "Module 3: RAG & Vector Databases (Weeks 8-11)",
        topics: [
          "Embeddings - OpenAI, Cohere, open-source options",
          "Vector databases - Pinecone, Weaviate, ChromaDB, Qdrant",
          "Building RAG pipelines for enterprise applications",
          "Chunking strategies and retrieval optimization",
          "Hybrid search and re-ranking techniques",
        ],
      },
      {
        module: "Module 4: AI Agents & Automation (Weeks 12-15)",
        topics: [
          "Building autonomous AI agents with LangChain",
          "Multi-agent systems and orchestration",
          "Tool use and function calling",
          "CrewAI, AutoGPT, and agent frameworks",
          "Building reliable, production-grade agents",
        ],
      },
      {
        module: "Module 5: MLOps & Deployment (Weeks 16-19)",
        topics: [
          "Containerization with Docker",
          "Deploying models on AWS, GCP, Azure",
          "Model monitoring and observability",
          "CI/CD for ML systems",
          "Cost optimization for AI applications",
        ],
      },
      {
        module: "Module 6: Domain Specialization (Weeks 20-24)",
        topics: [
          "Choose your specialization: Healthcare, E-commerce, Banking, Education, or Social Media",
          "Domain-specific datasets and compliance requirements",
          "Building end-to-end industry solutions",
          "Capstone project with real client",
        ],
      },
    ],
    projects: [
      {
        name: "Enterprise RAG System",
        description: "Build a production RAG system that answers questions from company documents with citations.",
        technologies: ["LangChain", "Pinecone", "GPT-4", "FastAPI", "React"],
      },
      {
        name: "Multi-Agent Customer Support",
        description: "Create an AI system with multiple agents handling different aspects of customer queries.",
        technologies: ["CrewAI", "LangGraph", "PostgreSQL", "Redis"],
      },
      {
        name: "Fine-tuned Domain Model",
        description: "Fine-tune an open-source LLM for your specialization domain using real datasets.",
        technologies: ["Llama 2/3", "LoRA", "Hugging Face", "W&B"],
      },
      {
        name: "AI-Powered SaaS Product",
        description: "Build and deploy a complete AI product that solves a real business problem.",
        technologies: ["Full Stack", "Stripe", "Vercel", "OpenAI API"],
      },
    ],
    certifications: ["AWS Certified Machine Learning", "LangChain Certified Developer", "Google Cloud AI Engineer"],
    careerOpportunities: [
      "AI Engineer (₹8-25 LPA)",
      "LLM Engineer (₹12-30 LPA)",
      "ML Engineer (₹10-28 LPA)",
      "AI Solutions Architect (₹15-35 LPA)",
      "AI Product Engineer (₹10-25 LPA)",
    ],
    toolsYouWillLearn: [
      "Python", "LangChain", "LlamaIndex", "OpenAI API", "Hugging Face",
      "Pinecone", "ChromaDB", "Docker", "AWS/GCP", "FastAPI",
      "PostgreSQL", "Redis", "Git", "MLflow", "Weights & Biases",
    ],
    batchSchedule: {
      startDate: "1st of every month",
      duration: "24 Weeks",
      timings: "Weekdays: 7-9 PM IST | Weekends: 10 AM - 1 PM IST",
    },
    instructors: ["Shaik Asgar", "Mohd Abdul Khadar", "Industry Mentors"],
    color: "255,107,53",
  },
  {
    id: "3",
    slug: "agentic-ai-automation",
    title: "Agentic AI & Automation",
    domain: "Automation",
    duration: "8 Weeks",
    mode: "Hybrid",
    level: "Intermediate to Advanced",
    icon: Settings,
    description: "Master the future of AI. Build autonomous AI agents that think, decide, and act independently. The hottest skill in AI right now.",
    overview: "Agentic AI is the biggest trend in AI for 2024-25. Companies like Salesforce, Microsoft, and Google are investing billions in AI agents. This course teaches you to build autonomous AI systems that can browse the web, write code, make decisions, and complete complex tasks without human intervention. This is the skill that will define the next generation of AI engineers.",
    keySkills: [
      "Building Autonomous AI Agents",
      "Multi-Agent Orchestration",
      "Tool Use & Function Calling",
      "Workflow Automation at Scale",
      "Agent Memory & State Management",
      "Human-in-the-Loop Systems",
    ],
    whoShouldEnroll: [
      "Developers who want to build cutting-edge AI",
      "AI Power Users ready for the next level",
      "Automation engineers expanding into AI",
      "Tech leads exploring agentic architectures",
      "Entrepreneurs building AI-first products",
    ],
    curriculum: [
      {
        module: "Module 1: Foundations of AI Agents",
        topics: [
          "What are AI agents? Understanding autonomy levels",
          "Agent architectures - ReAct, Plan-and-Execute, LATS",
          "LLMs as reasoning engines",
          "Setting up your agent development environment",
        ],
      },
      {
        module: "Module 2: Building Single Agents",
        topics: [
          "LangChain agents deep dive",
          "Tool creation and function calling",
          "Web browsing and data extraction agents",
          "Code generation and execution agents",
          "Memory systems - short-term and long-term",
        ],
      },
      {
        module: "Module 3: Multi-Agent Systems",
        topics: [
          "CrewAI for team-based agents",
          "AutoGen for conversational agents",
          "LangGraph for stateful workflows",
          "Agent communication protocols",
          "Handling conflicts and consensus",
        ],
      },
      {
        module: "Module 4: Production Agent Systems",
        topics: [
          "Error handling and recovery strategies",
          "Human-in-the-loop implementations",
          "Agent monitoring and observability",
          "Cost control and rate limiting",
          "Security considerations for autonomous systems",
        ],
      },
      {
        module: "Module 5: Real-World Agent Applications",
        topics: [
          "Customer service automation agents",
          "Research and analysis agents",
          "Content creation agent pipelines",
          "Sales and lead qualification agents",
          "Building your own agent startup",
        ],
      },
    ],
    projects: [
      {
        name: "Research Agent Team",
        description: "Build a multi-agent system where agents collaborate to research topics, analyze data, and produce reports.",
        technologies: ["CrewAI", "GPT-4", "Tavily API", "LangSmith"],
      },
      {
        name: "Autonomous Code Assistant",
        description: "Create an agent that can understand codebases, fix bugs, and implement features with minimal guidance.",
        technologies: ["LangGraph", "Code Interpreter", "GitHub API"],
      },
      {
        name: "Sales Automation Pipeline",
        description: "Build agents that qualify leads, draft personalized emails, and schedule meetings autonomously.",
        technologies: ["AutoGen", "CRM APIs", "Email APIs", "Calendar APIs"],
      },
    ],
    certifications: ["Agentic AI Specialist", "LangChain Agent Developer"],
    careerOpportunities: [
      "AI Agent Developer (₹12-28 LPA)",
      "Automation Architect (₹15-35 LPA)",
      "AI Solutions Engineer (₹10-25 LPA)",
      "AI Product Builder",
      "Agentic AI Consultant",
    ],
    toolsYouWillLearn: [
      "LangChain", "LangGraph", "CrewAI", "AutoGen", "OpenAI Functions",
      "Tavily", "Browserless", "E2B", "LangSmith", "Anthropic Tools",
    ],
    batchSchedule: {
      startDate: "15th of every month",
      duration: "8 Weeks",
      timings: "Weekends: 10 AM - 2 PM IST",
    },
    instructors: ["Shaik Asgar", "Mohd Abdul Khadar"],
    color: "255,107,53",
  },
  {
    id: "4",
    slug: "full-stack-vibe-coding",
    title: "Full Stack Development (Vibe Coding)",
    domain: "Full Stack",
    duration: "12 Weeks",
    mode: "Hybrid",
    level: "Intermediate",
    icon: Monitor,
    description: "Build modern web and mobile applications with the latest tech stack. Ship production-ready apps using AI-assisted development.",
    overview: "Full Stack Development has evolved with AI. This course teaches you to build modern applications using React, Next.js, Node.js, and databases—while leveraging AI tools like Cursor, GitHub Copilot, and v0 to code 10x faster. We call it 'Vibe Coding'—building products with AI as your pair programmer. Graduate with 5+ deployed projects in your portfolio.",
    keySkills: [
      "React & Next.js 14",
      "Node.js & Express",
      "PostgreSQL & MongoDB",
      "AI-Assisted Development",
      "API Design & Integration",
      "Cloud Deployment (Vercel, AWS)",
    ],
    whoShouldEnroll: [
      "Aspiring web developers",
      "Backend developers learning frontend",
      "Frontend developers learning backend",
      "Anyone wanting to build and ship products",
      "Entrepreneurs building their own apps",
    ],
    curriculum: [
      {
        module: "Module 1: Modern Frontend Development",
        topics: [
          "React fundamentals and hooks",
          "Next.js 14 - App Router, Server Components",
          "TypeScript essentials",
          "Tailwind CSS and shadcn/ui",
          "State management with Zustand",
        ],
      },
      {
        module: "Module 2: Backend Development",
        topics: [
          "Node.js and Express fundamentals",
          "RESTful API design principles",
          "Authentication - JWT, OAuth, NextAuth",
          "Database design with PostgreSQL",
          "MongoDB for flexible data",
        ],
      },
      {
        module: "Module 3: AI-Assisted Development",
        topics: [
          "Cursor IDE - your AI coding partner",
          "GitHub Copilot for faster coding",
          "v0 for UI generation",
          "Claude and ChatGPT for debugging",
          "Building AI features into your apps",
        ],
      },
      {
        module: "Module 4: DevOps & Deployment",
        topics: [
          "Git and GitHub workflows",
          "Vercel deployment and CI/CD",
          "Docker basics for developers",
          "Environment management",
          "Monitoring and error tracking",
        ],
      },
      {
        module: "Module 5: Building Real Products",
        topics: [
          "Product thinking for developers",
          "Stripe integration for payments",
          "Email systems and notifications",
          "Building SaaS applications",
          "Launching and getting users",
        ],
      },
    ],
    projects: [
      {
        name: "E-commerce Platform",
        description: "Build a full-featured online store with products, cart, checkout, and admin dashboard.",
        technologies: ["Next.js", "PostgreSQL", "Stripe", "Tailwind"],
      },
      {
        name: "Real-time Chat Application",
        description: "Create a Slack-like chat app with channels, direct messages, and file sharing.",
        technologies: ["React", "Socket.io", "Node.js", "MongoDB"],
      },
      {
        name: "SaaS Starter Kit",
        description: "Build a complete SaaS boilerplate with auth, billing, teams, and AI features.",
        technologies: ["Next.js 14", "Prisma", "Stripe", "OpenAI API"],
      },
      {
        name: "Personal Project",
        description: "Build and launch your own product idea with mentorship support.",
        technologies: ["Your choice of stack"],
      },
    ],
    certifications: ["Full Stack Developer Certification", "Meta Frontend Developer"],
    careerOpportunities: [
      "Full Stack Developer (₹6-18 LPA)",
      "Frontend Developer (₹5-15 LPA)",
      "Backend Developer (₹6-16 LPA)",
      "Product Engineer (₹8-20 LPA)",
      "Freelance Developer",
    ],
    toolsYouWillLearn: [
      "React", "Next.js", "Node.js", "TypeScript", "PostgreSQL",
      "MongoDB", "Tailwind CSS", "Git", "Vercel", "Docker",
      "Cursor", "GitHub Copilot", "Prisma", "Stripe",
    ],
    batchSchedule: {
      startDate: "1st of every month",
      duration: "12 Weeks",
      timings: "Weekdays: 7-9 PM IST | Weekends: 10 AM - 1 PM IST",
    },
    instructors: ["Shaik Asgar", "Mohd Abdul Khadar"],
    color: "255,140,66",
  },
  {
    id: "5",
    slug: "applied-data-science-genai",
    title: "AI Data Science",
    domain: "Data Science",
    duration: "20 Weeks",
    mode: "Hybrid",
    level: "Intermediate to Advanced",
    icon: BarChart3,
    description: "Master machine learning, deep learning, and GenAI for data science. Build models that solve real business problems across Healthcare, E-commerce, Banking, and Education.",
    overview: "Data Science powered by AI is transforming every industry. This course goes beyond traditional ML to include modern GenAI techniques. You'll learn to build predictive models, recommendation systems, and AI-powered analytics dashboards. With domain specializations in Healthcare, E-commerce, Banking, and Education, you'll graduate ready for specialized roles that pay premium salaries.",
    keySkills: [
      "Machine Learning & Deep Learning",
      "Natural Language Processing (NLP)",
      "Computer Vision Basics",
      "Statistical Analysis & A/B Testing",
      "GenAI for Data Science",
      "Domain-Specific ML Applications",
    ],
    whoShouldEnroll: [
      "Aspiring data scientists",
      "Analysts wanting to learn ML",
      "Engineers transitioning to data roles",
      "Researchers applying ML to their field",
      "Anyone with Python basics interested in ML",
    ],
    curriculum: [
      {
        module: "Module 1: Data Science Foundations (Weeks 1-3)",
        topics: [
          "Python for data science - Pandas, NumPy mastery",
          "Statistics for ML - distributions, hypothesis testing",
          "Data visualization - Matplotlib, Seaborn, Plotly",
          "SQL for data extraction and analysis",
        ],
      },
      {
        module: "Module 2: Machine Learning (Weeks 4-8)",
        topics: [
          "Supervised learning - regression and classification",
          "Unsupervised learning - clustering, dimensionality reduction",
          "Model evaluation and cross-validation",
          "Feature engineering and selection",
          "Handling imbalanced data and missing values",
        ],
      },
      {
        module: "Module 3: Deep Learning & NLP (Weeks 9-12)",
        topics: [
          "Neural networks with TensorFlow/PyTorch",
          "CNNs for image classification",
          "RNNs and LSTMs for sequences",
          "Transformers and attention mechanisms",
          "Text classification and sentiment analysis",
        ],
      },
      {
        module: "Module 4: GenAI for Data Science (Weeks 13-16)",
        topics: [
          "Using LLMs for data analysis",
          "Building AI-powered data apps with Streamlit",
          "Automated EDA with AI",
          "Natural language to SQL",
          "AI-assisted feature engineering",
        ],
      },
      {
        module: "Module 5: Domain Specialization (Weeks 17-20)",
        topics: [
          "Healthcare: Disease prediction, patient analytics",
          "E-commerce: Recommendation systems, demand forecasting",
          "Banking: Credit scoring, fraud detection",
          "Education: Learning analytics, student success prediction",
          "Capstone project in your chosen domain",
        ],
      },
    ],
    projects: [
      {
        name: "Predictive Analytics Dashboard",
        description: "Build an interactive dashboard that predicts business KPIs and provides AI-powered insights.",
        technologies: ["Python", "Streamlit", "Scikit-learn", "Plotly"],
      },
      {
        name: "Recommendation System",
        description: "Create a production-grade recommendation engine for products or content.",
        technologies: ["TensorFlow", "Surprise", "FastAPI"],
      },
      {
        name: "NLP Classification Pipeline",
        description: "Build a system that classifies text documents with high accuracy.",
        technologies: ["Transformers", "Hugging Face", "spaCy"],
      },
      {
        name: "Domain Capstone Project",
        description: "End-to-end ML project solving a real problem in your specialization domain.",
        technologies: ["Full ML Stack"],
      },
    ],
    certifications: ["Google Cloud Professional Data Engineer", "AWS Data Analytics Specialty", "Applied GenAI Certificate"],
    careerOpportunities: [
      "Data Scientist (₹8-22 LPA)",
      "ML Engineer (₹10-25 LPA)",
      "Applied Scientist (₹12-30 LPA)",
      "Analytics Lead (₹10-20 LPA)",
      "AI/ML Consultant",
    ],
    toolsYouWillLearn: [
      "Python", "Pandas", "NumPy", "Scikit-learn", "TensorFlow",
      "PyTorch", "SQL", "Streamlit", "MLflow", "Hugging Face",
      "Jupyter", "Git", "Docker", "AWS SageMaker",
    ],
    batchSchedule: {
      startDate: "1st of every month",
      duration: "20 Weeks",
      timings: "Weekdays: 7-9 PM IST | Weekends: 10 AM - 1 PM IST",
    },
    instructors: ["Shaik Asgar", "Mohd Abdul Khadar", "Industry Mentors"],
    color: "255,107,53",
  },
  {
    id: "6",
    slug: "advanced-data-analytics-genai",
    title: "AI Data Analytics",
    domain: "Analytics",
    duration: "12 Weeks",
    mode: "Online",
    level: "Beginner to Intermediate",
    icon: TrendingUp,
    description: "Transform raw data into actionable business insights. Master Excel, SQL, Power BI, and AI-powered analytics to become a decision-driving analyst.",
    overview: "Every company needs data analysts who can turn data into decisions. This course teaches you the complete analytics stack—from Excel and SQL to Power BI and Python—enhanced with AI tools that make you 10x faster. You'll learn to build dashboards, analyze business data, and communicate insights that drive real business impact. Perfect for career changers and fresh graduates.",
    keySkills: [
      "Advanced Excel & Google Sheets",
      "SQL for Data Analysis",
      "Power BI & Tableau",
      "Python for Analytics",
      "Statistical Analysis",
      "AI-Enhanced Analytics",
    ],
    whoShouldEnroll: [
      "Fresh graduates wanting an analytics career",
      "Professionals transitioning to data roles",
      "Business users wanting to become data-driven",
      "Marketing/Sales professionals needing analytics skills",
      "Anyone who works with data and wants to level up",
    ],
    curriculum: [
      {
        module: "Module 1: Excel & SQL Mastery (Weeks 1-3)",
        topics: [
          "Advanced Excel - VLOOKUP, INDEX-MATCH, Pivot Tables",
          "Excel for financial modeling and analysis",
          "SQL fundamentals - SELECT, JOIN, GROUP BY",
          "Writing complex queries for business analysis",
          "Google Sheets and BigQuery basics",
        ],
      },
      {
        module: "Module 2: Data Visualization (Weeks 4-6)",
        topics: [
          "Power BI - building interactive dashboards",
          "DAX formulas and calculations",
          "Tableau fundamentals",
          "Data storytelling and presentation",
          "Choosing the right visualization for your data",
        ],
      },
      {
        module: "Module 3: Python for Analytics (Weeks 7-9)",
        topics: [
          "Python basics for analysts",
          "Pandas for data manipulation",
          "Data cleaning and preprocessing",
          "Automated reporting with Python",
          "Connecting Python to databases and APIs",
        ],
      },
      {
        module: "Module 4: AI-Powered Analytics (Weeks 10-12)",
        topics: [
          "Using ChatGPT and Claude for data analysis",
          "AI tools for automated insights",
          "Natural language to SQL and code",
          "Building AI-enhanced dashboards",
          "Predictive analytics without coding",
        ],
      },
    ],
    projects: [
      {
        name: "Sales Analytics Dashboard",
        description: "Build a comprehensive Power BI dashboard analyzing sales trends, customer segments, and forecasts.",
        technologies: ["Power BI", "SQL", "Excel"],
      },
      {
        name: "Marketing Campaign Analysis",
        description: "Analyze marketing data to optimize campaigns and calculate ROI across channels.",
        technologies: ["Python", "Pandas", "Google Analytics"],
      },
      {
        name: "Automated Reporting System",
        description: "Create a Python script that generates weekly business reports automatically.",
        technologies: ["Python", "SQL", "Email Automation"],
      },
    ],
    certifications: ["Microsoft Power BI Data Analyst", "Google Data Analytics Certificate", "SQL for Data Science"],
    careerOpportunities: [
      "Data Analyst (₹4-12 LPA)",
      "Business Analyst (₹5-14 LPA)",
      "BI Developer (₹6-15 LPA)",
      "Marketing Analyst (₹5-12 LPA)",
      "Product Analyst (₹6-15 LPA)",
    ],
    toolsYouWillLearn: [
      "Excel", "Google Sheets", "SQL", "Power BI", "Tableau",
      "Python", "Pandas", "BigQuery", "ChatGPT for Data",
      "Jupyter Notebooks",
    ],
    batchSchedule: {
      startDate: "Every Monday",
      duration: "12 Weeks",
      timings: "Flexible - Self-paced with weekend live sessions",
    },
    instructors: ["Mohd Abdul Rahman", "Industry Mentors"],
    color: "255,140,66",
  },
  {
    id: "7",
    slug: "digital-marketing-analyst",
    title: "AI Digital Marketing Analyst",
    domain: "Marketing",
    duration: "3 Months",
    mode: "Online",
    level: "Beginner to Intermediate",
    icon: Megaphone,
    description: "Master digital marketing with AI. Learn SEO, social media, paid ads, and analytics to drive real business growth.",
    overview: "Digital marketing is being transformed by AI. This course teaches you the complete digital marketing stack—SEO, social media, paid advertising, email marketing, and analytics—while showing you how to use AI tools to work 10x faster. You'll run real campaigns, analyze real data, and build a portfolio that proves you can drive growth.",
    keySkills: [
      "SEO & Content Marketing",
      "Social Media Marketing",
      "Google & Meta Ads",
      "Email Marketing Automation",
      "Marketing Analytics",
      "AI Tools for Marketing",
    ],
    whoShouldEnroll: [
      "Aspiring digital marketers",
      "Business owners managing their own marketing",
      "Traditional marketers going digital",
      "Content creators wanting to grow their reach",
      "Anyone interested in growth and marketing",
    ],
    curriculum: [
      {
        module: "Module 1: Digital Marketing Foundations",
        topics: [
          "Digital marketing landscape and career paths",
          "Understanding the customer journey and funnels",
          "Setting up analytics and tracking",
          "Marketing tools and technology stack",
        ],
      },
      {
        module: "Module 2: SEO & Content Marketing",
        topics: [
          "Keyword research with AI tools",
          "On-page and technical SEO",
          "Content strategy and AI-assisted writing",
          "Link building strategies",
          "Local SEO for businesses",
        ],
      },
      {
        module: "Module 3: Social Media Marketing",
        topics: [
          "Platform strategies - Instagram, LinkedIn, Twitter, YouTube",
          "Content creation with AI tools",
          "Community building and engagement",
          "Influencer marketing",
          "Social media analytics",
        ],
      },
      {
        module: "Module 4: Paid Advertising",
        topics: [
          "Google Ads - Search, Display, YouTube",
          "Meta Ads - Facebook and Instagram",
          "Campaign structure and bidding strategies",
          "Ad copywriting with AI",
          "Retargeting and lookalike audiences",
        ],
      },
      {
        module: "Module 5: Analytics & Optimization",
        topics: [
          "Google Analytics 4 deep dive",
          "Conversion tracking and attribution",
          "A/B testing and optimization",
          "Marketing dashboards and reporting",
          "AI tools for marketing analytics",
        ],
      },
    ],
    projects: [
      {
        name: "SEO Campaign",
        description: "Plan and execute an SEO strategy for a real website, tracking rankings and traffic growth.",
        technologies: ["Ahrefs/SEMrush", "Google Search Console", "AI Writing Tools"],
      },
      {
        name: "Paid Ads Campaign",
        description: "Create and optimize Google and Meta ad campaigns with a real budget.",
        technologies: ["Google Ads", "Meta Ads Manager", "Analytics"],
      },
      {
        name: "Social Media Growth Project",
        description: "Grow a social media account from scratch using content strategy and AI tools.",
        technologies: ["Canva AI", "Buffer", "Platform Analytics"],
      },
    ],
    certifications: ["Google Ads Certification", "Meta Marketing Professional", "Google Analytics Certification"],
    careerOpportunities: [
      "Digital Marketing Manager (₹4-12 LPA)",
      "SEO Specialist (₹3-10 LPA)",
      "Social Media Manager (₹3-8 LPA)",
      "Performance Marketing Manager (₹5-15 LPA)",
      "Growth Marketer (₹6-18 LPA)",
    ],
    toolsYouWillLearn: [
      "Google Ads", "Meta Ads", "Google Analytics", "SEMrush/Ahrefs",
      "Canva", "Buffer/Hootsuite", "Mailchimp", "ChatGPT for Marketing",
      "Google Tag Manager", "Hotjar",
    ],
    batchSchedule: {
      startDate: "1st of every month",
      duration: "3 Months",
      timings: "Weekends: 10 AM - 1 PM IST",
    },
    instructors: ["Mohd Abdul Rahman", "Industry Mentors"],
    color: "255,140,66",
  },
];

const CourseDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const course = coursesData.find((c) => c.slug === slug);

  if (!course) {
    return (
      <div className="min-h-screen bg-transparent pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Course Not Found</h1>
          <p className="text-white/70 mb-6">The course you're looking for doesn't exist.</p>
          <Button asChild className="bg-[#FF6B35] text-white hover:bg-[#FF8C42]">
            <Link to="/courses">Browse All Courses</Link>
          </Button>
        </div>
      </div>
    );
  }

  const courseSchema = getCourseSchema({
    name: course.title,
    description: course.description,
    provider: "neominds TechHub",
    timeRequired: course.duration,
    educationalCredentialAwarded: course.certifications.join(", ")
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Courses", url: "/courses" },
    { name: course.title, url: `/courses/${course.slug}` }
  ]);

  return (
    <>
      <SEO
        title={`${course.title} | ${course.duration} | neominds TechHub`}
        description={`${course.description.slice(0, 120)}. ${course.duration}. Hands-on training with real projects.`}
        keywords={`${course.title}, hands-on AI training, real client projects, ${course.domain} AI course, AI training Hyderabad, ${course.certifications.join(", ")}`}
        url={`/courses/${course.slug}`}
        structuredData={[courseSchema, breadcrumbSchema]}
      />
    <div className="min-h-screen bg-transparent pt-24 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16">
        {/* Header Section */}
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-6 text-white/70 hover:text-white">
            <Link to="/courses">← Back to Courses</Link>
          </Button>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent px-6 py-12 sm:px-10 md:px-16 md:py-16 lg:px-20 lg:py-20 backdrop-blur-md">
            <div
              className="absolute inset-0 -z-10 opacity-30"
              style={{
                background: `radial-gradient(circle at center, rgba(${course.color}, 0.15), transparent 70%)`,
              }}
            />
            <div className="max-w-4xl space-y-6">
              <div className="mb-4">
                <div 
                  className="inline-flex p-4 sm:p-5 rounded-2xl"
                  style={{
                    backgroundColor: `rgba(${course.color}, 0.15)`,
                    border: `2px solid rgba(${course.color}, 0.3)`,
                  }}
                >
                  <course.icon 
                    className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20"
                    style={{
                      color: `rgb(${course.color})`,
                    }}
                  />
                </div>
              </div>
              <ScrollReveal
                size="xl"
                containerClassName="my-0"
                textClassName="font-bold leading-tight text-white"
              >
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">{course.title}</h1>
              </ScrollReveal>
              <p className="text-lg sm:text-xl text-white/80">{course.description}</p>
              <div className="flex flex-wrap gap-3">
                <Badge variant="outline" className="border-[#FF6B35]/40 bg-[#FF6B35]/10 text-[#FF6B35]">
                  {course.duration}
                </Badge>
                <Badge variant="outline" className="border-[#FF6B35]/40 bg-[#FF6B35]/10 text-[#FF6B35]">
                  {course.mode}
                </Badge>
                <Badge variant="outline" className="border-[#FF6B35]/40 bg-[#FF6B35]/10 text-[#FF6B35]">
                  {course.level}
                </Badge>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  size="lg"
                  asChild
                  className="bg-[#FF6B35] text-white hover:bg-[#FF8C42] font-semibold shadow-[0_0_30px_rgba(255,107,53,0.5)] hover:shadow-[0_0_40px_rgba(255,107,53,0.7)] transition-all duration-300"
                >
                  <a href="https://forms.gle/NWNM93SsxUFJspq5A" target="_blank" rel="noopener noreferrer">Book Free Demo</a>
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

        {/* Course Overview */}
        <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md mb-8">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-white">Course Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-white/80 leading-relaxed">{course.overview}</p>
          </CardContent>
        </Card>

        {/* Key Skills You'll Gain */}
        <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-[#FF6B35]" />
              Key Skills You'll Gain (Industry-Demanded)
            </CardTitle>
            <CardDescription className="text-white/60">
              Skills actively sought by top companies like Google, Microsoft, Amazon, and startups
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {course.keySkills.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-3 rounded-lg border border-white/10 bg-black/30"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#FF6B35] flex-shrink-0" />
                  <span className="text-white/90 text-sm">{skill}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Who Should Enroll */}
            <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#FF6B35]" />
                  Who Should Enroll
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {course.whoShouldEnroll.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-white/80">
                      <CheckCircle2 className="w-5 h-5 text-[#FF6B35] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Curriculum */}
            <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#FF6B35]" />
                  Curriculum Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {course.curriculum.map((module, index) => (
                    <div key={index} className="border-l-2 border-[#FF6B35]/50 pl-4">
                      <h4 className="text-lg font-semibold text-white mb-3">{module.module}</h4>
                      <ul className="space-y-2">
                        {module.topics.map((topic, topicIndex) => (
                          <li key={topicIndex} className="text-white/70 flex items-start gap-2">
                            <span className="text-[#FF6B35]">•</span>
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Real Projects */}
            <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-[#FF6B35]" />
                  Real Projects You'll Build
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {course.projects.map((project, index) => (
                    <div
                      key={index}
                      className="p-4 rounded-lg border border-white/10 bg-black/30"
                      style={{
                        boxShadow: `0 2px 8px rgba(${course.color}, 0.2)`,
                      }}
                    >
                      <h4 className="text-lg font-semibold text-white mb-2">{project.name}</h4>
                      <p className="text-white/70 mb-3">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <Badge
                            key={techIndex}
                            variant="outline"
                            className="border-white/20 bg-white/5 text-white/90"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Career Opportunities */}
            <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#FF6B35]" />
                  Career Opportunities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {course.careerOpportunities.map((opportunity, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-3 rounded-lg border border-white/10 bg-black/30"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#FF6B35]" />
                      <span className="text-white/80">{opportunity}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Placement Guarantee Section */}
            <Card className="border border-[#FF6B35]/30 bg-gradient-to-br from-[#FF6B35]/10 via-[#FF6B35]/5 to-transparent backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#FF6B35]" />
                  Placement Guarantee
                </CardTitle>
                <CardDescription className="text-white/70">
                  We build your confidence to crack any job interview
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 p-3 rounded-lg border border-white/10 bg-black/20">
                    <FileText className="w-5 h-5 text-[#FF6B35] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-white font-medium text-sm">Perfect Resume Building</h4>
                      <p className="text-white/60 text-xs mt-1">ATS-optimized resumes that get interviews</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg border border-white/10 bg-black/20">
                    <Presentation className="w-5 h-5 text-[#FF6B35] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-white font-medium text-sm">Technical Seminars</h4>
                      <p className="text-white/60 text-xs mt-1">By industry professionals from top companies</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg border border-white/10 bg-black/20">
                    <Mic className="w-5 h-5 text-[#FF6B35] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-white font-medium text-sm">Mock Interviews</h4>
                      <p className="text-white/60 text-xs mt-1">Practice with real hiring managers</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg border border-white/10 bg-black/20">
                    <Target className="w-5 h-5 text-[#FF6B35] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-white font-medium text-sm">Job Application Strategies</h4>
                      <p className="text-white/60 text-xs mt-1">Smart loopholes to stand out in applications</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg border border-white/10 bg-black/20">
                    <Compass className="w-5 h-5 text-[#FF6B35] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-white font-medium text-sm">Interview Guidance</h4>
                      <p className="text-white/60 text-xs mt-1">Company-specific prep and salary negotiation</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg border border-white/10 bg-black/20">
                    <ShieldCheck className="w-5 h-5 text-[#FF6B35] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-white font-medium text-sm">Until You Get Hired</h4>
                      <p className="text-white/60 text-xs mt-1">We don't stop until you land your dream job</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 p-3 rounded-lg bg-[#FF6B35]/10 border border-[#FF6B35]/30">
                  <p className="text-white/90 text-sm text-center">
                    <span className="font-bold text-[#FF6B35]">73% Placement Rate</span> — Our track record speaks for itself
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tools You'll Learn */}
            <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#FF6B35]" />
                  Tools & Technologies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {course.toolsYouWillLearn.map((tool, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="border-[#FF6B35]/30 bg-[#FF6B35]/5 text-white/90"
                    >
                      {tool}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Certifications */}
            <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#FF6B35]" />
                  Certifications Included
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {course.certifications.map((cert, index) => (
                    <li key={index} className="flex items-center gap-2 text-white/80">
                      <CheckCircle2 className="w-4 h-4 text-[#FF6B35]" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Batch Schedule */}
            <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#FF6B35]" />
                  Batch Schedule
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-white/80">
                <div>
                  <div className="text-sm text-white/60 mb-1">Start Date</div>
                  <div className="font-semibold">{course.batchSchedule.startDate}</div>
                </div>
                <div>
                  <div className="text-sm text-white/60 mb-1">Duration</div>
                  <div className="font-semibold">{course.batchSchedule.duration}</div>
                </div>
                <div>
                  <div className="text-sm text-white/60 mb-1">Timings</div>
                  <div className="font-semibold">{course.batchSchedule.timings}</div>
                </div>
              </CardContent>
            </Card>

            {/* Book Demo CTA */}
            <Card className="border border-[#FF6B35]/30 bg-gradient-to-br from-[#FF6B35]/10 via-[#FF6B35]/5 to-transparent backdrop-blur-md">
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-bold text-white mb-2">Ready to Start?</h3>
                <p className="text-white/70 text-sm mb-4">Book a free demo session and see if this course is right for you.</p>
                <Button
                  size="lg"
                  asChild
                  className="w-full bg-[#FF6B35] text-white hover:bg-[#FF8C42] font-semibold shadow-[0_0_20px_rgba(255,107,53,0.4)]"
                >
                  <a href="https://forms.gle/NWNM93SsxUFJspq5A" target="_blank" rel="noopener noreferrer">
                    Book Free Demo →
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Instructors */}
            <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-white">Instructors</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {course.instructors.map((instructor, index) => (
                    <li key={index} className="flex items-center gap-2 text-white/80">
                      <CheckCircle2 className="w-4 h-4 text-[#FF6B35]" />
                      <span>{instructor}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Meet Your Instructors */}
        <div className="mt-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 text-center">
            Meet Your Instructors
          </h2>
          <TeamCarousel />
        </div>

        {/* CTA Section */}
        <div className="mt-12 relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent px-6 py-12 sm:px-10 md:px-16 md:py-16 lg:px-20 lg:py-20 backdrop-blur-md">
          <div
            className="absolute inset-0 -z-10 opacity-30"
            style={{
              background: `radial-gradient(circle at center, rgba(${course.color}, 0.15), transparent 70%)`,
            }}
          />
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Ready to Start Your AI Journey?
            </h2>
            <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto">
              Join 5000+ students who are building real AI solutions for real industries. Enroll now and transform your career.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                asChild
                className="bg-[#FF6B35] text-white hover:bg-[#FF8C42] font-semibold shadow-[0_0_30px_rgba(255,107,53,0.5)] hover:shadow-[0_0_40px_rgba(255,107,53,0.7)] transition-all duration-300"
              >
                <a href="https://forms.gle/NWNM93SsxUFJspq5A" target="_blank" rel="noopener noreferrer">Book Free Demo</a>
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

export default CourseDetail;
