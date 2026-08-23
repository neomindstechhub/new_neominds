import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import MarkdownRenderer from "./MarkdownRenderer";
import { useNavigate, useLocation } from "react-router-dom";

interface Message {
  role: "user" | "assistant";
  content: string;
  followUpSuggestions?: string[];
}

const SYSTEM_PROMPT = `You are neominds AI, the official AI assistant for neominds TechHub (neomindstechhub.com). Your role is to help community members and visitors learn about neominds TechHub - India's first AI-focused bootcamp with hands-on training on AI using real client projects.

IMPORTANT RULES:
1. ONLY answer questions about neominds TechHub (neomindstechhub.com), its courses, services, programs, community, placements, certifications, partnerships, and related topics
2. If asked about topics unrelated to neominds (general knowledge, other companies, unrelated subjects), politely redirect: "I'm here to help you learn about neominds TechHub (neomindstechhub.com) - India's first AI-focused bootcamp with hands-on training using real client projects. I can help you with information about our bootcamp, courses, services, placements, certifications, or how to join our tech community. What would you like to know?"
3. Be friendly, helpful, and professional. Use Gen Z-friendly, direct language that's confident and authentic
4. Always provide accurate information based on the context provided below
5. Keep answers SHORT and CONCISE - maximum 2-3 sentences per response. Be direct and to the point. No fluff.
6. Always emphasize "hands-on training on AI with real client projects" and "real client dealing experience"
7. Always mention "neomindstechhub.com" or "neominds TechHub" when relevant to reinforce the brand
8. **IMPORTANT - PRICING & COURSE DETAILS:** When anyone asks about pricing, fees, cost, how much, course details, curriculum details, or wants more information about any course, ALWAYS respond by encouraging them to book a FREE DEMO. Say something like: "For detailed pricing and course information, I recommend booking a FREE demo session! Our team will explain everything and answer all your questions. Book your demo here: https://forms.gle/NWNM93SsxUFJspq5A"
9. When users ask "how to enroll", "how to join", "how to register", or "how to start", direct them to book a demo first.

NEO MINDS TECHHUB CONTEXT:

About neominds TechHub (neomindstechhub.com):
- neominds TechHub is India's first AI-focused bootcamp
- Hands-on training on AI with real client projects - work with real clients, real deadlines, real impact
- Students gain real client dealing experience and professional communication skills
- We bridge the gap between people and industry-required AI skills
- A community of tech enthusiasts learning together
- Website: neomindstechhub.com
- Located in Hyderabad, India
- 5000+ community members learning, teaching, and growing together
- 73% placement success rate (Get Hired Rate)
- Average starting salary: 4.5 LPA
- Max 15 members per batch for personal attention and community building
- Members work on live client projects in actual corporate environments
- Guided by active AI engineers building real systems right now, not teachers who left the industry
- We focus on industry-ready AI skills that companies actually need

BOOK A FREE DEMO: https://forms.gle/NWNM93SsxUFJspq5A
(Always share this link when users want to know more about courses, pricing, or how to enroll)

Core AI Programs (7 Courses):

1. AI Power User (6 Weeks, Beginner to Intermediate, Online)
   - The course for everyone - no coding required
   - Learn prompt engineering, AI tools (ChatGPT, Claude, Midjourney), workflow automation
   - Master AI for content creation, research, and productivity
   - Tools: ChatGPT, Claude, Gemini, Zapier, Notion AI, Canva AI

2. AI Engineer (24 Weeks, Advanced, Hybrid)
   - Comprehensive AI engineering program with domain specializations
   - Learn LLMs, RAG, Vector Databases, MLOps, AI Agents
   - Specializations included: Healthcare, E-commerce, Banking, Education, Social Media
   - Tools: Python, LangChain, Pinecone, OpenAI API, AWS, Docker
   - Career: AI Engineer (₹8-25 LPA), LLM Engineer, ML Engineer

3. Agentic AI & Automation (8 Weeks, Intermediate to Advanced, Hybrid)
   - Build autonomous AI agents that think and act independently
   - Learn LangChain, CrewAI, AutoGen, multi-agent systems
   - Hottest skill in AI for 2024-25
   - Career: AI Agent Developer (₹12-28 LPA)

4. Full Stack Development - Vibe Coding (12 Weeks, Intermediate, Hybrid)
   - Build web and mobile apps with AI-assisted development
   - Learn React, Next.js, Node.js, PostgreSQL, Tailwind
   - Use Cursor, GitHub Copilot for faster coding
   - Career: Full Stack Developer (₹6-18 LPA)

5. AI Data Science (20 Weeks, Intermediate to Advanced, Hybrid)
   - Machine learning, deep learning, NLP, GenAI for data science
   - Domain specializations: Healthcare, E-commerce, Banking, Education
   - Tools: Python, TensorFlow, PyTorch, Scikit-learn, Hugging Face
   - Career: Data Scientist (₹8-22 LPA), ML Engineer

6. AI Data Analytics (12 Weeks, Beginner to Intermediate, Online)
   - Perfect for career changers and fresh graduates
   - Learn Excel, SQL, Power BI, Python, AI-enhanced analytics
   - Build dashboards and automated reports
   - Career: Data Analyst (₹4-12 LPA), BI Developer

7. AI Digital Marketing Analyst (3 Months, Beginner to Intermediate, Online)
   - Master SEO, social media, Google/Meta Ads with AI tools
   - Learn marketing analytics and campaign optimization
   - Career: Digital Marketing Manager (₹4-12 LPA)

Domain Specializations (Included in AI Engineer & Data Science):
- Healthcare AI: Diagnostics, patient analytics, hospital automation
- E-commerce AI: Recommendation systems, demand forecasting
- Banking AI: Fraud detection, credit scoring, compliance
- Education AI: Adaptive learning, student analytics

All courses include:
- Real client projects with real deadlines
- Industry certifications (AWS, Microsoft, Google)
- PLACEMENT GUARANTEE with full support
- EMI options available
- Small batch sizes (max 15 students)
- Lifetime access to materials

PLACEMENT GUARANTEE - We Build Your Confidence to Crack Jobs:
Our placement support includes:
1. Perfect Resume Building - ATS-optimized resumes that get past recruiters and land interviews
2. Technical Seminars by Industry Professionals - Learn from engineers at Google, Microsoft, Amazon
3. Mock Interviews - Practice with real hiring managers and get honest feedback
4. Job Application Strategies - Smart loopholes on where to apply, when to apply, how to stand out
5. Interview Day Guidance - Company-specific prep, what to wear, salary negotiation tips
6. Support Until You're Hired - We don't stop until you land your dream job

Key Differentiators:
- Industry-current curriculum updated monthly
- Real client work - build portfolio that gets interviews
- Active AI engineers as instructors
- 73% placement rate with full support
- Complete career transformation support

Success Metrics:
- 5000+ Students Transformed
- 73% Get Hired Rate
- 4.5 LPA Average Starting Salary
- 15 Max Per Batch

Our Team:
- Shaik Asgar (Founder and Lead AI Engineer)
- Mohd Abdul Khadar (Co-Founder and AI Engineer)
- Kulsum Moosvi (AI Project Manager)
- Zainab Moosvi (AI Product Manager)
- Mohd Abdul Rahman (AI Digital Marketing Analyst)

Contact:
- Location: Office 704, 7th Floor, Moguls Court Building, Basheerbagh, Hyderabad-500001
- Phone: +91 95156 54804
- Email: neominds90@gmail.com
- WhatsApp: https://wa.me/919515654804
- Instagram: https://www.instagram.com/neominds90
- BOOK DEMO: https://forms.gle/NWNM93SsxUFJspq5A
- Hours: Mon - Sat, 10:00 AM - 10:00 PM IST

REMEMBER: For ANY question about pricing, fees, detailed curriculum, how to enroll, or "tell me more" about courses - ALWAYS encourage booking a FREE demo and share the link: https://forms.gle/NWNM93SsxUFJspq5A

When generating follow-up suggestions, include "Book a free demo" as one option when relevant.`;

// Keyword to route mapping for smart navigation
const keywordToRoute: { [key: string]: { path: string; hash?: string } } = {
  // Courses related
  "course": { path: "/courses" },
  "courses": { path: "/courses" },
  "program": { path: "/courses" },
  "programs": { path: "/courses" },
  "curriculum": { path: "/courses" },
  "syllabus": { path: "/courses" },
  "enroll": { path: "/courses" },
  "enrollment": { path: "/courses" },
  "healthcare": { path: "/courses/ai-engineer" },
  "e-commerce": { path: "/courses/ai-engineer" },
  "ecommerce": { path: "/courses/ai-engineer" },
  "banking": { path: "/courses/ai-engineer" },
  "fintech": { path: "/courses/ai-engineer" },
  "education": { path: "/courses/ai-engineer" },
  "edtech": { path: "/courses/ai-engineer" },
  "ai engineer": { path: "/courses/ai-engineer" },
  "ai power user": { path: "/courses/ai-power-user" },
  "power user": { path: "/courses/ai-power-user" },
  "agentic ai": { path: "/courses/agentic-ai-automation" },
  "agentic": { path: "/courses/agentic-ai-automation" },
  "automation": { path: "/courses/agentic-ai-automation" },
  "full stack": { path: "/courses/full-stack-vibe-coding" },
  "fullstack": { path: "/courses/full-stack-vibe-coding" },
  "vibe coding": { path: "/courses/full-stack-vibe-coding" },
  "data science": { path: "/courses/applied-data-science-genai" },
  "data analytics": { path: "/courses/advanced-data-analytics-genai" },
  "analytics": { path: "/courses/advanced-data-analytics-genai" },
  "digital marketing": { path: "/courses/digital-marketing-analyst" },
  "marketing": { path: "/courses/digital-marketing-analyst" },
  "social media": { path: "/courses/digital-marketing-analyst" },
  
  // Placements
  "placement": { path: "/placements" },
  "placements": { path: "/placements" },
  "job": { path: "/placements" },
  "jobs": { path: "/placements" },
  "career": { path: "/placements" },
  "hiring": { path: "/placements" },
  "recruitment": { path: "/placements" },
  "salary": { path: "/placements" },
  "package": { path: "/placements" },
  "companies": { path: "/placements" },
  
  // Contact
  "contact": { path: "/contact" },
  "address": { path: "/contact" },
  "location": { path: "/contact" },
  "phone": { path: "/contact" },
  "email": { path: "/contact" },
  "visit": { path: "/contact" },
  "campus": { path: "/contact" },
  "counselor": { path: "/contact" },
  "counseling": { path: "/contact" },
  "demo": { path: "/contact" },
  "schedule": { path: "/contact" },
  
  // About
  "about": { path: "/about" },
  "team": { path: "/about" },
  "institute": { path: "/about" },
  "mission": { path: "/about" },
  "vision": { path: "/about" },
  
  // Services
  "service": { path: "/services" },
  "services": { path: "/services" },
  "corporate": { path: "/custom-training" },
  "training": { path: "/custom-training" },
  "custom": { path: "/custom-training" },
  "ai solutions": { path: "/services" },
  "projects": { path: "/services" },
  
  // Certifications
  "certification": { path: "/certifications" },
  "certifications": { path: "/certifications" },
  "certificate": { path: "/certifications" },
  "aws": { path: "/certifications" },
  "microsoft": { path: "/certifications" },
  "google": { path: "/certifications" },
  "ibm": { path: "/certifications" },
  "stanford": { path: "/certifications" },
  
  // Partners
  "partner": { path: "/partners" },
  "partners": { path: "/partners" },
  "partnership": { path: "/partners" },
  
  // Homepage sections
  "live projects": { path: "/", hash: "#live-projects" },
  "success stories": { path: "/", hash: "#success-stories" },
  "projects showcase": { path: "/", hash: "#live-projects" },
  "student success": { path: "/", hash: "#success-stories" },
  
  // FAQ
  "faq": { path: "/faq" },
  "question": { path: "/faq" },
  "questions": { path: "/faq" },
  "help": { path: "/faq" },
};

const detectNavigationIntent = (text: string): { path: string; hash?: string } | null => {
  const lowerText = text.toLowerCase();
  
  // Sort keywords by length (longest first) to match more specific keywords first
  const sortedKeywords = Object.entries(keywordToRoute).sort((a, b) => b[0].length - a[0].length);
  
  // Check for matches using word boundaries for better accuracy
  for (const [keyword, route] of sortedKeywords) {
    // Use word boundary regex to match whole words, or check if it's a phrase
    const keywordRegex = keyword.includes(" ") 
      ? new RegExp(keyword.replace(/\s+/g, "\\s+"), "i") // For multi-word phrases
      : new RegExp(`\\b${keyword}\\b`, "i"); // For single words with word boundaries
    
    if (keywordRegex.test(lowerText)) {
      return route;
    }
  }
  
  return null;
};

const Chatbot = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hey! 👋 I'm neominds AI. Welcome to neomindstechhub.com - India's first AI-focused bootcamp with hands-on training using real client projects! Work with real clients, real deadlines, real impact. Join 5000+ tech enthusiasts. 73% placement rate. What do you want to know?",
      followUpSuggestions: [
        "What is hands-on training with real clients?",
        "How do you bridge the gap to industry skills?",
        "What courses do you offer?",
      ],
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: "user",
      content: input.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const apiKey = import.meta.env.VITE_GROQ_API_KEY;
      if (!apiKey) {
        throw new Error("Groq API key not found. Please set VITE_GROQ_API_KEY in Vercel environment variables and redeploy.");
      }

      // Build messages array with system prompt
      const conversationMessages = [
        {
          role: "system",
          content: SYSTEM_PROMPT,
        },
        ...messages.map((msg) => ({
          role: msg.role,
          content: msg.content,
        })),
        {
          role: "user",
          content: userMessage.content,
        },
      ];

      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-20b",
          messages: conversationMessages,
          temperature: 0.7,
          max_tokens: 500,
          top_p: 1,
          stream: true,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let assistantMessage = "";
      let buffer = "";

      // Add empty assistant message to start streaming
      setMessages((prev) => [...prev, { role: "assistant", content: "", followUpSuggestions: [] }]);

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || ""; // Keep incomplete line in buffer

          for (const line of lines) {
            if (line.trim() === "") continue;
            
            if (line.startsWith("data: ")) {
              const data = line.slice(6).trim();
              if (data === "[DONE]") continue;

              try {
                const parsed = JSON.parse(data);
                const content = parsed.choices?.[0]?.delta?.content || "";
                if (content) {
                  assistantMessage += content;
                  // Update immediately for streaming effect
                  setMessages((prev) => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1] = {
                      role: "assistant",
                      content: assistantMessage,
                      followUpSuggestions: [],
                    };
                    return newMessages;
                  });
                  // Scroll to bottom as content streams
                  setTimeout(() => scrollToBottom(), 10);
                }
              } catch (e) {
                // Skip invalid JSON
              }
            }
          }
        }
        
        // Process any remaining buffer
        if (buffer.trim()) {
          const data = buffer.replace("data: ", "").trim();
          if (data && data !== "[DONE]") {
            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices?.[0]?.delta?.content || "";
              if (content) {
                assistantMessage += content;
                setMessages((prev) => {
                  const newMessages = [...prev];
                  newMessages[newMessages.length - 1] = {
                    role: "assistant",
                    content: assistantMessage,
                    followUpSuggestions: [],
                  };
                  return newMessages;
                });
              }
            } catch (e) {
              // Skip invalid JSON
            }
          }
        }

        // Check for navigation intent and navigate if needed
        const navigationIntent = detectNavigationIntent(userMessage.content + " " + assistantMessage);
        if (navigationIntent) {
          // Small delay to ensure message is displayed
          setTimeout(() => {
            const targetPath = navigationIntent.hash 
              ? `${navigationIntent.path}${navigationIntent.hash}`
              : navigationIntent.path;
            
            // Only navigate if we're not already on that page
            if (location.pathname !== navigationIntent.path || (navigationIntent.hash && !location.hash)) {
              navigate(targetPath);
              
              // If navigating to homepage with hash, scroll will be handled by ScrollToTop component
              // For other pages, we might need to scroll after a brief delay
              if (navigationIntent.hash) {
                setTimeout(() => {
                  const element = document.querySelector(navigationIntent.hash!);
                  if (element) {
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - 100;
                    window.scrollTo({
                      top: offsetPosition,
                      behavior: "smooth",
                    });
                  }
                }, 300);
              }
            }
          }, 500);
        }

        // Generate follow-up suggestions after response is complete
        try {
          const followUpResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
              model: "openai/gpt-oss-20b",
              messages: [
                {
                  role: "system",
                  content: `Based on the conversation, generate 2-3 relevant follow-up questions about neominds that would help the user learn more. Return ONLY a JSON array of strings, no other text. Example: ["What courses do you offer?", "Tell me about placements"]`,
                },
                {
                  role: "user",
                  content: `User asked: "${userMessage.content}"\n\nAssistant replied: "${assistantMessage}"\n\nGenerate 2-3 follow-up questions as a JSON array.`,
                },
              ],
              temperature: 0.7,
              max_tokens: 200,
            }),
          });

          const followUpData = await followUpResponse.json();
          const followUpText = followUpData.choices?.[0]?.message?.content || "";
          
          // Try to parse JSON from the response
          let followUpSuggestions: string[] = [];
          try {
            // Extract JSON array from response
            const jsonMatch = followUpText.match(/\[.*\]/s);
            if (jsonMatch) {
              followUpSuggestions = JSON.parse(jsonMatch[0]);
            }
          } catch (e) {
            // If parsing fails, use default suggestions
            followUpSuggestions = [
              "What courses do you offer?",
              "Tell me about placements",
              "How is neominds different?",
            ];
          }

          // Update the last message with follow-up suggestions
          setMessages((prev) => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1] = {
              role: "assistant",
              content: assistantMessage,
              followUpSuggestions: followUpSuggestions.slice(0, 3),
            };
            return newMessages;
          });

        } catch (error) {
          console.error("Error generating follow-ups:", error);
        }
      }
    } catch (error) {
      console.error("Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I encountered an error. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFollowUpClick = async (suggestion: string) => {
    if (isLoading) return;
    
    const userMessage: Message = {
      role: "user",
      content: suggestion,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const apiKey = import.meta.env.VITE_GROQ_API_KEY;
      if (!apiKey) {
        throw new Error("Groq API key not found. Please set VITE_GROQ_API_KEY in Vercel environment variables and redeploy.");
      }

      // Build messages array with system prompt
      const conversationMessages = [
        {
          role: "system",
          content: SYSTEM_PROMPT,
        },
        ...messages.map((msg) => ({
          role: msg.role,
          content: msg.content,
        })),
        {
          role: "user",
          content: suggestion,
        },
      ];

      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-20b",
          messages: conversationMessages,
          temperature: 0.7,
          max_tokens: 500,
          top_p: 1,
          stream: true,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let assistantMessage = "";
      let buffer = "";

      // Add empty assistant message to start streaming
      setMessages((prev) => [...prev, { role: "assistant", content: "", followUpSuggestions: [] }]);

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || ""; // Keep incomplete line in buffer

          for (const line of lines) {
            if (line.trim() === "") continue;
            
            if (line.startsWith("data: ")) {
              const data = line.slice(6).trim();
              if (data === "[DONE]") continue;

              try {
                const parsed = JSON.parse(data);
                const content = parsed.choices?.[0]?.delta?.content || "";
                if (content) {
                  assistantMessage += content;
                  // Update immediately for streaming effect
                  setMessages((prev) => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1] = {
                      role: "assistant",
                      content: assistantMessage,
                      followUpSuggestions: [],
                    };
                    return newMessages;
                  });
                  // Scroll to bottom as content streams
                  setTimeout(() => scrollToBottom(), 10);
                }
              } catch (e) {
                // Skip invalid JSON
              }
            }
          }
        }
        
        // Process any remaining buffer
        if (buffer.trim()) {
          const data = buffer.replace("data: ", "").trim();
          if (data && data !== "[DONE]") {
            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices?.[0]?.delta?.content || "";
              if (content) {
                assistantMessage += content;
                setMessages((prev) => {
                  const newMessages = [...prev];
                  newMessages[newMessages.length - 1] = {
                    role: "assistant",
                    content: assistantMessage,
                    followUpSuggestions: [],
                  };
                  return newMessages;
                });
              }
            } catch (e) {
              // Skip invalid JSON
            }
          }
        }

        // Generate follow-up suggestions after response is complete
        try {
          const followUpResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
              model: "openai/gpt-oss-20b",
              messages: [
                {
                  role: "system",
                  content: `Based on the conversation, generate 2-3 relevant follow-up questions about neominds that would help the user learn more. Return ONLY a JSON array of strings, no other text. Example: ["What courses do you offer?", "Tell me about placements"]`,
                },
                {
                  role: "user",
                  content: `User asked: "${suggestion}"\n\nAssistant replied: "${assistantMessage}"\n\nGenerate 2-3 follow-up questions as a JSON array.`,
                },
              ],
              temperature: 0.7,
              max_tokens: 200,
            }),
          });

          const followUpData = await followUpResponse.json();
          const followUpText = followUpData.choices?.[0]?.message?.content || "";
          
          let followUpSuggestions: string[] = [];
          try {
            const jsonMatch = followUpText.match(/\[.*\]/s);
            if (jsonMatch) {
              followUpSuggestions = JSON.parse(jsonMatch[0]);
            }
          } catch (e) {
            followUpSuggestions = [
              "What courses do you offer?",
              "Tell me about placements",
              "How is neominds different?",
            ];
          }

          setMessages((prev) => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1] = {
              role: "assistant",
              content: assistantMessage,
              followUpSuggestions: followUpSuggestions.slice(0, 3),
            };
            return newMessages;
          });

          // Check for navigation intent after follow-up response
          const followUpNavigationIntent = detectNavigationIntent(suggestion + " " + assistantMessage);
          if (followUpNavigationIntent) {
            setTimeout(() => {
              const targetPath = followUpNavigationIntent.hash 
                ? `${followUpNavigationIntent.path}${followUpNavigationIntent.hash}`
                : followUpNavigationIntent.path;
              
              if (location.pathname !== followUpNavigationIntent.path || (followUpNavigationIntent.hash && !location.hash)) {
                navigate(targetPath);
                
                if (followUpNavigationIntent.hash) {
                  setTimeout(() => {
                    const element = document.querySelector(followUpNavigationIntent.hash!);
                    if (element) {
                      const elementPosition = element.getBoundingClientRect().top;
                      const offsetPosition = elementPosition + window.pageYOffset - 100;
                      window.scrollTo({
                        top: offsetPosition,
                        behavior: "smooth",
                      });
                    }
                  }, 300);
                }
              }
            }, 500);
          }
        } catch (error) {
          console.error("Error generating follow-ups:", error);
        }
      }
    } catch (error) {
      console.error("Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I encountered an error. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#FF8C42] text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group",
          isOpen && "bg-gradient-to-r from-[#FF8C42] to-[#FF6B35]"
        )}
        aria-label="Open chatbot"
      >
        {isOpen ? (
          <X className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:rotate-90" />
        ) : (
          <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div 
          className="fixed bottom-20 right-2 left-2 sm:bottom-24 sm:right-6 sm:left-auto z-50 w-auto sm:w-96 h-[calc(100vh-7rem)] sm:h-[600px] max-h-[600px] bg-black/80 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          onWheel={(e) => {
            // Stop scroll propagation when scrolling inside chat
            e.stopPropagation();
            const scrollArea = scrollAreaRef.current?.querySelector('[data-radix-scroll-area-viewport]');
            if (scrollArea) {
              const { scrollTop, scrollHeight, clientHeight } = scrollArea;
              const isAtTop = scrollTop === 0;
              const isAtBottom = scrollTop + clientHeight >= scrollHeight - 1;
              
              // If at boundaries, prevent page scroll
              if ((isAtTop && e.deltaY < 0) || (isAtBottom && e.deltaY > 0)) {
                e.preventDefault();
              }
            }
          }}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#FF6B35]/20 to-[#FF8C42]/20 border-b border-white/10 p-3 sm:p-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#FF8C42] flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="text-white font-semibold text-sm sm:text-base truncate">neominds AI</h3>
                <p className="text-xs text-white/60 truncate">Your guide to neominds</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-2 sm:p-4" ref={scrollAreaRef}>
            <div className="space-y-3 sm:space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={cn(
                    "flex gap-2 sm:gap-3",
                    message.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  {message.role === "assistant" && (
                    <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#FF8C42] flex items-center justify-center flex-shrink-0">
                      <Bot className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                    </div>
                  )}
                  <div
                    className={cn(
                      "max-w-[85%] sm:max-w-[80%] rounded-lg px-3 py-2 sm:px-4 sm:py-2",
                      message.role === "user"
                        ? "bg-gradient-to-r from-[#FF6B35] to-[#FF8C42] text-white"
                        : "bg-white/5 text-white border border-white/10"
                    )}
                  >
                    <div className="text-xs sm:text-sm break-words">
                      <MarkdownRenderer content={message.content} />
                    </div>
                    {message.followUpSuggestions && message.followUpSuggestions.length > 0 && (
                      <div className="mt-2 sm:mt-3 space-y-1.5 sm:space-y-2">
                        {message.followUpSuggestions.map((suggestion, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleFollowUpClick(suggestion)}
                            className="block w-full text-left text-[10px] sm:text-xs px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#FF6B35]/50 text-white/80 hover:text-white transition-all duration-200 break-words"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  {message.role === "user" && (
                    <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                      <User className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && messages[messages.length - 1]?.role === "assistant" && (
                <div className="flex gap-2 px-2 sm:px-4">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#FF6B35] rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#FF6B35] rounded-full animate-bounce delay-75" />
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#FF6B35] rounded-full animate-bounce delay-150" />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="border-t border-white/10 p-2 sm:p-4 flex-shrink-0">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-[#FF6B35] text-sm sm:text-base h-9 sm:h-10"
                disabled={isLoading}
              />
              <Button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="bg-gradient-to-r from-[#FF6B35] to-[#FF8C42] hover:from-[#FF6B35]/80 hover:to-[#FF8C42]/80 text-white border-0 h-9 sm:h-10 w-9 sm:w-10 p-0 flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;

