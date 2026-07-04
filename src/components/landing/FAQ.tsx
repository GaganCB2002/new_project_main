"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionLabel, GlassPanel } from "./MicroInteractions";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How does LifeOS protect my privacy?",
    answer: "All your data is encrypted end-to-end. We don't read your schedule, and our AI models process your data in a sandboxed, anonymized environment. Your calendar stays yours.",
  },
  {
    question: "Can I connect my existing tools?",
    answer: "Yes, LifeOS seamlessly integrates with Google Calendar, Outlook, Notion, Linear, and Slack. Syncing takes less than two minutes during onboarding.",
  },
  {
    question: "What platforms is LifeOS available on?",
    answer: "LifeOS is currently available as a progressive web app (PWA) that works flawlessly on Desktop, iOS, and Android. Native mobile apps are in beta.",
  },
  {
    question: "Do you offer a free plan?",
    answer: "Yes, our core features are completely free forever. You only pay if you need advanced AI analysis, team collaboration features, or custom integrations.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-32 px-6 relative z-10 max-w-4xl mx-auto">
      <div className="text-center mb-24">
        <SectionLabel text="FAQ" />
        <h2 className="text-4xl sm:text-5xl font-bold mt-6 tracking-tighter text-white">
          Common <span className="text-white/50">questions.</span>
        </h2>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <GlassPanel key={index} className="overflow-hidden transition-colors hover:bg-white/[0.02]">
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full flex items-center justify-between p-6 md:p-8 text-left focus:outline-none"
              >
                <span className="text-lg md:text-xl font-medium text-white">{faq.question}</span>
                <div className="flex-shrink-0 ml-4 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center relative">
                  <Plus className={`w-4 h-4 text-white absolute transition-transform duration-300 ${isOpen ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}`} />
                  <Minus className={`w-4 h-4 text-white absolute transition-transform duration-300 ${isOpen ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`} />
                </div>
              </button>
              
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 md:px-8 pb-8 pt-0 text-white/60 font-light leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </GlassPanel>
          );
        })}
      </div>
    </section>
  );
}
