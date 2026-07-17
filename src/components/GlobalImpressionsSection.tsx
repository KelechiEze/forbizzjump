import { motion } from "motion/react";

export default function GlobalImpressionsSection() {
  const stats = [
    {
      value: "2.06M",
      label: "Global Impressions",
      description: "Æther moves beyond simple authenticity, creating refined systems that shape digital presence.",
    },
    {
      value: "160K",
      label: "Community Reach",
      description: "Elevating identity with structured clarity. Æther crafts experiences that extend far beyond visual form.",
    },
    {
      value: "750+",
      label: "Creative Hours Logged",
      description: "Through precision and intention, Æther transforms ideas into cohesive narratives that define brands.",
    },
    {
      value: "257+",
      label: "Projects Completed",
      description: "Blending modern aesthetics with functional design, Æther delivers refined solutions that push brands.",
    },
  ];

  return (
    <section
      id="global-impressions"
      className="relative z-10 w-full bg-[#fafafa] text-[#0a0a0a] py-16 px-6 sm:px-12 md:px-16 flex flex-col select-none border-t border-[#0a0a0a]/5"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col">
        {/* Upper Layout Header Bar */}
        <div className="w-full border-t border-[#0a0a0a]/10 pt-4 flex items-center justify-between mb-16">
          <div className="flex items-center gap-2 font-mono text-xs text-[#0a0a0a]/60">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span>● 271</span>
          </div>

          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0a0a0a]/80">
            [Stats]
          </div>

          <div className="font-mono text-xs text-[#0a0a0a]/60">
            © 2025
          </div>
        </div>

        {/* Bento Grid Stats Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 items-start">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-start text-left border-l border-[#0a0a0a]/10 pl-6 relative"
            >
              {/* L-bracket structural corner aesthetic indicators on the top corner */}
              <div className="absolute top-0 right-0 font-mono text-[10px] text-[#0a0a0a]/15 select-none">
                ┐
              </div>

              {/* Massive Bold Stat Value */}
              <h3 className="font-display text-[10vw] sm:text-[6vw] lg:text-[5rem] font-black tracking-tighter text-[#0a0a0a] leading-none mb-4">
                {stat.value}
              </h3>

              {/* Small Category Label */}
              <span className="font-sans text-xs sm:text-[13px] font-bold text-[#0a0a0a]/90 tracking-wide mb-2 uppercase">
                {stat.label}
              </span>

              {/* Explanation Paragraph */}
              <p className="font-sans text-xs sm:text-[13px] leading-relaxed text-[#0a0a0a]/60 max-w-[420px]">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
