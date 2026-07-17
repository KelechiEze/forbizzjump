import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function AboutSection() {
  // Reveal animation configurations
  const textRevealVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const imageRevealVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 40 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="about-section"
      className="relative z-10 mt-[100vh] w-full min-h-screen bg-[#fafafa] text-[#0a0a0a] py-16 px-6 sm:px-12 md:px-16 flex flex-col shadow-[0_-15px_30px_rgba(0,0,0,0.25)]"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col">
        {/* Upper Layout Border & Meta Information */}
        <div className="w-full border-t border-[#0a0a0a]/10 pt-4 flex items-center justify-between mb-16 sm:mb-24">
          {/* Left Indicator */}
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span className="font-mono text-xs text-[#0a0a0a]/60">● 105</span>
          </div>

          {/* Center Indicator */}
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0a0a0a]/80">
            [About Us]
          </div>

          {/* Right Indicator */}
          <div className="font-mono text-xs text-[#0a0a0a]/60">
            © 2025
          </div>
        </div>

        {/* Giant Swiss Editorial Heading */}
        <div className="w-full mb-20 md:mb-28 text-left">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={{
              visible: { transition: { staggerChildren: 0.15 } },
            }}
            className="flex flex-col gap-1 sm:gap-2"
          >
            <motion.h2
              variants={textRevealVariants}
              className="font-display text-[6.5vw] sm:text-[5vw] md:text-[4vw] lg:text-[3.8rem] font-bold tracking-tight text-[#0a0a0a] leading-[1.1] md:leading-[1.05]"
            >
              Design-forward impressive
            </motion.h2>
            <motion.h2
              variants={textRevealVariants}
              className="font-display text-[6.5vw] sm:text-[5vw] md:text-[4vw] lg:text-[3.8rem] font-bold tracking-tight text-[#0a0a0a] leading-[1.1] md:leading-[1.05]"
            >
              agency crafting bold visuals, structured
            </motion.h2>
            <motion.h2
              variants={textRevealVariants}
              className="font-display text-[6.5vw] sm:text-[5vw] md:text-[4vw] lg:text-[3.8rem] font-bold tracking-tight text-[#0a0a0a] leading-[1.1] md:leading-[1.05]"
            >
              layouts, and high-impact digital 3D Swiss
            </motion.h2>
            <motion.h2
              variants={textRevealVariants}
              className="font-display text-[6.5vw] sm:text-[5vw] md:text-[4vw] lg:text-[3.8rem] font-bold tracking-tight text-[#0a0a0a] leading-[1.1] md:leading-[1.05]"
            >
              inspired by modern aesthetics<span className="font-mono text-[2.5vw] sm:text-[1.8vw] md:text-[1.4vw] lg:text-xl relative -top-3 sm:-top-5 ml-1">®</span>.
            </motion.h2>
          </motion.div>
        </div>

        {/* Two-Column Structured Content Area */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-20">
          
          {/* Left Column: High-fashion Model Portrait on Red Background */}
          <motion.div
            variants={imageRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-5%" }}
            className="lg:col-span-5 flex justify-center w-full"
          >
            <div className="relative overflow-hidden rounded-2xl aspect-[3/4] w-full max-w-[400px] lg:max-w-none shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <img
                src="/src/assets/images/about_model_1784253278420.jpg"
                alt="Fuel Agency Fashion Editorial"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-102"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          {/* Right Column: Pre, Post, Results blocks */}
          <div className="lg:col-span-7 flex flex-col gap-10 md:gap-12 w-full lg:pl-4">
            
            {/* Block 1: (Pre) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-6 border-t border-[#0a0a0a]/10 pt-6"
            >
              <div className="font-mono text-xs font-semibold tracking-wider text-[#0a0a0a]/50">
                (Pre)
              </div>
              <div className="sm:col-span-3 font-sans text-[14px] sm:text-[15px] leading-[1.8] text-[#0a0a0a]/80">
                igniting ideas with precision and intentional design. Fuel transforms raw creativity into structured visual systems that shape brands and elevate digital experiences.
              </div>
            </motion.div>

            {/* Block 2: (+Post) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-6 border-t border-[#0a0a0a]/10 pt-6"
            >
              <div className="font-mono text-xs font-semibold tracking-wider text-[#0a0a0a]/50">
                (+Post)
              </div>
              <div className="sm:col-span-3 font-sans text-[14px] sm:text-[15px] leading-[1.8] text-[#0a0a0a]/80">
                Driven by bold aesthetics and functional simplicity, Fuel blends modern form with purposeful detail, delivering refined experiences that push brands forward.
              </div>
            </motion.div>

            {/* Block 3: (=Results) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-6 border-t border-[#0a0a0a]/10 pt-6"
            >
              <div className="font-mono text-xs font-semibold tracking-wider text-[#0a0a0a]/50">
                (=Results)
              </div>
              
              <div className="sm:col-span-3 flex flex-col w-full gap-4">
                {/* Stat Line 1 */}
                <div className="w-full">
                  <div className="flex justify-between items-baseline py-2">
                    <span className="font-sans text-[14px] font-medium text-[#0a0a0a]">New clients</span>
                    <span className="font-mono text-sm font-bold text-[#0a0a0a]">15</span>
                  </div>
                  <div className="h-[1px] w-full bg-[#0a0a0a]/10" />
                </div>

                {/* Stat Line 2 */}
                <div className="w-full">
                  <div className="flex justify-between items-baseline py-2">
                    <span className="font-sans text-[14px] font-medium text-[#0a0a0a]">Success rate</span>
                    <span className="font-mono text-sm font-bold text-[#0a0a0a]">100%</span>
                  </div>
                  <div className="h-[1px] w-full bg-[#0a0a0a]/10" />
                </div>

                {/* Light-theme bracketed Explore Now button */}
                <div className="mt-8 self-start">
                  <a
                    href="#hero"
                    className="group relative flex items-center justify-between pl-3 pb-2 pt-1 pr-6 border-l border-b border-[#0a0a0a]/25 hover:border-[#0a0a0a]/85 transition-colors duration-300"
                  >
                    <span className="font-sans text-[13px] font-medium tracking-[0.12em] text-[#0a0a0a]/80 group-hover:text-[#0a0a0a] transition-colors duration-300">
                      Explore Now
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#0a0a0a]/50 absolute right-1 bottom-2.5 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0a0a0a]" />
                  </a>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
