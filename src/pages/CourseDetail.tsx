import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, Users, BookOpen, Award, Briefcase, Calendar, Download, Zap, Code, Settings, Monitor, BarChart3, TrendingUp, Megaphone, FileText, Mic, Target, Compass, ShieldCheck, Presentation } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import TeamCarousel from "@/components/TeamCarousel";
import SEO from "@/components/SEO";
import { getCourseSchema, getBreadcrumbSchema } from "@/lib/structuredData";
import { Breadcrumb } from "@/components/Breadcrumb";
import { AskAIButton } from "@/components/AskAIButton";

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
    id: "agentx-1",
    slug: "agentx-agentic-ai-automations",
    title: "AgentX",
    domain: "Agentic AI",
    duration: "8 Weeks (2 Months)",
    mode: "Hybrid",
    level: "Intermediate to Advanced",
    icon: Settings,
    description: "The 2026 Flagship Program. Build autonomous multi-agent systems, MCP servers, and LLM automation pipelines. Master LangGraph, CrewAI, AutoGen, Claude Code, and n8n to close the 1,445% surge in agentic AI demand.",
    overview: "We are living through the fastest technology transition since the internet. Gartner reports a 1,445% surge in multi-agent system inquiries from Q1 2024 to Q2 2025. Only 11% of organizations have agentic AI in production—yet 40% of enterprise applications will embed agents by end of 2026. This program trains the builders who will close that gap—engineers, entrepreneurs, and operators who can design, build, deploy, and govern autonomous AI systems using the most current frameworks, protocols, and tools available.",
    keySkills: [
      "Autonomous Multi-Agent Orchestration",
      "Model Context Protocol (MCP) & Google A2A",
      "LangChain v0.3 & LangGraph StateGraphs",
      "Claude Code CLI & Claude Cowork Automation",
      "n8n Workflow AI & RAG Automation Nodes",
      "Agent FinOps, Guardrails & Production Observability",
    ],
    whoShouldEnroll: [
      "Software engineers & developers transitioning to Agentic AI",
      "AI Engineers building multi-agent enterprise systems",
      "Automation leads seeking n8n + MCP integration",
      "Tech founders & CTOs building AI-first autonomous platforms",
      "Data scientists scaling from prompt engineering to agent loops",
    ],
    curriculum: [
      {
        module: "Month 1 - Week 1: LLMs, APIs & The Agentic Mindset",
        topics: [
          "LLM Landscape 2026: GPT-5/o3, Claude Opus 4/Sonnet, Gemini 2 Ultra, DeepSeek R1, Groq LPU sub-second inference",
          "OpenAI, Anthropic Claude & Gemini API deep dives (structured outputs, tool_use, computer_use, 2M context grounding)",
          "Token management & cost optimization: tiktoken, prompt caching (Anthropic), semantic caching, LiteLLM multi-model router",
          "What is an Agent? Architecture patterns: ReAct, Plan-and-Execute, Reflexion, LATS (Language Agent Tree Search)",
        ],
      },
      {
        module: "Month 1 - Week 2: Advanced Prompting for Agents",
        topics: [
          "Agent System Prompts: Chain-of-Thought, Self-Consistency sampling, Meta-Prompting for automated prompt optimization",
          "Structured Output Design: Pydantic models, Tool Description Engineering, Error Recovery Prompts & Prompt Injection Defense",
          "Anthropic Prompt Engineering: XML tags, thinking budget, extended thinking in Claude & OpenAI o3 reasoning models",
          "Prompt Versioning & Evaluation: LangSmith, PromptLayer, Helicone tracking, synthetic dataset testing, head-to-head prompt battles",
        ],
      },
      {
        module: "Month 1 - Week 3: LangChain & LangGraph Mastery",
        topics: [
          "LangChain v0.3: Architecture, LCEL, chat models, output parsers, real-time token streaming with astream() & LangSmith tracing",
          "LangGraph Fundamentals: StateGraph, Nodes, Edges, Conditional Edges, TypedDict schemas, thread-based checkpointing (SQLite/Postgres)",
          "LangGraph Agent Patterns: ReAct, Plan-Execute, Reflection, Human-in-the-Loop approval workflows (interrupt_before/after)",
          "Multi-Agent Patterns in LangGraph: Supervisor, handoff, swarm patterns & LangGraph Studio visual debugging IDE",
        ],
      },
      {
        module: "Month 1 - Week 4: MCP (Model Context Protocol) & Protocols",
        topics: [
          "MCP Architecture: Client, Server, Resources, Tools, Prompts full spec & claude_desktop_config.json integration",
          "Connecting 500+ MCP Servers: Slack, GitHub, Notion, PostgreSQL, Salesforce, Stripe, Jira to Claude Desktop",
          "Building Custom MCP Servers with Python mcp SDK: Exposing internal APIs safely, OAuth 2.0 & Cloud Deployment (Railway/Render)",
          "Google A2A (Agent-to-Agent) Protocol vs MCP: Multi-vendor agent collaboration, prompt injection defense, audit logging",
        ],
      },
      {
        module: "Month 2 - Week 5: Multi-Agent Systems: AutoGen, CrewAI & Beyond",
        topics: [
          "Multi-Agent Patterns: Supervisor, Swarm, Pipeline, Debate, Reflection & when to use multi-agent vs single agent",
          "AutoGen / AG2 (Microsoft): UserProxyAgent, AssistantAgent, GroupChatManager, two-agent debate & expert panel patterns",
          "CrewAI: Agents (roles, goals, backstories), Tasks, Tools, Crews, Sequential vs Hierarchical processes",
          "PydanticAI, Smolagents (HuggingFace), OpenAI Agents SDK & Agent Evaluation (LLM-as-judge, G-Eval, RAGAS)",
        ],
      },
      {
        module: "Month 2 - Week 6: 2026 AI Coding & Automation Ecosystem",
        topics: [
          "Claude Code: Terminal CLI, VS Code extension, CLAUDE.md context files, core workflows (Explore -> Plan -> Code -> Test -> Commit)",
          "Claude Code Advanced: Spawning parallel Sub-agents, Hooks (PreToolUse/PostToolUse), CI/CD GitHub Actions PR reviews, vulnerability patching",
          "Claude Cowork (2026): Desktop control, Computer Use API automating browser/spreadsheets/files & OpenAI Codex isolated sandboxes",
          "Cursor IDE Composer & Rules, Windsurf (Cognition AI), OpenCode open-source model-agnostic coding agent & Replit Agent",
        ],
      },
      {
        module: "Month 2 - Week 7: Automation Platforms & Workflow AI",
        topics: [
          "n8n Fundamentals: Nodes, Connections, Workflows, Triggers, Cloud vs Docker self-hosted setup, core HTTP/Code/Switch nodes",
          "n8n AI Nodes & RAG: OpenAI/Claude nodes, Vector Stores, Document -> Embed -> Store -> Retrieve -> Generate pipelines",
          "n8n + MCP: Connecting n8n workflows to MCP servers & building AI-powered Email Triage Systems (Read -> Classify -> Route -> Respond)",
          "Langflow visual builder, Flowise ChatFlow/AgentFlow, Zapier AI Actions & Make multi-step enterprise workflows",
        ],
      },
      {
        module: "Month 2 - Week 8: Production, Governance & Program Capstone",
        topics: [
          "Agent FinOps: Token cost tracking per agent/task, LLM cost optimization (prompt caching, model routing), latency optimization",
          "Agent Governance & Security: NeMo Guardrails, LlamaGuard validators, prompt injection protection, DPDP Act India & GDPR compliance",
          "Agent Infrastructure: Containerizing with Docker, FastAPI REST wrappers, cloud deployment on Railway/Render/GCP/AWS Lambda",
          "Program Capstone Options: Full Agentic Pipeline, Multi-turn Customer Support Agent with CRM update, or Autonomous Business Suite",
        ],
      },
    ],
    projects: [
      {
        name: "Multi-Model Intelligent Router",
        description: "Build an AI Gateway router using LiteLLM & Portkey that dynamically picks the cheapest model (GPT-5, Claude, Gemini, Groq) based on query task requirements.",
        technologies: ["Python", "LiteLLM", "Portkey", "FastAPI"],
      },
      {
        name: "Self-Improving Prompt Optimizer Agent",
        description: "Build an autonomous agent that evaluates system prompts against synthetic test datasets and iteratively rewrites its own prompt for optimal accuracy.",
        technologies: ["LangSmith", "Helicone", "Anthropic API", "Pydantic"],
      },
      {
        name: "Human-in-the-Loop Customer Service Agent",
        description: "Develop a LangGraph multi-agent customer support bot with state checkpointing and automated escalation triggers for human manager review.",
        technologies: ["LangGraph", "StateGraph", "PostgresSaver", "LangSmith"],
      },
      {
        name: "Business Intelligence Agent with 3+ MCP Servers",
        description: "Create an MCP agent connected to Slack, GitHub, and PostgreSQL that answers cross-platform data questions and outputs executive summary reports.",
        technologies: ["Python MCP SDK", "Claude Desktop", "PostgreSQL", "Slack API"],
      },
      {
        name: "CrewAI Content Creation & Fact-Checker Crew",
        description: "Build a multi-agent crew with Researcher, Writer, Editor, and SEO Checker agents that produce verified industry articles autonomously.",
        technologies: ["CrewAI", "SerperDev", "WebScraper", "LangChain Tools"],
      },
      {
        name: "AI Email Triage System in n8n",
        description: "Build an automated n8n workflow that reads incoming emails, classifies intent, queries an vector database, routes responses, and logs tickets.",
        technologies: ["n8n", "OpenAI Chat Model", "Vector Store", "Gmail API"],
      },
      {
        name: "Production REST API Agent Wrapper",
        description: "Wrap an agentic workflow inside a Dockerized FastAPI container deployed to Railway with token cost tracking and Arize Phoenix observability.",
        technologies: ["Docker", "FastAPI", "Railway", "Arize Phoenix", "Langfuse"],
      },
      {
        name: "Program Capstone: Autonomous Business Automation Suite",
        description: "Build, deploy, and present a complete production agent combining n8n + MCP + multi-agent crew with full architecture documentation & GitHub repo.",
        technologies: ["n8n", "MCP SDK", "LangGraph", "Docker", "FastAPI"],
      },
    ],
    certifications: [
      "Agentic AI Specialist (NeoMinds TechHub)",
      "LangChain & LangGraph Certified Developer",
      "Model Context Protocol (MCP) Systems Engineer",
      "n8n Workflow Automation Professional",
    ],
    careerOpportunities: [
      "Agentic AI Engineer (₹12 - 32 LPA)",
      "AI Automation Architect (₹15 - 35 LPA)",
      "Multi-Agent Systems Specialist (₹14 - 30 LPA)",
      "LLM Solutions Engineer (₹10 - 25 LPA)",
      "AI Startup Founder / Builder",
    ],
    toolsYouWillLearn: [
      "LangChain v0.3", "LangGraph", "MCP (Model Context Protocol)", "CrewAI", "AutoGen / AG2",
      "PydanticAI", "Claude Code", "Claude Cowork", "Cursor IDE", "Windsurf",
      "n8n", "Langflow", "Flowise", "Zapier AI", "Make",
      "LiteLLM", "Portkey", "Langfuse", "Helicone", "Docker", "FastAPI",
    ],
    batchSchedule: {
      startDate: "1st & 15th of every month",
      duration: "8 Weeks (2 Months)",
      timings: "Intensive 4-day/week schedule | Evening & Weekend batches available",
    },
    instructors: ["Shaik Asgar", "Mohd Abdul Khadar", "Industry AI Lead Mentors"],
    color: "255,107,53",
  },
  {
    id: "pharma-1",
    slug: "ai-for-pharma-healthcare",
    title: "AI for Pharma & Healthcare",
    domain: "Healthcare",
    duration: "16 Weeks (4 Months)",
    mode: "Hybrid",
    level: "Beginner-Friendly (No Coding Required)",
    icon: ShieldCheck,
    description: "Zero to Job-Ready: Your AI Career Roadmap for Pharmacy & Healthcare Professionals. Designed specifically for B.Pharm, M.Pharm & Pharm.D students.",
    overview: "AI is now part of everyday pharma work—from flagging side-effect reports faster to summarizing clinical documents that used to take hours. Companies hiring pharmacy graduates today—in Pharmacovigilance, Regulatory Affairs, Clinical Research, and Pharma Analytics—increasingly expect candidates to be comfortable using AI tools. This course teaches you how to use AI confidently in real pharma work, starting from absolute zero with zero hidden certificate costs.",
    keySkills: [
      "AI Tools Confidence (ChatGPT, Claude, Gemini)",
      "Pharma Data Analytics & Excel Power BI Dashboards",
      "Pharma Document Summarization & Information Extraction",
      "No-Code AI Chatbot & RAG Assistant Building",
      "Pharmacovigilance & Case Triage Automation Workflows",
      "GxP, HIPAA, Data Privacy & AI Compliance Awareness",
    ],
    whoShouldEnroll: [
      "B.Pharm, M.Pharm, and Pharm.D students & recent graduates",
      "Pharmacovigilance Associates & Drug Safety Coordinators",
      "Regulatory Affairs & Clinical Data Associates",
      "Pharma / Healthcare Data Analysts",
      "Life-sciences graduates wanting non-coding AI roles",
    ],
    curriculum: [
      {
        module: "Month 1: AI & Digital Foundations",
        topics: [
          "Computers & internet basics -> What is AI? Using ChatGPT/Claude for real pharma tasks",
          "Excel basics: Sorting/filtering, Pivot tables, Charts, Excel formulas & formatting",
          "Prompt engineering for pharmacy: Role prompting, text summarization, AI as a study & research tool",
          "Mini Project 1 Kickoff: Adverse Event Snapshot Dashboard built with Excel & ChatGPT/Claude",
        ],
      },
      {
        module: "Month 2: Data Skills & AI for Pharma Documents",
        topics: [
          "Database & SQL fundamentals (guided SELECT/WHERE queries for medical datasets)",
          "Intro to Power BI: Importing clinical datasets, building KPI cards & executive dashboards",
          "Summarizing long pharma documents with AI, structured data extraction, prompt cheat-sheets",
          "Data privacy basics & HIPAA/GDPR awareness -> Mini Project 2: Clinical Trial Data Insights Dashboard",
        ],
      },
      {
        module: "Month 3: Applied Generative AI in Healthcare",
        topics: [
          "RAG & No-code AI chatbot tools: Uploading medical documents & building searchable QA bots",
          "AI in Pharmacovigilance case studies: Regulatory drafting, structuring adverse event narrative data",
          "No-code automation workflows: AI summary builds with human review checkpoints",
          "Mini Project 3: AI-Assisted Pharmacovigilance Case Triage Workflow",
        ],
      },
      {
        module: "Month 4: Compliance, Capstone & Career Launch",
        topics: [
          "GxP regulations, Data privacy (HIPAA/GDPR), Bias in AI & responsible AI use in regulated industries",
          "Capstone Track Selection: Pharmacovigilance, Regulatory/Medical Writing, Clinical Data, or Commercial Analytics",
          "Resume & LinkedIn polish, Mock interview rounds 1 & 2 with industry mentors",
          "Final Capstone Demo Day presentation & Dual-Layer Certification Ceremony",
        ],
      },
    ],
    projects: [
      {
        name: "Project 1: Adverse Event Snapshot Dashboard",
        description: "Clean a sample adverse-event spreadsheet in Excel, build summary charts, and use AI to write plain-English executive summary reports.",
        technologies: ["Excel", "ChatGPT", "Claude"],
      },
      {
        name: "Project 2: Clinical Trial Data Insights Dashboard",
        description: "Clean a sample clinical trial dataset, build an interactive Power BI dashboard, and use AI to generate executive summaries of key findings.",
        technologies: ["Power BI", "Excel", "AI Analytics"],
      },
      {
        name: "Project 3: AI-Assisted Pharmacovigilance Case Triage Workflow",
        description: "Build a working automation where an adverse-event narrative is processed by AI, key fields (drug, event, severity) are extracted, and a summary is drafted with human sign-off.",
        technologies: ["No-Code Automation", "ChatGPT API", "Form Builders"],
      },
      {
        name: "Capstone Project: Specialized Track Choice",
        description: "Choose from 4 tracks: Pharmacovigilance Case Triage, Regulatory Document Drafting, Clinical Data Analytics, or Commercial Sales Dashboard. Presented on Final Demo Day to industry mentors.",
        technologies: ["Excel", "Power BI", "No-code RAG", "AI Tools"],
      },
    ],
    certifications: [
      "Layer 1: Certified AI in Pharma Associate (NeoMinds TechHub Certificate)",
      "Layer 1: AI & Digital Foundations Badge (Month 1)",
      "Layer 1: Data & AI for Pharma Documents Badge (Month 2)",
      "Layer 1: Applied Generative AI Badge (Month 3)",
      "Layer 2 (Free External): Elements of AI (Univ. of Helsinki)",
      "Layer 2 (Free External): Anthropic Academy Prompting Certificate",
      "Layer 2 (Free External): Microsoft Learn AI Fundamentals Badges",
      "Layer 2 (Free External): Google Cloud Skills Boost AI Badges",
      "Layer 2 (Free External): IBM SkillsBuild & Kaggle Certificates",
    ],
    careerOpportunities: [
      "Pharmacovigilance Associate / Drug Safety Coordinator (₹4 - 9 LPA)",
      "Regulatory Affairs Associate (₹4.5 - 10 LPA)",
      "Clinical Data Coordinator / Research Associate (₹4 - 9.5 LPA)",
      "Pharma / Healthcare Data Analyst (₹5 - 12 LPA)",
      "Medical Writing & AI Specialist",
    ],
    toolsYouWillLearn: [
      "ChatGPT & Claude", "Google Gemini", "Excel & Advanced Formulas", "Power BI Desktop",
      "Browser SQL Tool", "No-code RAG Builder", "No-code Workflow Automation",
      "LinkedIn Profile Optimizer", "Resume Builders",
    ],
    batchSchedule: {
      startDate: "Classes start Monday-Saturday | Activity Days on Saturdays",
      duration: "16 Weeks (4 Months)",
      timings: "Weekday classes + Saturday Activity Days (Mini-project presentations, LinkedIn workshops, Mock interviews)",
    },
    instructors: ["Pharma Industry Mentors", "Mohd Abdul Khadar", "Guest Regulatory Experts"],
    color: "255,107,53",
  },
  {
    id: "marketing-1",
    slug: "digital-marketing-analyst",
    title: "AI Digital Marketing & GEO Specialist",
    domain: "Marketing",
    duration: "12 Weeks (3 Months)",
    mode: "Hybrid",
    level: "Beginner to Intermediate",
    icon: Megaphone,
    description: "The marketing world has been disrupted. Google AI Overviews appear on 70%+ of searches. ChatGPT has 800M+ weekly users. Master GEO (Generative Engine Optimization), AEO, Google Ads Perf Max, Meta Advantage+, Sora & n8n.",
    overview: "Traditional SEO is dying—Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) are the new battlefields. This program trains the AI Digital Marketer of 2026—who combines data intelligence, AI tooling, and human creativity to drive measurable business growth.",
    keySkills: [
      "GEO (Generative Engine Optimization) & AEO (Answer Engine)",
      "AI Ad Copywriting & High-Velocity Content Engines",
      "Google Ads Performance Max & Meta Advantage+ AI Ads",
      "AI Creative Generation (Midjourney v7, FLUX, Sora, HeyGen)",
      "Automated Social Media & n8n Marketing Workflows",
      "GA4 Event Tracking, Multi-Touch Attribution & Looker Studio",
    ],
    whoShouldEnroll: [
      "Marketing professionals wanting 10x content velocity",
      "Business owners & founders looking to run high-ROI campaigns",
      "Fresh graduates entering digital marketing & analytics",
      "Content creators scaling video/image generation with AI",
      "Performance marketers upgrading to AI-native campaign types",
    ],
    curriculum: [
      {
        module: "Month 1: Digital Marketing Foundations & AI Tools Orientation",
        topics: [
          "Digital Channels & Customer Journey Mapping (Awareness -> Consideration -> Purchase -> Retention -> Advocacy)",
          "AI Marketing Stack: ChatGPT, Claude, Gemini, Perplexity differences for marketers & building AI buyer personas",
          "Website & Landing Page Fundamentals: WordPress, Framer AI, 10Web, Core Web Vitals (LCP, FID, CLS)",
          "Claude.ai & ChatGPT for Marketing: Writing ads, emails, persona research, competitor analysis & content calendars",
        ],
      },
      {
        module: "Month 1 - SEO, GEO & Search in the AI Era",
        topics: [
          "How Search Engines Work in 2026: Crawling, Indexing, Ranking + AI Overviews, On-Page/Technical SEO & XML Sitemaps",
          "Keyword Research with AI (Semrush/Ahrefs + ChatGPT) & Semantic SEO topic clustering",
          "GEO (Generative Engine Optimization): Getting cited in ChatGPT, Claude, Perplexity answers & E-E-A-T guidelines",
          "AEO (Answer Engine Optimization): Featured snippets, People Also Ask & visibility tracking with Peec AI/Glow-B",
        ],
      },
      {
        module: "Month 2: Performance Marketing: Google Ads & Meta Ads with AI",
        topics: [
          "Google Ads SEM/PPC: Campaign structure, Match types, AI ad copy generation & Performance Max all-channel campaigns",
          "Smart Bidding (Target CPA, Target ROAS), Responsive Search Ads (ACA), Display/YouTube & Demand Gen campaigns",
          "Meta Ads Manager: Campaign objectives, Custom/Lookalike/Advantage+ audiences & server-side Conversion API (CAPI)",
          "Capstone Meta Campaign: Plan + launch a real ₹5,000 live Meta ad campaign with full conversion tracking",
        ],
      },
      {
        module: "Month 2: AI Content, Social Media & Video Marketing",
        topics: [
          "AI Copywriting: Claude, ChatGPT, Jasper, Copy.ai & training AI on your brand voice",
          "AI Image & Video Generation: Midjourney v7, Adobe Firefly, FLUX, InVideo AI, Runway Gen-4, Sora, HeyGen avatars",
          "ElevenLabs voice cloning, Descript podcast editing with AI & Captions.ai auto-captions for short-form video",
          "Social Media Strategy 2026: LinkedIn algorithm, YouTube SEO, short-form video 3-second rule & n8n auto-posting",
        ],
      },
      {
        module: "Month 3: Email, WhatsApp, CRM Automation & Analytics",
        topics: [
          "Email Marketing & CRM Automation: HubSpot, Mailchimp, Brevo, AI subject line optimization, deliverability (SPF/DKIM/DMARC)",
          "WhatsApp Business API & Chatbots: ManyChat / Interakt lead capture, qualification, and automated follow-ups",
          "Google Analytics 4 (GA4): Event-based tracking, custom conversions, Looker Studio dashboards & Amplitude/Mixpanel",
          "Marketing Attribution Models: Multi-touch attribution, GA4 ML attribution, Marketing Mix Modeling (MMM)",
        ],
      },
      {
        module: "Month 3: Capstone & 5 Mandatory Certifications Prep",
        topics: [
          "360-Degree Campaign Planning: Strategy, creative, channels, budget & KPIs",
          "Competitor Analysis: Full audit of a competitor's digital presence using AI tools",
          "Certification Prep: Google Ads Search, GA4, Meta Blueprint, HubSpot Inbound & Semrush SEO",
          "Demo Day: Agency Simulation presenting campaign results to a mock client board",
        ],
      },
    ],
    projects: [
      {
        name: "Project 1: 90-Day AI SEO & GEO Action Plan",
        description: "Audit a live client website, optimize semantic topic clusters, and build an Answer Engine Optimization strategy to rank in Google AI Overviews & ChatGPT answers.",
        technologies: ["Semrush AI", "Surfer SEO", "Ahrefs", "Perplexity AI"],
      },
      {
        name: "Project 2: Real ₹5,000 Live Meta Ad Campaign",
        description: "Design ad creatives with Midjourney/Adobe Firefly, write copy with Claude, configure server-side CAPI tracking, and launch a real Meta campaign.",
        technologies: ["Meta Ads Manager", "Midjourney v7", "ChatGPT", "CAPI"],
      },
      {
        name: "Project 3: AI Video & Short-Form Content Factory",
        description: "Create 15 short-form social videos and ad variations in 30 minutes using AI avatars, voice cloning, and auto-captions.",
        technologies: ["InVideo AI", "Runway Gen-4", "ElevenLabs", "Captions.ai"],
      },
      {
        name: "Project 4: Automated n8n Social & Email Triage Engine",
        description: "Build an n8n workflow that schedules social posts, tracks social mentions, captures leads via WhatsApp, and updates HubSpot CRM automatically.",
        technologies: ["n8n", "HubSpot CRM", "WhatsApp API", "Zapier"],
      },
      {
        name: "Capstone: 360-Degree Omnichannel Marketing Strategy",
        description: "Present a complete multi-channel campaign with real metrics, Looker Studio executive dashboard, and competitor audit on Demo Day.",
        technologies: ["GA4", "Looker Studio", "Google Ads", "Meta Ads"],
      },
    ],
    certifications: [
      "Google Ads Search Certification (Mandatory)",
      "Google Analytics 4 (GA4) Certification (Mandatory)",
      "Meta Blueprint Marketing Professional (Mandatory)",
      "HubSpot Inbound Marketing & CRM Certification",
      "Semrush SEO Professional Certification",
    ],
    careerOpportunities: [
      "AI Marketing Specialist / Strategist (₹5 - 14 LPA)",
      "Performance Marketing Manager (₹6 - 16 LPA)",
      "Growth Marketer (₹7 - 18 LPA)",
      "Content Strategy Lead / AI Producer (₹5.5 - 13 LPA)",
      "Marketing Automation Manager (₹6.5 - 15 LPA)",
    ],
    toolsYouWillLearn: [
      "Claude", "ChatGPT / GPT-5", "Perplexity AI", "Midjourney v7", "Adobe Firefly",
      "Runway Gen-4", "Sora", "HeyGen", "ElevenLabs", "Descript",
      "Semrush AI", "Ahrefs", "Surfer SEO", "Google Ads (PMax)", "Meta Advantage+",
      "HubSpot CRM", "n8n", "Zapier", "GA4", "Looker Studio",
    ],
    batchSchedule: {
      startDate: "1st of every month",
      duration: "12 Weeks (3 Months)",
      timings: "Intensive + Practical | Weekday & Weekend batches",
    },
    instructors: ["Mohd Abdul Rahman", "Growth Marketing Lead Mentors"],
    color: "255,140,66",
  },
  {
    id: "data-science-1",
    slug: "applied-data-science-genai",
    title: "Full Stack AI & Data Science (IIT Curriculum)",
    domain: "Data Science",
    duration: "20 Weeks (5 Months)",
    mode: "Hybrid",
    level: "Intermediate to Advanced",
    icon: BarChart3,
    description: "Industry-standard curriculum aligned with IIT Guwahati E&ICT Academy. Master Python, Probability, Data Cleaning, Scikit-Learn, Supervised/Unsupervised ML, PyTorch, SQL, Power BI, Big Data & AWS Cloud.",
    overview: "Data Science powered by AI is transforming every industry. This program delivers a rigorous, IIT-aligned curriculum covering the complete data stack—from fundamental statistics and Pandas to deep learning with PyTorch, Big Data engineering with Hadoop & Spark, AWS Cloud deployment, and modern Generative AI LLM applications.",
    keySkills: [
      "Python Data Structures & OOP Basics",
      "Statistics, Inferential Testing & Probability Distributions",
      "Data Preprocessing & Normalization (Scikit-Learn)",
      "Exploratory Data Analysis (EDA) & Visualization (Seaborn/Plotly)",
      "Supervised & Ensemble Machine Learning (XGBoost, LightGBM, CatBoost)",
      "Unsupervised Learning, PCA & Anomaly Detection",
      "Time Series Forecasting (ARIMA / SARIMA)",
      "Deep Learning & Neural Networks (TensorFlow, PyTorch)",
      "Natural Language Processing (NLP) & LLM Fine-tuning",
      "SQL Database Design, Joins, Subqueries & Power BI Dashboards",
      "Big Data Ecosystem (Hadoop, HDFS, Spark, PySpark)",
      "Cloud Integration (AWS EC2, S3, SageMaker, Lambda)",
    ],
    whoShouldEnroll: [
      "Engineers and CS graduates seeking core Data Science roles",
      "Data analysts looking to transition to ML & Deep Learning",
      "Software engineers building data-intensive pipelines",
      "STEM graduates wanting an IIT-certified curriculum",
    ],
    curriculum: [
      {
        module: "Module 1-3: Python, Statistics & Data Cleaning (Weeks 1-4)",
        topics: [
          "Python programming, data structures (lists, tuples, dicts), control structures, OOP basics & file handling",
          "Statistics & Probability: Measures of central tendency, dispersion, Bayes' theorem, distributions, CLT & hypothesis testing (t-test, ANOVA, Chi-square)",
          "Data Cleaning with Pandas & NumPy: Handling missing values (fillna, dropna), duplicate rows, outlier detection (IQR, Z-score) & joins/merges",
        ],
      },
      {
        module: "Module 4-5: Scikit-Learn Normalization & EDA (Weeks 5-8)",
        topics: [
          "Data Normalization & Scaling: MinMaxScaler, StandardScaler, RobustScaler, pipelines, categorical encoding (One-Hot, Label)",
          "EDA & Visualization: Univariate, bivariate & multivariate analysis with Matplotlib, Seaborn & Plotly (histograms, boxplots, heatmaps, pairplots)",
          "Time Series Visualization: Rolling statistics, moving averages, trend and seasonality decomposition",
        ],
      },
      {
        module: "Module 6-8: Machine Learning - Supervised, Ensemble & Unsupervised (Weeks 9-12)",
        topics: [
          "Supervised Learning: Linear Regression, Logistic Regression, Decision Trees, SVM (kernel trick), k-NN, Naive Bayes",
          "Ensemble Models: Bagging (Random Forest), Boosting (AdaBoost, Gradient Boosting, XGBoost, LightGBM, CatBoost), Stacking",
          "Unsupervised Learning: k-Means clustering, Hierarchical clustering, DBSCAN, PCA dimensionality reduction, t-SNE & Anomaly Detection",
        ],
      },
      {
        module: "Module 9-11: Time Series, Deep Learning & NLP (Weeks 13-16)",
        topics: [
          "Time Series Analysis: AR, MA, ARMA, ARIMA forecasting models & evaluation metrics (MAE, RMSE, MAPE)",
          "Deep Learning Foundations: Perceptrons, activation functions (ReLU, Softmax), forward/backpropagation, Adam optimizer, DNNs",
          "PyTorch & TensorFlow Implementation: Building NNs, Convolutional NNs (CNNs), Recurrent NNs (RNNs/LSTMs), NLP with NLTK & Transformers",
        ],
      },
      {
        module: "Module 12-14: SQL, Power BI & Data Summarization (Weeks 17-18)",
        topics: [
          "SQL Mastery: DDL/DML, Constraints, ACID transactions, Indexes, Joins (INNER, LEFT, RIGHT, FULL), Subqueries & Stored Procedures",
          "Power BI Desktop & Power Query: Data modeling (Star/Snowflake schema), DAX formulas (SUM, CALCULATE, YTD), interactive dashboards",
        ],
      },
      {
        module: "Module 15 (IIT Additional): Big Data, AWS Cloud & Gen AI (Weeks 19-20)",
        topics: [
          "Big Data Engineering: Hadoop ecosystem (HDFS, MapReduce, Hive) & Apache Spark architecture (RDDs, DataFrames, SparkSQL)",
          "AWS Cloud Integration: EC2, S3, IAM, AWS Lambda, SageMaker ML model deployment & Flask API wrappers",
          "Generative AI & LLM Intro: Prompt engineering, ChatGPT/DALL-E APIs, Hugging Face pretrained models & Capstone Project",
        ],
      },
    ],
    projects: [
      {
        name: "Predictive Customer Churn Model",
        description: "Build an ensemble machine learning pipeline predicting customer churn with XGBoost and hyperparameter tuning.",
        technologies: ["Python", "XGBoost", "Scikit-Learn", "Pandas"],
      },
      {
        name: "Deep Learning Medical Image Classifier",
        description: "Train a PyTorch CNN to classify diagnostic medical scans with high validation precision.",
        technologies: ["PyTorch", "CNNs", "Torchvision", "CUDA"],
      },
      {
        name: "Real-Time Big Data Analytics in Spark",
        description: "Process large-scale streaming datasets using PySpark DataFrames and SQL queries.",
        technologies: ["Apache Spark", "Hadoop HDFS", "PySpark"],
      },
      {
        name: "End-to-End AWS Deployed ML API & Power BI Dashboard",
        description: "Deploy an ML model to AWS EC2 via Flask, integrated with a live Power BI executive analytics report.",
        technologies: ["AWS EC2", "S3", "Flask", "Power BI", "Docker"],
      },
    ],
    certifications: [
      "IIT Curriculum Alignment Certificate",
      "NeoMinds TechHub Full Stack AI & Data Scientist",
      "Google Cloud Professional Data Engineer Prep",
      "AWS Data Analytics Specialty Prep",
    ],
    careerOpportunities: [
      "Data Scientist (₹8 - 22 LPA)",
      "Machine Learning Engineer (₹10 - 26 LPA)",
      "Data Engineer / Big Data Specialist (₹9 - 24 LPA)",
      "BI & Analytics Manager (₹8 - 20 LPA)",
    ],
    toolsYouWillLearn: [
      "Python", "Pandas", "NumPy", "Scikit-Learn", "PyTorch",
      "TensorFlow", "Keras", "NLTK", "SQL", "Power BI",
      "Hadoop HDFS", "Apache Spark", "AWS EC2/S3/SageMaker", "Docker", "Flask",
    ],
    batchSchedule: {
      startDate: "1st of every month",
      duration: "20 Weeks (5 Months)",
      timings: "Weekdays: 7-9 PM IST | Weekends: 10 AM - 1 PM IST",
    },
    instructors: ["IIT Alum Mentors", "Shaik Asgar", "Mohd Abdul Khadar"],
    color: "255,107,53",
  },
  {
    id: "vibe-coding-1",
    slug: "ai-engineer-vibe-coding",
    title: "Full Stack AI Engineer (Vibe Coding)",
    domain: "AI Engineering",
    duration: "24 Weeks (6 Months)",
    mode: "Hybrid",
    level: "Advanced",
    icon: Code,
    description: "Become a production-ready AI engineer. Build production RAG systems, fine-tune LLMs, design microservices with Next.js 14 & Python, and deploy scalable AI products on AWS/Vercel.",
    overview: "This comprehensive 24-week program transforms you into a job-ready AI Engineer. Based on analysis of 500+ job postings from Google, Microsoft, Amazon, and top startups, we've designed a curriculum that covers exactly what companies are hiring for. You'll build 6+ production-grade projects, work with real client requirements, and graduate with a portfolio that gets top interviews.",
    keySkills: [
      "Large Language Models (LLMs) & Fine-Tuning (LoRA / QLoRA)",
      "Production RAG (Retrieval Augmented Generation) Pipelines",
      "Vector Databases (Pinecone, ChromaDB, Weaviate, Qdrant)",
      "Next.js 14, React & TypeScript Full Stack Engineering",
      "AI-Assisted 'Vibe Coding' with Cursor, Copilot & Claude Code",
      "MLOps, Docker, FastAPI, AWS & Vercel Cloud Deployment",
    ],
    whoShouldEnroll: [
      "Software developers wanting to transition to high-paying AI engineering",
      "Data scientists looking to build production-grade web systems",
      "Computer science graduates preparing for product company roles",
      "Full stack developers adding LLM & RAG capabilities",
    ],
    curriculum: [
      {
        module: "Module 1: Python & AI Foundations (Weeks 1-3)",
        topics: [
          "Python for AI - NumPy, Pandas, advanced async data structures",
          "Understanding neural networks, attention mechanisms & transformers",
          "Working with OpenAI, Anthropic & Hugging Face APIs",
        ],
      },
      {
        module: "Module 2: Large Language Models & Fine-Tuning (Weeks 4-7)",
        topics: [
          "GPT-4, Claude, Llama 3, DeepSeek - understanding model architectures",
          "Prompt engineering at scale & fine-tuning with LoRA / QLoRA",
          "Context window optimization & token management",
        ],
      },
      {
        module: "Module 3: Production RAG & Vector Databases (Weeks 8-11)",
        topics: [
          "Embeddings (OpenAI, Cohere, Hugging Face)",
          "Vector databases: Pinecone, Weaviate, ChromaDB, Qdrant",
          "Chunking strategies, hybrid search & re-ranking techniques",
        ],
      },
      {
        module: "Module 4: Next.js 14 Full Stack & AI Vibe Coding (Weeks 12-15)",
        topics: [
          "Next.js 14 App Router, Server Components & TypeScript",
          "PostgreSQL with Prisma ORM & Tailwind CSS with shadcn/ui",
          "AI-assisted coding with Cursor IDE, GitHub Copilot & v0",
        ],
      },
      {
        module: "Module 5: MLOps, Docker & Cloud Deployment (Weeks 16-19)",
        topics: [
          "Containerization with Docker & docker-compose",
          "FastAPI REST microservices & asynchronous endpoints",
          "Deploying on Vercel, AWS (EC2/Lambda), GCP & model monitoring",
        ],
      },
      {
        module: "Module 6: Domain Specialization & Capstone (Weeks 20-24)",
        topics: [
          "Choose your domain: Healthcare, E-commerce, Banking, or Education",
          "Building end-to-end industry solutions with real datasets",
          "Capstone project & portfolio review with senior AI leads",
        ],
      },
    ],
    projects: [
      {
        name: "Enterprise RAG System with Citations",
        description: "Build a production RAG system that ingests company PDFs, indexes them into Pinecone, and answers queries with verified page citations.",
        technologies: ["LangChain", "Pinecone", "GPT-4", "FastAPI", "Next.js"],
      },
      {
        name: "Fine-Tuned Open Source Model",
        description: "Fine-tune a Llama 3 model on a domain-specific dataset using QLoRA and deploy it as a private microservice.",
        technologies: ["Llama 3", "LoRA", "Hugging Face", "PyTorch"],
      },
      {
        name: "AI-Powered Full Stack SaaS Platform",
        description: "Build a complete SaaS web app with authentication, Stripe subscription payments, Next.js frontend, and AI capabilities.",
        technologies: ["Next.js 14", "Prisma", "PostgreSQL", "Stripe", "OpenAI API"],
      },
    ],
    certifications: [
      "AWS Certified Machine Learning",
      "LangChain Certified Developer",
      "Google Cloud AI Engineer",
    ],
    careerOpportunities: [
      "AI Engineer (₹8 - 25 LPA)",
      "LLM Engineer (₹12 - 30 LPA)",
      "ML Engineer (₹10 - 28 LPA)",
      "AI Solutions Architect (₹15 - 35 LPA)",
    ],
    toolsYouWillLearn: [
      "Python", "TypeScript", "Next.js 14", "React", "LangChain",
      "Pinecone", "ChromaDB", "FastAPI", "Docker", "AWS",
      "Cursor", "GitHub Copilot", "Prisma", "PostgreSQL",
    ],
    batchSchedule: {
      startDate: "1st of every month",
      duration: "24 Weeks (6 Months)",
      timings: "Weekdays: 7-9 PM IST | Weekends: 10 AM - 1 PM IST",
    },
    instructors: ["Shaik Asgar", "Mohd Abdul Khadar", "Industry Mentors"],
    color: "255,107,53",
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
    provider: "NeoMinds TechHub",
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
        title={`${course.title} | ${course.duration} | NeoMinds TechHub`}
        description={`${course.description.slice(0, 120)}. ${course.duration}. Hands-on training with real projects. Book a free demo and start your AI journey today!`}
        keywords={`${course.title}, hands-on AI training, real client projects, ${course.domain} AI course, AI training Hyderabad, ${course.certifications.join(", ")}`}
        url={`/courses/${course.slug}`}
        structuredData={[courseSchema, breadcrumbSchema]}
      />
    <div className="min-h-screen bg-transparent pt-24 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16">
        <Breadcrumb items={[
          { label: "Courses", href: "/courses" },
          { label: course.title, href: `/courses/${course.slug}` }
        ]} />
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
                  <a href="https://docs.google.com/forms/d/e/1FAIpQLScEhR0UH4QBYOWjG8ADyqwzv10Hq1ud6f92DGhT_3Wws-uHUA/viewform?usp=dialog" target="_blank" rel="noopener noreferrer">Book Free Demo</a>
                </Button>
                <AskAIButton 
                  variant="outline" 
                  size="lg"
                  courseName={course.title}
                />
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
            <CardTitle className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347] flex items-center gap-2">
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

        <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] lg:grid-cols-3 gap-8 mb-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Who Should Enroll */}
            <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347] flex items-center gap-2">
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

            {/* Curriculum Roadmap */}
            <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347] flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-[#FF6B35]" />
                      Detailed Course Training Roadmap
                    </CardTitle>
                    <CardDescription className="text-white/60 text-xs sm:text-sm mt-1">
                      Step-by-step curriculum schedule designed for hands-on application and industry readiness
                    </CardDescription>
                  </div>
                  <Badge className="bg-[#FF6B35]/20 text-[#FF6B35] border-[#FF6B35]/40 font-bold hidden sm:inline-flex">
                    Concept to Code
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {course.curriculum.map((module, index) => (
                    <div
                      key={index}
                      className="p-5 sm:p-6 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md relative overflow-hidden group hover:border-[#FF6B35]/50 transition-all duration-300 shadow-xl"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-[#FF6B35]/20 border border-[#FF6B35]/40 text-[#FF6B35] font-black text-sm shadow-md">
                          {index + 1}
                        </span>
                        <h4 className="text-base sm:text-lg font-bold text-white tracking-tight">
                          {module.module}
                        </h4>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                        {module.topics.map((topic, topicIndex) => (
                          <div
                            key={topicIndex}
                            className="text-white/85 flex items-start gap-2.5 text-xs sm:text-sm bg-white/[0.03] p-3 rounded-xl border border-white/5 hover:border-white/20 transition-all"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#FF6B35] flex-shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{topic}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Real Projects */}
            <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347] flex items-center gap-2">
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
                <CardTitle className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347] flex items-center gap-2">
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
                <CardTitle className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B35] via-[#FF8C42] to-[#FFB347] flex items-center gap-2">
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
                    <span className="font-bold text-[#FF6B35]">Build 200% Skills</span> — Our focus on skill-building speaks for itself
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
                <div className="space-y-3">
                  <Button
                    size="lg"
                    asChild
                    className="w-full bg-[#FF6B35] text-white hover:bg-[#FF8C42] font-semibold shadow-[0_0_20px_rgba(255,107,53,0.4)]"
                  >
                    <a href="https://docs.google.com/forms/d/e/1FAIpQLScEhR0UH4QBYOWjG8ADyqwzv10Hq1ud6f92DGhT_3Wws-uHUA/viewform?usp=dialog" target="_blank" rel="noopener noreferrer">
                      Book Free Demo →
                    </a>
                  </Button>
                  <div className="flex justify-center">
                    <AskAIButton 
                      variant="outline" 
                      size="default"
                      courseName={course.title}
                      className="w-full"
                    />
                  </div>
                </div>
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
        <div className="mt-12 relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent px-6 py-10 sm:px-10 sm:py-12 md:px-16 md:py-16 lg:px-20 lg:py-20 backdrop-blur-md">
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
                <a href="https://docs.google.com/forms/d/e/1FAIpQLScEhR0UH4QBYOWjG8ADyqwzv10Hq1ud6f92DGhT_3Wws-uHUA/viewform?usp=dialog" target="_blank" rel="noopener noreferrer">Book Free Demo</a>
              </Button>
              <AskAIButton 
                variant="outline" 
                size="lg"
                courseName={course.title}
              />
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
