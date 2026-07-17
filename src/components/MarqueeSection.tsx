import { motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";

export default function MarqueeSection() {
  const brands = [
    { name: "SAVANNAH", type: "text" },
    { name: "Basel", type: "logo", icon: Check },
    { name: "Manila.", type: "text" },
    { name: "monaco", type: "logo", icon: Check },
    { name: "oslo.", type: "text" },
    { name: "SAVANNAH", type: "text" },
    { name: "Basel", type: "logo", icon: Check },
    { name: "Manila.", type: "text" },
    { name: "monaco", type: "logo", icon: Check },
    { name: "oslo.", type: "text" },
  ];

  // Tripled brand list to guarantee seamless infinite wrapping without gaps
  const marqueeList = [...brands, ...brands, ...brands];

  return (
    <section id="marquee" className="w-full bg-white py-12 overflow-hidden select-none border-t border-[#0a0a0a]/5">
      {/* Infinite scrolling marquee wrapper */}
      <div className="relative flex w-full">
        <div className="flex gap-8 md:gap-12 shrink-0 animate-marquee py-2 px-4 whitespace-nowrap">
          {marqueeList.map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="flex items-center justify-center bg-white border border-[#0a0a0a]/5 shadow-[0_4px_12px_rgba(0,0,0,0.02)] rounded-[8px] px-8 py-5 min-w-[180px] sm:min-w-[210px] h-[75px] transition-transform duration-300 hover:scale-[1.02]"
            >
              {brand.type === "logo" ? (
                <div className="flex items-center gap-2">
                  <span className="bg-[#0a0a0a] text-white p-1 rounded-sm">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                  <span className="font-display text-lg font-bold tracking-tight text-[#0a0a0a]">
                    {brand.name}
                  </span>
                </div>
              ) : (
                <span className="font-display text-lg font-bold tracking-tight text-[#0a0a0a]">
                  {brand.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
