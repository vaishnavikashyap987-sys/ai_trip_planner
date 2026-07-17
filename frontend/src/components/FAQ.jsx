import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    question: "How does Aventra generate my travel plans?",
    answer: "Aventra leverages Google Gemini models integrated with real-world geographical mapping services. It processes your input prompts, validates coordinate lists, aligns them with local pricing layers, and generates complete daily agendas, packing lists, and transport insights."
  },
  {
    question: "Can I edit individual days or activities?",
    answer: "Absolutely. Once your trip is generated, our split-screen dashboard allows you to delete activities, duplicate items, or shift schedules up and down. Any changes instantly recalculate the path markers on the map and adjust the progress."
  },
  {
    question: "How accurate is the budget estimator?",
    answer: "Our budget engine categorizes trip budgets into tiers (Economy, Moderate, Luxury) or custom amounts. It scales activity expenses using real-world averages for dining, entry fees, and transit, making it highly reliable for group or solo planning."
  },
  {
    question: "Can I share or download my itinerary?",
    answer: "Yes, you can copy the raw text to your clipboard, copy a shareable link that saves your specific configuration, export it directly as a premium formatted PDF document for offline access, or print it."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq-section" className="py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-teal-100 dark:border-slate-800 bg-teal-50/50 dark:bg-slate-900/50 text-[10px] uppercase font-bold tracking-widest text-teal-600 dark:text-teal-400">
            <span>Got Questions?</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
            Frequently Asked Questions
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
            Everything you need to know about Aventra's AI trip building core.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white/60 dark:bg-slate-900/40 backdrop-blur-md rounded-3xl border border-slate-200/50 dark:border-slate-800/60 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none select-none cursor-pointer"
                >
                  <div className="flex items-center gap-3 pr-4">
                    <HelpCircle className="h-5 w-5 text-indigo-500 shrink-0" />
                    <span className="font-extrabold text-slate-800 dark:text-slate-100 text-sm sm:text-base tracking-tight">
                      {faq.question}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="h-7 w-7 rounded-full bg-slate-50 dark:bg-slate-850 flex items-center justify-center border border-slate-200/30 text-slate-500"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800/40 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
