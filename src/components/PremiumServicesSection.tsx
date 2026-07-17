import { motion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";

export default function PremiumServicesSection() {
  const services = [
    {
      id: "01",
      title: "Art Direction",
      tagline: "Creative Oversight",
      description:
        "Guiding visual identity through clarity and intentional design. Fuel shapes cohesive narratives that elevate brands beyond aesthetics, creating timeless expressions with edge.",
      image: "/src/assets/images/services_art_direction_1784254923314.jpg",
    },
    {
      id: "02",
      title: "Photography",
      tagline: "Brand Imaging",
      description:
        "Crafting imagery with mood, precision, and emotional depth. Fuel captures moments that feel curated and purposeful, transforming simple visuals into powerful brand stories.",
      image: "/src/assets/images/services_photography_1784254937839.jpg",
    },
    {
      id: "03",
      title: "Strategy",
      tagline: "Concept Frameworks",
      description:
        "Structuring ideas with insight, direction, and clarity. Fuel builds thoughtful frameworks that define positioning, strengthen identity, and move brands toward long-term impact.",
      image: "/src/assets/images/services_strategy_1784254952439.jpg",
    },
  ];

  return (
    <section
      id="services"
      className="relative z-10 w-full min-h-screen bg-[#0a0a0a] text-white py-24 px-6 sm:px-12 md:px-16 flex flex-col select-none"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col">
        {/* Upper Layout Header Bar */}
        <div className="w-full border-t border-white/10 pt-4 flex items-center justify-between mb-16 sm:mb-24">
          <div className="flex items-center gap-2 font-mono text-xs text-white/50">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span>● 303</span>
          </div>

          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-white/80">
            [Premium Services]
          </div>

          <div className="font-mono text-xs text-white/50">
            © 2025
          </div>
        </div>

        {/* Hero Central Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-20 border-b border-white/10">
          
          {/* Left Column Area: Red-lit Creative Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col items-start gap-8"
          >
            <div className="relative overflow-hidden rounded-[8px] aspect-[3/4] w-full max-w-[280px] border border-white/15 bg-white/5 group shadow-[0_12px_32px_rgba(255,0,0,0.05)]">
              <img
                src="/src/assets/images/services_creative_portrait_1784254905250.jpg"
                alt="Fuel Services Editorial"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          {/* Right Column Area: Giant Swiss Editorial Headline & Sub-controls */}
          <div className="lg:col-span-8 flex flex-col justify-between h-full gap-12">
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[5.5vw] sm:text-[4vw] lg:text-[2.8rem] font-bold tracking-tight text-white/95 leading-[1.15]"
            >
              Design-driven studio delivering the{" "}
              <span className="text-white">structured visuals</span>,{" "}
              <span className="text-white/70">refined digital system</span>, and{" "}
              <span className="text-white">high-impact brand experiences</span>{" "}
              shaped by aesthetics & Fuel®.
            </motion.h2>

            {/* Sub-controls line with Explore More & Parallax Pluses */}
            <div className="flex items-center justify-between w-full pt-4 border-t border-white/5">
              {/* Explore More L-Bracket button */}
              <a
                href="#pricing"
                className="group relative flex items-center justify-between pl-3 pb-2 pt-1 pr-6 border-l border-b border-white/20 hover:border-white/60 transition-colors duration-300"
              >
                <span className="font-sans text-[13px] font-medium tracking-[0.12em] text-white/80 group-hover:text-white transition-colors duration-300">
                  Explore More
                </span>
                <ArrowUpRight className="w-4 h-4 text-white/50 absolute right-1 bottom-2.5 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>

              {/* Decorative Parallax Pluses */}
              <div className="flex items-center gap-16 md:gap-24 text-white/20 pr-4">
                <Plus className="w-4 h-4 animate-pulse duration-1000" />
                <Plus className="w-4 h-4 animate-pulse duration-1500" />
                <Plus className="w-4 h-4 animate-pulse duration-2000" />
              </div>
            </div>
          </div>

        </div>

        {/* Services Vertical List with 8px borders for images */}
        <div className="flex flex-col w-full mt-24 divide-y divide-white/10">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 py-12 md:py-16 items-center"
            >
              {/* Massive 01, 02, 03 Number */}
              <div className="col-span-1 md:col-span-2">
                <span className="font-display text-7xl md:text-8xl font-black text-white/15 tracking-tighter select-none">
                  {service.id}
                </span>
              </div>

              {/* Centered Service Image with exactly 8px borders */}
              <div className="col-span-1 md:col-span-5 flex justify-center">
                <div className="relative overflow-hidden rounded-[8px] border border-white/15 aspect-[1.5] w-full max-w-[420px] shadow-2xl bg-white/5 group">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Title & Detailed Rich Description */}
              <div className="col-span-1 md:col-span-5 flex flex-col gap-4">
                <div className="flex flex-col">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-red-400 font-semibold">
                    {service.tagline}
                  </span>
                  <h3 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white mt-1">
                    {service.title}
                  </h3>
                </div>
                <p className="font-sans text-sm md:text-base leading-relaxed text-white/60 font-light">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
