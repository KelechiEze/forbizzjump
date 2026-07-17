import { motion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";

export default function ContactsCtaSection() {
  return (
    <section
      id="contact-cta"
      className="relative z-10 w-full min-h-[90vh] bg-transparent text-white flex flex-col justify-end px-6 sm:px-12 md:px-16 pb-24 overflow-hidden select-none"
    >
      {/* Background Villa Video/Photo Overlay Container */}
      <div className="absolute inset-0 w-full h-full z-0">
        <img
          src="/src/assets/images/villa_sunset_bg_1784255472624.jpg"
          alt="Luxury architectural villa sunset backdrop"
          className="w-full h-full object-cover scale-105 filter brightness-[0.75]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-[#0a0a0a]/20" />
      </div>

      <div className="w-full max-w-7xl mx-auto flex flex-col items-center justify-center relative z-10 text-center h-full pt-20">
        {/* Dynamic decorative centered photo with L-bracket button floating */}
        <div className="relative mb-8 flex justify-center w-full">
          {/* Subtle surrounding parallax plus icons */}
          <Plus className="absolute left-[15%] top-1/2 w-4 h-4 text-white/30 animate-pulse" />
          <Plus className="absolute right-[15%] bottom-1/4 w-4 h-4 text-white/30 animate-pulse" />
          <Plus className="absolute left-1/3 bottom-10 w-4 h-4 text-white/20" />
          <Plus className="absolute right-1/3 top-10 w-4 h-4 text-white/20" />

          {/* Centered red model photo overlay */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[8px] aspect-[3/4] w-full max-w-[220px] sm:max-w-[250px] border border-white/20 bg-white/5 shadow-2xl"
          >
            <img
              src="/src/assets/images/archive_dark_red_girl_1784255552530.jpg"
              alt="Artistic overlay portrait"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        {/* Text Loop Marquee container that floats under/over the model portrait */}
        <div className="w-full overflow-hidden py-4 mb-8 relative">
          <div className="flex whitespace-nowrap text-[8vw] sm:text-[6vw] font-black tracking-tighter uppercase text-white/95 leading-none select-none">
            <span className="inline-block animate-[marquee_20s_linear_infinite]">
              Faster, Better And Cheaper" We&nbsp;
            </span>
            <span className="inline-block animate-[marquee_20s_linear_infinite]">
              Faster, Better And Cheaper" We&nbsp;
            </span>
            <span className="inline-block animate-[marquee_20s_linear_infinite]">
              Faster, Better And Cheaper" We&nbsp;
            </span>
          </div>
        </div>

        {/* L-Bracketed Contact Now Button centered on top of backdrop */}
        <div className="flex justify-center mt-6">
          <a
            href="#contact"
            className="group relative flex items-center justify-between pl-4 pb-2.5 pt-1.5 pr-8 border-l border-b border-white/35 hover:border-white/85 transition-colors duration-300"
          >
            <span className="font-sans text-[13px] font-medium tracking-[0.14em] uppercase text-white/90 group-hover:text-white transition-colors duration-300">
              Contact Now
            </span>
            <ArrowUpRight className="w-4 h-4 text-white/60 absolute right-1.5 bottom-3 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
          </a>
        </div>
      </div>
    </section>
  );
}
