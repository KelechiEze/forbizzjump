import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import WaterRipple from "./WaterRipple";

export default function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();

  // Gentle parallax scaling and translating for the hero contents on scroll
  const backgroundY = useTransform(scrollY, [0, 800], [0, 150]);
  const backgroundScale = useTransform(scrollY, [0, 800], [1.02, 1.1]);
  const textY = useTransform(scrollY, [0, 800], [0, -100]);
  const footerY = useTransform(scrollY, [0, 300], [0, 40]);
  const footerOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  // Handle mouse movement for interactive parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 20; // max 20px shift
      const y = (clientY / window.innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section id="hero" className="fixed inset-0 w-full h-screen overflow-hidden bg-[#0a0a0a] z-0 pointer-events-auto">
      {/* Red Ambient Background Image with Mouse and Scroll Parallax */}
      <motion.div
        className="absolute inset-0 pointer-events-auto z-0"
        style={{
          y: backgroundY,
          scale: backgroundScale,
          x: mousePosition.x * 0.4,
        }}
      >
        <WaterRipple imageSrc="/src/assets/images/hero_background_1784253246674.jpg" />
        {/* Dark vignettes to blend seamlessly */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/70 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/40 via-transparent to-[#0a0a0a]/40 pointer-events-none" />
      </motion.div>

      {/* Floating Plus Signs with Mouse Parallax and Breathing Animation */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {[
          { id: "plus-1", top: "25%", left: "45%", delay: 0 },
          { id: "plus-2", top: "45%", left: "28%", delay: 0.5 },
          { id: "plus-3", top: "52%", right: "32%", delay: 1 },
          { id: "plus-4", top: "35%", right: "15%", delay: 1.5 },
          { id: "plus-5", bottom: "30%", left: "38%", delay: 0.8 },
        ].map((plus, index) => (
          <motion.div
            key={plus.id}
            id={plus.id}
            className="absolute text-white/50 text-sm font-mono select-none"
            style={{
              top: plus.top,
              left: plus.left,
              right: plus.right,
              x: mousePosition.x * (1.2 + index * 0.2),
              y: mousePosition.y * (1.2 + index * 0.2),
            }}
            animate={{
              opacity: [0.3, 0.7, 0.3],
              scale: [0.9, 1.1, 0.9],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: plus.delay,
              ease: "easeInOut",
            }}
          >
            +
          </motion.div>
        ))}
      </div>

      {/* Top Header Navigation (Part of Hero, scrolls away) */}
      <div className="relative w-full px-6 sm:px-12 md:px-16 py-6 z-30 pointer-events-auto">
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <motion.div
            id="hero-logo"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex items-center gap-1 cursor-pointer"
          >
            <span className="font-display text-xl font-bold tracking-[0.2em] text-white">FUEL</span>
            <span className="font-mono text-[9px] text-white/80 border border-white/30 px-1 rounded-sm align-super relative -top-2">®</span>
          </motion.div>

          {/* Central Nav Links */}
          <nav id="hero-nav" className="hidden md:flex items-center gap-10">
            {[
              { label: "Home", num: "01" },
              { label: "Portfolio", num: "02" },
              { label: "About", num: "03" },
              { label: "Contact", num: "04" },
            ].map((item, idx) => (
              <motion.a
                key={item.label}
                href={`#${item.label.toLowerCase()}`}
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: "easeOut" }}
                className="group relative flex items-start gap-1 font-sans text-[13px] tracking-[0.08em] text-white/85 hover:text-white transition-colors duration-300"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[9px] text-white/40 group-hover:text-white/80 transition-colors duration-300">{item.num}</span>
                <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-350 ease-out" />
              </motion.a>
            ))}
          </nav>

          {/* Meet the CEO Floating Card */}
          <motion.div
            id="ceo-card"
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative group bg-[#111111]/75 backdrop-blur-md border border-white/10 rounded-xl p-3 flex items-center gap-3 w-[230px] shadow-2xl z-40 hover:border-white/20 transition-all duration-300"
          >
            {/* Close/Minimize Button Indicator */}
            <div className="absolute top-2 right-2 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-white/30 group-hover:bg-white/60 transition-colors duration-300" />
              <X className="w-3 h-3 text-white/30 group-hover:text-white/60 cursor-pointer hover:text-white transition-colors duration-300" />
            </div>

            {/* CEO Avatar */}
            <img
              src="/src/assets/images/ceo_avatar_1784253262951.jpg"
              alt="Louisana KDE CEO"
              className="w-11 h-11 object-cover rounded-lg border border-white/10"
              referrerPolicy="no-referrer"
            />

            {/* Details */}
            <div className="flex flex-col select-none">
              <span className="font-sans text-[12px] font-semibold text-white tracking-wide">Meet the CEO</span>
              <span className="font-sans text-[11px] text-white/60 font-medium">Louisana KDE</span>
              <span className="font-mono text-[9px] text-white/40">CEO</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hero Central Layout */}
      <div className="absolute inset-0 flex flex-col justify-between px-6 sm:px-12 md:px-16 pt-32 pb-6 z-20 pointer-events-none">
        <div className="w-full h-full max-w-7xl mx-auto flex flex-col justify-between">
          {/* Left Column Content Area */}
          <motion.div
            id="hero-pitch"
            style={{ y: textY }}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start gap-6 max-w-[320px] pointer-events-auto mt-6"
          >
            <p className="font-sans text-[14px] sm:text-[15px] leading-[1.8] tracking-wide text-white/85">
              Pick a plan, submit a job request, and your <span className="font-medium text-white underline decoration-red-500/50 decoration-2 underline-offset-4">イメージ</span> will kickoff within 24 hours.
            </p>

            {/* Custom L-Bracket Explore Now Link */}
            <a
              href="#about-section"
              className="group relative flex items-center justify-between pl-3 pb-2 pt-1 pr-6 border-l border-b border-white/20 hover:border-white/60 transition-colors duration-300"
            >
              <span className="font-sans text-[13px] font-medium tracking-[0.12em] text-white/90 group-hover:text-white transition-colors duration-300">
                Explore Now
              </span>
              <ArrowUpRight className="w-4 h-4 text-white/60 absolute right-1 bottom-2.5 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>
          </motion.div>

          {/* Bottom Elements Row: Sidebar strategy items + Timeline indicator */}
          <div className="flex items-end justify-between w-full pb-20 md:pb-24 pointer-events-auto">
            {/* Bottom Left: Strategy Videography Branding */}
            <motion.div
              id="hero-categories"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
              className="flex flex-col items-start gap-1 font-sans"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-white/40">01/</span>
                <span className="text-[12px] font-semibold tracking-[0.12em] text-white/90 uppercase">Strategy</span>
              </div>
              <span className="text-[12px] tracking-[0.12em] text-white/60 uppercase pl-7">Videography</span>
              <span className="text-[12px] tracking-[0.12em] text-white/60 uppercase pl-7">Branding</span>
            </motion.div>

            {/* Bottom Right: Slide-ruler / Timestamp display */}
            <motion.div
              id="timeline-indicator"
              style={{ y: footerY, opacity: footerOpacity }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex items-center gap-4 text-white/50"
            >
              <span className="font-mono text-[10px] tracking-widest">© 2025</span>
              {/* Slide ruler line */}
              <div className="relative w-16 h-[20px] flex items-center">
                <div className="w-full h-[1px] bg-white/20" />
                {/* Ticks */}
                <div className="absolute left-0 w-[1px] h-2 bg-white/30" />
                <div className="absolute left-1/4 w-[1px] h-1 bg-white/20" />
                <div className="absolute left-2/4 w-[1px] h-3 bg-white/60" />
                <div className="absolute left-3/4 w-[1px] h-1 bg-white/20" />
                <div className="absolute right-0 w-[1px] h-2 bg-white/30" />
              </div>
              <span className="font-mono text-[10px] text-white">19°</span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Massive Display Title (FUEL X) at bottom */}
      <div className="absolute bottom-0 inset-x-0 w-full px-6 sm:px-12 md:px-16 pointer-events-none select-none z-20 overflow-hidden">
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex justify-between items-baseline w-full">
            <motion.h1
              id="giant-fuel"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[15vw] sm:text-[14vw] font-bold tracking-tighter text-white leading-[0.75] select-none"
            >
              FUEL
            </motion.h1>
            <motion.h1
              id="giant-x"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[15vw] sm:text-[14vw] font-bold text-white leading-[0.75] select-none"
            >
              X
            </motion.h1>
          </div>
        </div>
      </div>
    </section>
  );
}
