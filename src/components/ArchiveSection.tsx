import { motion } from "motion/react";

export default function ArchiveSection() {
  const archiveItems = [
    {
      year: "2025",
      name: "Outside",
      images: ["/src/assets/images/services_art_direction_1784254923314.jpg"],
    },
    {
      year: "2024",
      name: "Juvede",
      images: [
        "/src/assets/images/services_photography_1784254937839.jpg",
        "/src/assets/images/services_strategy_1784254952439.jpg",
        "/src/assets/images/services_creative_portrait_1784254905250.jpg",
      ],
    },
    {
      year: "2025",
      name: "Zaine",
      images: ["/src/assets/images/services_strategy_1784254952439.jpg"],
    },
    {
      year: "2024",
      name: "Wall Out",
      images: [
        "/src/assets/images/services_art_direction_1784254923314.jpg",
        "/src/assets/images/services_photography_1784254937839.jpg",
      ],
    },
    {
      year: "2019",
      name: "Geaton",
      images: [
        "/src/assets/images/services_strategy_1784254952439.jpg",
        "/src/assets/images/services_art_direction_1784254923314.jpg",
        "/src/assets/images/services_creative_portrait_1784254905250.jpg",
      ],
    },
    {
      year: "2020",
      name: "Skate",
      images: ["/src/assets/images/services_photography_1784254937839.jpg"],
    },
  ];

  return (
    <section
      id="archive"
      className="relative z-10 w-full bg-[#fafafa] text-[#0a0a0a] py-16 px-6 sm:px-12 md:px-16 flex flex-col select-none border-t border-[#0a0a0a]/5"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col">
        {/* Upper Layout Header Bar */}
        <div className="w-full border-t border-[#0a0a0a]/10 pt-4 flex items-center justify-between mb-12">
          <div className="flex items-center gap-2 font-mono text-xs text-[#0a0a0a]/60">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span>● 606</span>
          </div>

          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0a0a0a]/80">
            [Archive]
          </div>

          <div className="font-mono text-xs text-[#0a0a0a]/60">
            © 2025
          </div>
        </div>

        {/* Project List Table */}
        <div className="flex flex-col w-full border-b border-[#0a0a0a]/10">
          {archiveItems.map((item, index) => (
            <div
              key={index}
              className="group relative grid grid-cols-12 items-center py-6 sm:py-8 border-t border-[#0a0a0a]/10 hover:bg-[#0a0a0a]/[0.02] transition-colors duration-300 px-4 -mx-4"
            >
              {/* Year Column */}
              <div className="col-span-2 font-mono text-sm text-[#0a0a0a]/50">
                {item.year}
              </div>

              {/* Name Column */}
              <div className="col-span-5 sm:col-span-6">
                <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0a0a0a] group-hover:translate-x-2 transition-transform duration-300">
                  {item.name}
                </h3>
              </div>

              {/* Images Stack on Right Side */}
              <div className="col-span-5 sm:col-span-4 flex items-center justify-end gap-2 sm:gap-3 overflow-hidden">
                {item.images.map((imgUrl, imgIdx) => (
                  <div
                    key={imgIdx}
                    className="relative w-12 sm:w-16 md:w-20 aspect-video rounded-[4px] border border-[#0a0a0a]/10 overflow-hidden bg-black/5 shadow-sm transform group-hover:scale-105 transition-transform duration-500"
                    style={{ transitionDelay: `${imgIdx * 50}ms` }}
                  >
                    <img
                      src={imgUrl}
                      alt={`${item.name} preview ${imgIdx}`}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
