import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";

export default function FaqSection() {
  const faqs = [
    {
      question: "What distinguishes us from other agencies?",
      answer:
        "Fuel blends structured design with purposeful clarity, moving beyond surface visuals to create refined systems that shape brands with long-term impact.",
    },
    {
      // Exactly matching video frame 0:33
      question: "Why not hire an in-house designer or freelancer?",
      answer:
        "You get senior-level consistency without overhead. Fuel delivers focused, high-quality output with the flexibility and precision solo designers often can't match.",
    },
    {
      question: "Are creative requests truly unlimited?",
      answer:
        "Yes, you can queue as many design requests as you like. They are worked on and delivered sequentially with meticulous care to maintain our standard.",
    },
    {
      question: "How fast will I receive my work?",
      answer:
        "Most initial designs are delivered within 48 to 72 hours. More complex systems or deep strategy frameworks are structured into transparent, structured milestones.",
    },
    {
      question: "What if I have a single project?",
      answer:
        "We support both standalone specialized projects and recurring monthly creative partnerships. We accommodate your exact scope and pace.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="relative z-10 w-full bg-white text-[#0a0a0a] py-24 px-6 sm:px-12 md:px-16 flex flex-col select-none border-t border-[#0a0a0a]/5"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col">
        {/* Upper Layout Header Bar */}
        <div className="w-full border-t border-[#0a0a0a]/10 pt-4 flex items-center justify-between mb-16">
          <div className="flex items-center gap-2 font-mono text-xs text-[#0a0a0a]/60">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span>● 109</span>
          </div>

          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0a0a0a]/80">
            [Frequently Asked Questions]
          </div>

          <div className="font-mono text-xs text-[#0a0a0a]/60">
            © 2025
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Playable Showreel Thumbnail Card exactly matching Video Frame 0:27 */}
          <div className="lg:col-span-4 flex flex-col items-start gap-4">
            <div className="relative overflow-hidden rounded-[8px] border border-[#0a0a0a]/10 aspect-video w-full bg-black/5 shadow-md group cursor-pointer">
              <img
                src="/src/assets/images/red_curly_model_1784255485103.jpg"
                alt="Fuel agency showreel"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                referrerPolicy="no-referrer"
              />
              {/* Play label absolute overlay on the bottom */}
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm py-1.5 px-3 rounded-[4px] shadow-sm flex items-center gap-2 border border-[#0a0a0a]/5">
                <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-[#0a0a0a]">
                  ▶ Play
                </span>
                <span className="font-mono text-[9px] text-[#0a0a0a]/50">Showreel</span>
              </div>
            </div>
          </div>

          {/* Right Column: Accordion-style FAQs with exact +/- animations */}
          <div className="lg:col-span-8 flex flex-col w-full divide-y divide-[#0a0a0a]/10">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className="flex flex-col py-6">
                  {/* Accordion Trigger Head */}
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between text-left group cursor-pointer focus:outline-none"
                  >
                    <span className="font-sans text-base sm:text-lg font-bold text-[#0a0a0a] group-hover:text-red-500 transition-colors duration-300 pr-4">
                      {faq.question}
                    </span>
                    <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-[#0a0a0a]/5 group-hover:bg-[#0a0a0a]/10 transition-colors">
                      <Plus
                        className={`w-4 h-4 text-[#0a0a0a]/70 transition-transform duration-500 ${
                          isOpen ? "rotate-45" : "rotate-0"
                        }`}
                      />
                    </span>
                  </button>

                  {/* Accordion Dropdown Content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="font-sans text-sm md:text-base leading-relaxed text-[#0a0a0a]/65 pt-4 pr-12 max-w-[680px]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
