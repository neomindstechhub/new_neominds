import React from "react";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const HOMEPAGE_FAQS = [
  {
    id: "item-1",
    question: "Do I need prior coding experience to join?",
    answer: "No! We offer foundational programs like the AI Power User (No-Code/Productivity) and beginner tracks in AI Data Analytics. For our advanced AI Engineer and Agentic AI tracks, we start with Python foundations from scratch.",
  },
  {
    id: "item-2",
    question: "What is the batch size limit?",
    answer: "Every batch is strictly capped at a maximum of 15 members. This ensures every student receives high-touch 1-on-1 mentorship from active AI engineers, direct PR code reviews, and personal career guidance.",
  },
  {
    id: "item-3",
    question: "How does the Placement Guarantee & Support pipeline work?",
    answer: "Our placement pipeline includes 6 core stages: ATS Resume Building, Industry Seminars by FAANG/Tech leads, Technical Mock Interviews, Direct Job Application Tactics, Interview Day Guidance, and continuous referral support until you land your job offer.",
  },
  {
    id: "item-4",
    question: "Are classes available in Hybrid (Online & Offline) format?",
    answer: "Yes! Classes are conducted in a flexible Hybrid format with live interactive online streams and in-person lab sessions at our Hyderabad campus (Moguls Court Building, Basheerbagh).",
  },
  {
    id: "item-5",
    question: "Are EMI & flexible fee payment options available?",
    answer: "Yes! We offer no-cost EMI options starting at easy monthly installments, as well as customized corporate payment plans. Contact our team or book a free demo session to explore eligible payment plans.",
  },
];

export const HomepageFAQ: React.FC = () => {
  return (
    <section className="relative py-20 sm:py-24 md:py-28 overflow-hidden bg-transparent">
      {/* Background Dot Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-15 bg-[radial-gradient(#FF6B35_1px,transparent_1px)] [background-size:32px_32px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-12 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#FF6B35]/30 bg-[#FF6B35]/10 text-[#FF6B35] text-xs sm:text-sm font-semibold tracking-wide uppercase"
          >
            <HelpCircle className="w-4 h-4" />
            <span>GOT QUESTIONS?</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-white tracking-tight"
          >
            Frequently Asked <span className="text-gradient-aurora">Questions</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-white/60 max-w-xl mx-auto"
          >
            Everything you need to know about our AI bootcamp, batch sizes, live client work, and placement pipeline.
          </motion.p>
        </div>

        {/* Glass Accordion */}
        <div className="rounded-3xl p-6 sm:p-8 bg-[#08080d] border border-white/10 shadow-2xl backdrop-blur-2xl">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {HOMEPAGE_FAQS.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="border border-white/10 rounded-2xl px-6 py-2 bg-[#0d0d14] data-[state=open]:border-[#FF6B35]/50 data-[state=open]:bg-[#12121c] transition-all"
              >
                <AccordionTrigger className="text-left text-base sm:text-lg font-bold text-white hover:text-[#FF6B35] hover:no-underline py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm sm:text-base text-white/70 leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-8 text-center pt-6 border-t border-white/10">
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF6B35] hover:text-[#FF8C42] transition-colors"
            >
              <span>Have more questions? View full FAQ page</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomepageFAQ;
