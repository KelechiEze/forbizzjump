import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function TestimonialSection() {
  const testimonials = [
    {
      id: "01",
      quote:
        "“Fuel delivered with clarity. Their structured workflow and fast turnaround made our redesign launch seamless. They’ve become our trusted partner for every major creative push.”",
      author: {
        name: "Adrian Velasco",
        company: "NovaLabs",
        role: "Creative Lead",
        avatar: "/src/assets/images/testimonial_oslo_1784254966078.jpg",
      },
      stats: [
        { value: "122+", label: "Success Rate", detail: "Reliable execution" },
        { value: "99%", label: "Client Satisfaction", detail: "Seamless delivery" },
      ],
    },
    {
      id: "02",
      quote:
        "“The team understood our vision instantly. Clean replies, flexible timelines, and consistently refined work with punch. Fuel gave our brand the modern edge we were missing.”",
      author: {
        name: "Gracia Michelle",
        company: "AppleCo",
        role: "Senior Lead Engineer",
        avatar: "/src/assets/images/testimonial_gracia_1784254980813.jpg",
      },
      stats: [
        { value: "257+", label: "Success Rate", detail: "Reliable execution" },
        { value: "84%", label: "Client Satisfaction", detail: "Seamless delivery" },
      ],
    },
    {
      id: "03",
      quote:
        "“Professional, thoughtful, and incredibly detail-driven. Fuel supported us through multiple product rollouts with steady direction and polished execution. Highly dependable every time.”",
      author: {
        name: "Kasandra, Leon, Miles",
        company: "Mini One",
        role: "Team Lead Members",
        avatar: "/src/assets/images/testimonial_kasandra_1784254995627.jpg",
      },
      stats: [
        { value: "315+", label: "Success Rate", detail: "Reliable execution" },
        { value: "94%", label: "Client Satisfaction", detail: "Seamless delivery" },
      ],
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[activeIndex];

  return (
    <section
      id="testimonial"
      className="relative z-10 w-full min-h-screen bg-white text-[#0a0a0a] py-24 px-6 sm:px-12 md:px-16 flex flex-col select-none border-t border-[#0a0a0a]/5"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col">
        {/* Upper Layout Header Bar */}
        <div className="w-full border-t border-[#0a0a0a]/10 pt-4 flex items-center justify-between mb-16 sm:mb-24">
          <div className="flex items-center gap-2 font-mono text-xs text-[#0a0a0a]/60">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span>● 505</span>
          </div>

          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0a0a0a]/80">
            [Testimonial]
          </div>

          <div className="font-mono text-xs text-[#0a0a0a]/60">
            © 2025
          </div>
        </div>

        {/* Dynamic Slidably Animated Main Quote Layout Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative pb-12">
          
          {/* Left Side Testimonial Image (exactly 8px rounded corners) */}
          <div className="col-span-1 lg:col-span-4 flex justify-center lg:justify-start">
            <div className="relative overflow-hidden rounded-[8px] border border-[#0a0a0a]/10 aspect-[3/4] w-full max-w-[280px] sm:max-w-[320px] shadow-xl bg-black/5">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.author.avatar}
                  alt={current.author.name}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Right Side Quote details */}
          <div className="col-span-1 lg:col-span-8 flex flex-col justify-between min-h-[360px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-8 text-left"
              >
                {/* Big Editorial Quote text */}
                <h2 className="font-display text-[6.5vw] sm:text-[4vw] lg:text-[2.6rem] font-bold tracking-tight text-[#0a0a0a] leading-[1.15]">
                  {current.quote}
                </h2>
              </motion.div>
            </AnimatePresence>

            {/* Author Profile + Stats bottom block */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-12 pt-12 border-t border-[#0a0a0a]/5">
              
              {/* Profile card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.5 }}
                  className="flex items-center gap-4"
                >
                  <img
                    src={current.author.avatar}
                    alt={current.author.name}
                    className="w-12 h-12 rounded-[8px] object-cover border border-[#0a0a0a]/10"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex flex-col text-left">
                    <span className="font-sans text-sm font-bold text-[#0a0a0a]">
                      {current.author.name}
                    </span>
                    <span className="font-mono text-[10px] text-[#0a0a0a]/50 uppercase tracking-widest mt-0.5">
                      {current.author.company} <span className="text-[#0a0a0a]/30">/</span> {current.author.role}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Dynamic Stats Row */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.5 }}
                  className="flex items-center gap-8 md:gap-16 shrink-0"
                >
                  {current.stats.map((stat, sIdx) => (
                    <div key={sIdx} className="flex flex-col items-start select-none">
                      <span className="font-display text-3xl sm:text-4xl font-black text-[#0a0a0a] tracking-tighter">
                        {stat.value}
                      </span>
                      <span className="font-sans text-[11px] font-bold text-[#0a0a0a]/80 mt-1 leading-none">
                        {stat.label}
                      </span>
                      <span className="font-mono text-[9px] text-[#0a0a0a]/40 mt-1 leading-none">
                        {stat.detail}
                      </span>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>

            </div>

          </div>

        </div>

        {/* Carousel Arrow Controls on the Bottom Left */}
        <div className="flex items-center gap-3 mt-12 select-none self-start">
          <button
            onClick={handlePrev}
            className="w-12 h-12 flex items-center justify-center border border-[#0a0a0a]/15 hover:border-[#0a0a0a]/80 rounded-[8px] bg-white transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] group cursor-pointer"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-5 h-5 text-[#0a0a0a]/60 group-hover:text-[#0a0a0a] transition-colors" />
          </button>
          <button
            onClick={handleNext}
            className="w-12 h-12 flex items-center justify-center border border-[#0a0a0a]/15 hover:border-[#0a0a0a]/80 rounded-[8px] bg-white transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] group cursor-pointer"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-5 h-5 text-[#0a0a0a]/60 group-hover:text-[#0a0a0a] transition-colors" />
          </button>
        </div>

      </div>
    </section>
  );
}
