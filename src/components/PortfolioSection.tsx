import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function PortfolioSection() {
  const cards = [
    {
      id: "01",
      title: "Volfire Calibration",
      role: "Art Direction",
      year: "2025",
      bgColor: "bg-[#d3e3fd]/60", // Soft, misty sky-blue
      borderColor: "border-[#b8d1f9]/40",
      image: "/src/assets/images/portfolio_volfire_1784254445638.jpg",
    },
    {
      id: "02",
      title: "Dune&Larson",
      role: "Photography",
      year: "2024",
      bgColor: "bg-[#ceeef2]/60", // Soft arctic cyan-teal
      borderColor: "border-[#b0e3eb]/40",
      image: "/src/assets/images/portfolio_dune_1784254459959.jpg",
    },
    {
      id: "03",
      title: "Noara Wills",
      role: "Strategy",
      year: "2025",
      bgColor: "bg-[#eaeaea]", // Editorial mid-gray
      borderColor: "border-[#dbdbdb]",
      image: "/src/assets/images/portfolio_noara_1784254471477.jpg",
    },
    {
      id: "04",
      title: "Nike Studios",
      role: "Art Direction",
      year: "2025",
      bgColor: "bg-[#f5e6d3]/70", // Warm clay sand
      borderColor: "border-[#e6d0b3]/50",
      image: "/src/assets/images/portfolio_nike_1784254484091.jpg",
    },
  ];

  return (
    <section id="portfolio" className="relative z-10 w-full min-h-screen bg-[#fafafa] text-[#0a0a0a] pb-32 px-6 sm:px-12 md:px-16">
      <div className="w-full max-w-7xl mx-auto flex flex-col">
        {/* Dynamic Portfolio Sub-Header Line */}
        <div className="w-full border-y border-[#0a0a0a]/10 py-4 flex items-center justify-between mb-16 select-none">
          <div className="font-mono text-xs text-[#0a0a0a]/60 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span>● 201</span>
          </div>
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0a0a0a]/80">
            [Portfolio]
          </div>
          <div className="font-mono text-xs text-[#0a0a0a]/60">
            © 2025
          </div>
        </div>

        {/* Grid Layout: Sticky Sidebar, Stacking Cards, Sticky Right Mini-Card */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative">
        
        {/* Left Sticky Sidebar Section */}
        <div className="lg:col-span-3 lg:sticky lg:top-24 flex flex-col items-start gap-8 py-4 z-20">
          <div className="flex flex-col items-start">
            <h2 className="font-display text-5xl sm:text-6xl font-bold tracking-tighter text-[#0a0a0a] mb-6">
              FX-25'
            </h2>

            {/* Light-theme Bracketed Join Us Now Button */}
            <a
              href="#contact"
              className="group relative flex items-center justify-between pl-3 pb-2 pt-1 pr-6 border-l border-b border-[#0a0a0a]/25 hover:border-[#0a0a0a]/85 transition-colors duration-300"
            >
              <span className="font-sans text-[13px] font-medium tracking-[0.12em] text-[#0a0a0a]/80 group-hover:text-[#0a0a0a] transition-colors duration-300">
                Join Us Now
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#0a0a0a]/50 absolute right-1 bottom-2.5 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0a0a0a]" />
            </a>
          </div>

          {/* Timeline-inspired Counter Info */}
          <div className="hidden lg:flex flex-col gap-1 font-mono text-[10px] text-[#0a0a0a]/40 mt-12">
            <div>INDEX / 02</div>
            <div>STATUS / ACTIVE</div>
          </div>
        </div>

        {/* Center Stacking Deck Column (The folding sticky cards) */}
        <div className="lg:col-span-7 flex flex-col gap-12 relative pb-24">
          {cards.map((card, index) => {
            // Stagger sticky offsets to allow card headers/borders to pile up like a real card deck
            const stickyTop = 100 + index * 24;

            return (
              <div
                key={card.id}
                className="sticky w-full bg-transparent"
                style={{ top: `${stickyTop}px` }}
              >
                <div className="w-full flex flex-col justify-between transition-all duration-500">
                  {/* Aspect-cover style central inner image standing on its own */}
                  <div className="w-full aspect-[4/3] sm:aspect-[1.5] overflow-hidden rounded-[8px] border border-[#0a0a0a]/10 relative group bg-black/5 shadow-[0_16px_40px_rgba(0,0,0,0.08)] hover:shadow-[0_24px_48px_rgba(0,0,0,0.12)] transition-shadow duration-500">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Card Bottom Meta */}
                  <div className="flex items-center justify-between w-full font-sans text-xs pt-3 select-none">
                    <span className="font-mono text-[#0a0a0a]/40">{card.id}</span>
                    <span className="font-medium text-[#0a0a0a]/90 tracking-wide">
                      {card.title} <span className="text-[#0a0a0a]/50 font-normal px-1">/</span> {card.role}
                    </span>
                    <span className="font-mono text-[#0a0a0a]/40">© {card.year}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Sticky Column (Floating Mini CEO Card) */}
        <div className="lg:col-span-2 lg:sticky lg:top-36 flex justify-end lg:justify-start items-start py-4 z-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white border border-[#0a0a0a]/5 shadow-[0_8px_24px_rgba(0,0,0,0.03)] rounded-xl p-3 flex items-center gap-3 w-[160px] hover:border-[#0a0a0a]/10 transition-colors duration-300 select-none"
          >
            <img
              src="/src/assets/images/ceo_avatar_1784253262951.jpg"
              alt="Fuel CEO Avatar"
              className="w-9 h-9 object-cover rounded-lg border border-[#0a0a0a]/10"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col">
              <span className="font-sans text-[11px] font-bold text-[#0a0a0a]/80 leading-tight">See all (07)</span>
              <span className="font-mono text-[9px] text-[#0a0a0a]/40 mt-0.5">Projects</span>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  </section>
  );
}
