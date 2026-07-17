import { ArrowUpRight } from "lucide-react";

export default function ContactsSection() {
  const links = [
    { label: "Home", num: "01", href: "#hero" },
    { label: "Portfolio", num: "02", href: "#portfolio" },
    { label: "About", num: "03", href: "#about-section" },
    { label: "Contact", num: "04", href: "#contact" },
  ];

  return (
    <footer
      id="contact"
      className="relative z-10 w-full bg-[#0a0a0a] text-white pt-24 pb-12 px-6 sm:px-12 md:px-16 flex flex-col select-none"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col">
        {/* Main Footer Contacts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-16 border-b border-white/10">
          
          {/* Left Column: Let's Work Together Heading & Mail */}
          <div className="lg:col-span-7 flex flex-col items-start gap-4">
            <span className="font-mono text-xs text-white/45 tracking-widest uppercase">
              Let's work together
            </span>
            <a
              href="mailto:sayhi@aetherstudio.com"
              className="font-display text-[7.5vw] sm:text-[5vw] lg:text-[3.2rem] font-bold tracking-tighter text-white hover:text-red-400 transition-colors duration-300 break-all leading-none"
            >
              sayhi@aetherstudio.com
            </a>

            {/* L-bracket Contact button */}
            <div className="mt-8">
              <a
                href="mailto:sayhi@aetherstudio.com"
                className="group relative flex items-center justify-between pl-3 pb-2 pt-1 pr-6 border-l border-b border-white/20 hover:border-white/60 transition-colors duration-300"
              >
                <span className="font-sans text-[13px] font-medium tracking-[0.12em] text-white/85 group-hover:text-white transition-colors duration-300">
                  Contact Now
                </span>
                <ArrowUpRight className="w-4 h-4 text-white/50 absolute right-1 bottom-2.5 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Right Column: Mini Sitemap Navigation */}
          <div className="lg:col-span-5 flex flex-col w-full divide-y divide-white/10 lg:pl-12">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group flex items-center justify-between py-4 hover:translate-x-1.5 transition-transform duration-300"
              >
                <span className="font-sans text-sm sm:text-base font-semibold text-white/90 group-hover:text-white">
                  {link.label}
                </span>
                <span className="font-mono text-[10px] text-white/30 group-hover:text-red-400">
                  {link.num}
                </span>
              </a>
            ))}
          </div>

        </div>

        {/* Brand Giant Display Footer bottom row */}
        <div className="flex flex-col w-full pt-12">
          {/* Huge FUEL X Brand Typographic Text */}
          <div className="w-full flex items-center justify-between overflow-hidden relative">
            <h1 className="font-display text-[15vw] font-black tracking-tighter text-white select-none leading-none -mb-3">
              ÆTHER X
            </h1>
            
            <div className="flex flex-col items-end text-right justify-end h-full">
              <span className="font-mono text-[11px] text-white/45 select-none">
                © 2025
              </span>
              <span className="font-mono text-[9px] text-white/25 mt-1 select-none tracking-widest uppercase">
                Premium Agency Model
              </span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
