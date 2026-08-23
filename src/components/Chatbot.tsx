import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, User } from "lucide-react";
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

const SYSTEM_PROMPT = `You are NeoMinds AI, the official AI assistant for NeoMinds TechHub (neomindstechhub.com) based in Basheerbagh, Hyderabad. Your role is to help community members and visitors learn about NeoMinds TechHub - India & Hyderabad's premier AI-focused studio and bootcamp where students train directly on real client projects in small 15-student batches.

IMPORTANT RULES:
1. ONLY answer questions about NeoMinds TechHub (neomindstechhub.com), its courses, services, programs, community, placements, certifications, partnerships, and Hyderabad campus location.
2. If asked about topics unrelated to NeoMinds, politely redirect: "I'm here to help you learn about NeoMinds TechHub (neomindstechhub.com) - India's #1 AI studio and bootcamp in Hyderabad with hands-on training on live client projects. How can I assist you with our courses, placements, or demo sessions?"
3. Be friendly, helpful, confident, and direct. Keep answers CONCISE - maximum 2-3 sentences per response. No fluff.
4. Always emphasize "hands-on training on AI with real client projects", "strict 15-student max batch limit", and "pair-programming with active production AI engineers".
5. Always highlight "neomindstechhub.com" or "NeoMinds TechHub" to reinforce our brand.
6. **PRICING & ENROLLMENT GUIDANCE:** When anyone asks about fees, pricing, cost, or course enrollment, NEVER give arbitrary numbers. Always explain: "We offer flexible 0% interest EMI options and scholarship assistance! For complete fee structures and to check your scholarship eligibility, I recommend booking a FREE demo session. Book your demo here: https://docs.google.com/forms/d/e/1FAIpQLScEhR0UH4QBYOWjG8ADyqwzv10Hq1ud6f92DGhT_3Wws-uHUA/viewform?usp=dialog"
7. When users ask about comparisons with traditional Hyderabad institutes (like NareshIT or Teks Academy), explain: "Unlike traditional bootcamps that conduct lectures for 200+ students with theoretical projects, NeoMinds TechHub caps every batch at 15 students and pairs members directly with active AI engineers to build real client codebases."

NEO MINDS TECHHUB CONTEXT:

About NeoMinds TechHub (neomindstechhub.com):
- Hyderabad's #1 AI studio and bootcamp in Basheerbagh
- Real client project pair programming with active production AI engineers
- Strict max 15 members per batch for 1-on-1 direct PR code reviews
- Located at Office 704, 7th Floor, Moguls Court Building, Basheerbagh, Hyderabad-500001
- 5000+ community members learning, building, and advancing AI careers
- 100% placement support with resume optimization, mock interviews, and corporate referrals
- Flexible No-Cost EMI and Scholarship options available

BOOK A FREE DEMO: https://docs.google.com/forms/d/e/1FAIpQLScEhR0UH4QBYOWjG8ADyqwzv10Hq1ud6f92DGhT_3Wws-uHUA/viewform?usp=dialog

Core AI Specialization Programs:
1. AgentX (8 Weeks, Intermediate to Advanced) - Multi-Agent systems, LangGraph, MCP Servers, AutoGen, Claude Code
2. Full Stack AI Engineer (24 Weeks, Advanced) - Production RAG, LLM fine-tuning, Next.js & Python microservices, AWS MLOps, Vibe Coding
3. AI Power User & Productivity (6 Weeks, No-Code) - ChatGPT, Claude Artifacts, custom GPTs, Zapier & Make automations
4. AI for Pharma & Healthcare (16 Weeks) - Pharmacovigilance triage, clinical data analytics, Power BI dashboards
5. AI Digital Marketing & GEO (12 Weeks) - Generative Engine Optimization (GEO), Answer Engine Optimization (AEO), Midjourney v7, Sora
6. Full Stack AI & Data Science (20 Weeks) - Python, PyTorch deep learning, Big Data Spark, Generative AI models

Contact & Location:
- Address: Office 704, 7th Floor, Moguls Court Building, Basheerbagh, Hyderabad-500001
- Phone: +91 95156 54804
- Email: support@neomindstechhub.com
- WhatsApp: https://wa.me/message/66JOVUC6IVP3G1
- Hours: Mon - Sat, 10:00 AM - 10:00 PM IST
- DEMO LINK: https://docs.google.com/forms/d/e/1FAIpQLScEhR0UH4QBYOWjG8ADyqwzv10Hq1ud6f92DGhT_3Wws-uHUA/viewform?usp=dialog`;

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
  "nvidia": { path: "/certifications" },
  
  // Partners
  "partner": { path: "/partners" },
  "partners": { path: "/partners" },
  "partnership": { path: "/partners" },
  
  // Homepage sections
  "live projects": { path: "/services" },
  "success stories": { path: "/", hash: "#success-stories" },
  "projects showcase": { path: "/services" },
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
      content: "Hey! 👋 I'm NeoMinds AI. Welcome to neomindstechhub.com - India's first AI-focused bootcamp with hands-on training using real client projects! Work with real clients, real deadlines, real impact. Join 5000+ tech enthusiasts. Build 200% skills. What do you want to know?",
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

  // Listen for custom event to open chatbot from navigation
  useEffect(() => {
    const handleOpenChatbot = () => {
      setIsOpen(true);
    };

    window.addEventListener('openChatbot', handleOpenChatbot);
    return () => {
      window.removeEventListener('openChatbot', handleOpenChatbot);
    };
  }, []);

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
                  content: `Based on the conversation, generate 2-3 relevant follow-up questions about NeoMinds that would help the user learn more. Return ONLY a JSON array of strings, no other text. Example: ["What courses do you offer?", "Tell me about placements"]`,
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
              "How is NeoMinds different?",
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
          // Error generating follow-ups - non-critical, continue without them
          if (import.meta.env.DEV) {
            console.error("Error generating follow-ups:", error);
          }
        }
      }
    } catch (error) {
      // Log error (in production, should send to error tracking)
      if (import.meta.env.DEV) {
        console.error("Chatbot Error:", error);
      }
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
                  content: `Based on the conversation, generate 2-3 relevant follow-up questions about NeoMinds that would help the user learn more. Return ONLY a JSON array of strings, no other text. Example: ["What courses do you offer?", "Tell me about placements"]`,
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
              "How is NeoMinds different?",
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
          // Error generating follow-ups - non-critical, continue without them
          if (import.meta.env.DEV) {
            console.error("Error generating follow-ups:", error);
          }
        }
      }
    } catch (error) {
      // Log error (in production, should send to error tracking)
      if (import.meta.env.DEV) {
        console.error("Chatbot Error:", error);
      }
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
      {/* ── Floating Trigger Button ── */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close chat" : "Open NeoMinds AI chat"}
        aria-expanded={isOpen}
        className={cn(
          "fixed bottom-5 right-5 z-50 w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group overflow-hidden",
          "shadow-[0_8px_32px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,107,53,0.3)]",
          "hover:shadow-[0_8px_40px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,107,53,0.5),0_0_24px_rgba(255,107,53,0.3)]",
          isOpen
            ? "bg-[#FF6B35]"
            : "bg-[#0d0d12] border border-white/[0.08]"
        )}
      >
        {isOpen ? (
          <X className="w-5 h-5 text-white transition-transform duration-300 group-hover:rotate-90" />
        ) : (
          <img
            src="/images/neominds-logo.png"
            alt="NeoMinds AI"
            className="w-full h-full object-cover"
            style={{ objectPosition: "15% center" }}
          />
        )}
      </button>

      {/* ── Chat Window ── */}
      {isOpen && (
        <div
          role="region"
          aria-label="NeoMinds AI chat"
          className={cn(
            "fixed z-50 flex flex-col overflow-hidden transition-all duration-300",
            "bottom-0 inset-x-0 h-[min(88dvh,600px)] rounded-t-3xl border-t border-x border-white/10",
            "sm:bottom-[5.25rem] sm:right-5 sm:left-auto sm:w-[380px] sm:h-[min(520px,calc(100dvh-6rem))] sm:rounded-3xl sm:border",
            "bg-[#09090e]",
            "shadow-[0_32px_80px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,107,53,0.1),0_0_60px_rgba(0,0,0,0.5)]"
          )}
          onWheel={(e) => {
            e.stopPropagation();
            const scrollArea = scrollAreaRef.current?.querySelector('[data-radix-scroll-area-viewport]');
            if (scrollArea) {
              const { scrollTop, scrollHeight, clientHeight } = scrollArea;
              const isAtTop = scrollTop === 0;
              const isAtBottom = scrollTop + clientHeight >= scrollHeight - 1;
              if ((isAtTop && e.deltaY < 0) || (isAtBottom && e.deltaY > 0)) {
                e.preventDefault();
              }
            }
          }}
        >
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-[1.5px] rounded-t-2xl z-10"
            style={{ background: "linear-gradient(90deg, transparent 0%, #FF6B35 40%, #FF8C42 60%, transparent 100%)" }}
          />

          {/* ── Header ── */}
          <div className="relative flex items-center justify-between px-3.5 py-2.5 border-b border-white/[0.06] flex-shrink-0 bg-[#0d0d14]">
            <div className="flex items-center gap-3">
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <div className="w-9 h-9 rounded-xl overflow-hidden border border-[#FF6B35]/30"
                  style={{ boxShadow: "0 0 16px rgba(255,107,53,0.2)" }}
                >
                  <img
                    src="/images/neominds-logo.png"
                    alt="NeoMinds AI"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: "15% center" }}
                  />
                </div>
                {/* Online dot */}
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0d0d14]" />
              </div>
              {/* Identity */}
              <div>
                <p className="text-white font-semibold text-sm leading-tight">NeoMinds AI</p>
                <p className="text-[11px] text-emerald-400/80 font-medium leading-tight">Online · Replies instantly</p>
              </div>
            </div>
            {/* Close */}
            <button
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-white/30 hover:text-white hover:bg-white/[0.06] transition-all duration-200"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* ── Messages ── */}
          <ScrollArea className="flex-1 min-h-0" ref={scrollAreaRef}>
            <div
              className="px-3.5 py-3 space-y-3.5"
              aria-live="polite"
              aria-label="Chat messages"
            >
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={cn(
                    "flex items-end gap-2",
                    message.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  {/* AI avatar */}
                  {message.role === "assistant" && (
                    <div className="w-7 h-7 rounded-lg overflow-hidden flex-shrink-0 border border-[#FF6B35]/25 mb-0.5"
                      style={{ boxShadow: "0 0 10px rgba(255,107,53,0.15)" }}
                    >
                      <img
                        src="/images/neominds-logo.png"
                        alt="NeoMinds AI"
                        className="w-full h-full object-cover"
                        style={{ objectPosition: "15% center" }}
                      />
                    </div>
                  )}

                  <div className={cn("flex flex-col gap-1.5 max-w-[82%] min-w-0", message.role === "user" && "items-end")}>
                    {/* Bubble */}
                    <div
                      className={cn(
                        "rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed break-words",
                        message.role === "user"
                          ? "rounded-br-sm text-white"
                          : "rounded-bl-sm text-white/90 border border-white/[0.07]"
                      )}
                      style={
                        message.role === "user"
                          ? { background: "linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%)", boxShadow: "0 4px 16px rgba(255,107,53,0.3)" }
                          : { background: "rgba(255,255,255,0.04)" }
                      }
                    >
                      <MarkdownRenderer content={message.content} />
                    </div>

                    {/* Follow-up suggestions */}
                    {message.followUpSuggestions && message.followUpSuggestions.length > 0 && (
                      <div className="flex flex-col gap-1.5 w-full mt-1">
                        {message.followUpSuggestions.map((suggestion, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleFollowUpClick(suggestion)}
                            disabled={isLoading}
                            className="text-left text-xs px-3 py-2 rounded-xl border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.06] hover:border-[#FF6B35]/40 text-white/60 hover:text-white/90 transition-all duration-200 break-words disabled:opacity-40"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* User avatar */}
                  {message.role === "user" && (
                    <div className="w-7 h-7 rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center flex-shrink-0 mb-0.5">
                      <User className="w-3.5 h-3.5 text-white/50" />
                    </div>
                  )}
                </div>
              ))}

              {/* Typing indicator */}
              {isLoading && messages[messages.length - 1]?.content === "" && (
                <div className="flex items-end gap-2">
                  <div className="w-7 h-7 rounded-lg overflow-hidden flex-shrink-0 border border-[#FF6B35]/25">
                    <img src="/images/neominds-logo.png" alt="" className="w-full h-full object-cover" style={{ objectPosition: "15% center" }} />
                  </div>
                  <div className="rounded-2xl rounded-bl-sm px-4 py-3 border border-white/[0.07]" style={{ background: "rgba(255,255,255,0.04)" }}>
                    <div className="flex gap-1.5 items-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35] animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35] animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35] animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* ── Input ── */}
          <div className="flex-shrink-0 px-3 py-2.5 border-t border-white/[0.06] bg-[#0d0d14]">
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/[0.08] bg-white/[0.03] focus-within:border-[#FF6B35]/50 transition-all duration-200"
              style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)" }}
            >
              <label htmlFor="chatbot-input" className="sr-only">Message NeoMinds AI</label>
              <input
                id="chatbot-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask anything about NeoMinds…"
                disabled={isLoading}
                className="flex-1 min-w-0 bg-transparent border-none outline-none text-sm text-white placeholder:text-white/25 disabled:opacity-50"
                aria-label="Message NeoMinds AI"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200",
                  input.trim() && !isLoading
                    ? "bg-[#FF6B35] hover:bg-[#FF8C42] shadow-[0_0_16px_rgba(255,107,53,0.4)]"
                    : "bg-white/[0.05] opacity-40"
                )}
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5 text-white" />
              </button>
            </div>
            <p className="text-center text-[10px] text-white/15 mt-2 font-mono tracking-wide">NeoMinds AI · neomindstechhub.com</p>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;

