import React, { useState, useEffect } from 'react';
import { useTrip } from '../context/TripContext';
import { Sparkles, HelpCircle, CheckCircle, AlertTriangle, Compass, HelpCircle as HelpIcon, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const DEST_QUIZ_DATA = {
  goa: {
    facts: [
      "India's first printing press was installed in Goa in 1556 by Portuguese missionaries.",
      "Goa is the only Indian state that has a Uniform Civil Code applicable to all citizens.",
      "The largest church in Asia, Se Cathedral, is located in Old Goa."
    ],
    trivia: [
      {
        question: "Which of these is the official language of Goa?",
        options: ["Konkani", "Marathi", "Portuguese", "Hindi"],
        correct: 0,
        explanation: "Konkani was declared the sole official language of Goa in 1987."
      },
      {
        question: "What is the name of Goa's traditional cashew-based local drink?",
        options: ["Toddy", "Feni", "Urrak", "Arrack"],
        correct: 1,
        explanation: "Feni is a popular local spirit distilled from cashew apple juice or coconut sap."
      }
    ]
  },
  paris: {
    facts: [
      "The Eiffel Tower can grow up to 6 inches taller during the summer due to thermal expansion.",
      "There is only one stop sign in the entire city of Paris, located at the exit of a building yard in the 16th arrondissement.",
      "Paris has the largest art museum in the world, the Musée du Louvre, which would take 73 days to fully view."
    ],
    trivia: [
      {
        question: "Which famous river flows right through the center of Paris?",
        options: ["Thames", "Rhine", "Seine", "Danube"],
        correct: 2,
        explanation: "The Seine river divides Paris into the Left Bank (Rive Gauche) and the Right Bank (Rive Droite)."
      },
      {
        question: "What was the original color of the Eiffel Tower when it was first built?",
        options: ["Bronze", "Reddish-Brown", "Yellow", "Charcoal Gray"],
        correct: 1,
        explanation: "The Eiffel Tower was originally painted a reddish-brown color to protect the iron work."
      }
    ]
  },
  tokyo: {
    facts: [
      "Tokyo is the most populous metropolitan area in the world, housing over 37 million residents.",
      "Shibuya Crossing is the world's busiest pedestrian crossing, with up to 3,000 people crossing at a single time.",
      "Tokyo features automated vending machines selling hot canned coffee, teas, and noodles on almost every block."
    ],
    trivia: [
      {
        question: "What is the tallest structural tower in Tokyo (and Japan)?",
        options: ["Tokyo Tower", "Tokyo Skytree", "Toranomon Hills", "Shibuya Sky"],
        correct: 1,
        explanation: "Tokyo Skytree stands at 634 meters tall, making it the second tallest structure in the world."
      },
      {
        question: "Which historical name was Tokyo known by before 1868?",
        options: ["Edo", "Kyoto", "Osaka", "Heian"],
        correct: 0,
        explanation: "Tokyo was originally a small fishing village named Edo before becoming the imperial capital."
      }
    ]
  },
  swiss: {
    facts: [
      "It is legally required to buy social animals (like guinea pigs or parrots) in pairs in Switzerland to keep them from getting lonely.",
      "Switzerland has enough nuclear fallout shelters to accommodate its entire population.",
      "Swiss law forbids making too much noise on Sundays, including mowing lawns or hanging out laundry."
    ],
    trivia: [
      {
        question: "What is the official capital city of Switzerland?",
        options: ["Zurich", "Geneva", "Bern", "Basel"],
        correct: 2,
        explanation: "While Zurich and Geneva are larger, Bern is the federal capital of Switzerland."
      },
      {
        question: "Which of these is NOT one of the official languages of Switzerland?",
        options: ["Italian", "French", "Romansh", "Spanish"],
        correct: 3,
        explanation: "Switzerland has four official languages: German, French, Italian, and Romansh."
      }
    ]
  },
  switzerland: {
    facts: [
      "It is legally required to buy social animals (like guinea pigs or parrots) in pairs in Switzerland to keep them from getting lonely.",
      "Switzerland has enough nuclear fallout shelters to accommodate its entire population.",
      "Swiss law forbids making too much noise on Sundays, including mowing lawns or hanging out laundry."
    ],
    trivia: [
      {
        question: "What is the official capital city of Switzerland?",
        options: ["Zurich", "Geneva", "Bern", "Basel"],
        correct: 2,
        explanation: "While Zurich and Geneva are larger, Bern is the federal capital of Switzerland."
      },
      {
        question: "Which of these is NOT one of the official languages of Switzerland?",
        options: ["Italian", "French", "Romansh", "Spanish"],
        correct: 3,
        explanation: "Switzerland has four official languages: German, French, Italian, and Romansh."
      }
    ]
  }
};

const DEFAULT_QUIZ = {
  facts: [
    "The shortest commercial flight in the world takes just 57 seconds between Westray and Papa Westray in Scotland.",
    "Studies show that traveling decreases the risk of heart disease and boosts brain health.",
    "France is the most visited country in the world, attracting over 89 million tourists annually."
  ],
  trivia: [
    {
      question: "Which country receives the most international tourists annually?",
      options: ["Spain", "France", "United States", "Italy"],
      correct: 1,
      explanation: "France welcomes the most tourists worldwide, followed by Spain and the USA."
    },
    {
      question: "Which of these is the largest ocean on Earth?",
      options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
      correct: 2,
      explanation: "The Pacific Ocean covers more than 30% of the Earth's surface."
    }
  ]
};

export default function TravelQuiz() {
  const { currentItinerary } = useTrip();
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [factIdx, setFactIdx] = useState(0);
  const [questionIdx, setQuestionIdx] = useState(0);

  if (!currentItinerary) return null;

  const destName = currentItinerary.destination.toLowerCase();
  let quizSource = DEFAULT_QUIZ;

  for (const [key, value] of Object.entries(DEST_QUIZ_DATA)) {
    if (destName.includes(key)) {
      quizSource = value;
      break;
    }
  }

  // Handle slide transitions for facts
  useEffect(() => {
    const timer = setInterval(() => {
      setFactIdx(prev => (prev + 1) % quizSource.facts.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [quizSource]);

  // Reset answer checks when trip/questions change
  useEffect(() => {
    setSelectedOpt(null);
    setShowAnswer(false);
    setFactIdx(0);
    setQuestionIdx(0);
  }, [currentItinerary.id]);

  const activeQuestion = quizSource.trivia[questionIdx] || quizSource.trivia[0];

  const handleOptionSelect = (idx) => {
    if (showAnswer) return;
    setSelectedOpt(idx);
    setShowAnswer(true);
  };

  const handleNextQuestion = () => {
    setSelectedOpt(null);
    setShowAnswer(false);
    setQuestionIdx(prev => (prev + 1) % quizSource.trivia.length);
  };

  return (
    <div className="glass-premium p-6 rounded-[28px] shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch border border-white/20 dark:border-slate-800/40">
      
      {/* LEFT COLUMN: Fun Facts Carousel (5 Cols) */}
      <div className="lg:col-span-5 flex flex-col justify-between p-5 rounded-2xl bg-indigo-50/20 dark:bg-indigo-950/10 border border-indigo-150/20 dark:border-indigo-900/10 space-y-4">
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-indigo-650 dark:text-indigo-400 font-extrabold uppercase tracking-widest text-[9px]">
            <Sparkles className="h-3.5 w-3.5" /> Destination Fun Facts
          </div>
          
          <div className="h-[90px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={factIdx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="text-xs font-semibold text-slate-700 dark:text-slate-350 leading-relaxed italic"
              >
                "{quizSource.facts[factIdx]}"
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="flex gap-1.5 pt-2">
          {quizSource.facts.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setFactIdx(idx)}
              className={`h-1.5 w-1.5 rounded-full transition-all cursor-pointer ${factIdx === idx ? 'bg-indigo-600 dark:bg-indigo-400 w-3' : 'bg-slate-300 dark:bg-slate-700'}`}
            />
          ))}
        </div>
      </div>

      {/* RIGHT COLUMN: Trivia Quiz (7 Cols) */}
      <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 text-slate-400 uppercase tracking-widest font-bold text-[9px]">
            <HelpCircle className="h-3.5 w-3.5 text-indigo-500" /> Destination Trivia
          </div>
          
          {/* Question */}
          <h4 className="text-xs sm:text-sm font-black text-slate-850 dark:text-white leading-relaxed">
            {activeQuestion.question}
          </h4>

          {/* Option list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1.5">
            {activeQuestion.options.map((opt, idx) => {
              const isSelected = selectedOpt === idx;
              const isCorrect = activeQuestion.correct === idx;
              
              let styleClass = "border-slate-200/50 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300";
              
              if (showAnswer) {
                if (isCorrect) {
                  styleClass = "bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-bold";
                } else if (isSelected) {
                  styleClass = "bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400 font-bold";
                } else {
                  styleClass = "opacity-60 border-slate-100 dark:border-slate-850 text-slate-400";
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(idx)}
                  disabled={showAnswer}
                  className={`w-full px-3 py-2 text-left rounded-xl border text-xs font-semibold transition-all cursor-pointer ${styleClass}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Trivia Feedback and Explanation */}
        <AnimatePresence>
          {showAnswer && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3.5 bg-slate-50 dark:bg-slate-950/60 border border-slate-150/40 dark:border-slate-850 rounded-2xl flex items-start gap-2.5"
            >
              {selectedOpt === activeQuestion.correct ? (
                <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
              )}
              <div className="min-w-0">
                <span className="text-[10px] text-slate-900 dark:text-white font-black block">
                  {selectedOpt === activeQuestion.correct ? 'Correct Answer!' : 'Incorrect Choice!'}
                </span>
                <span className="text-[9.5px] text-slate-500 dark:text-slate-450 block leading-normal mt-0.5">
                  {activeQuestion.explanation}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Next Question toggle */}
        {showAnswer && (
          <div className="flex justify-end pt-1">
            <button
              onClick={handleNextQuestion}
              className="flex items-center gap-1 text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-wider hover:underline cursor-pointer"
            >
              Next Trivia <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
