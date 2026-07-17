import { motion } from "motion/react";

export default function ArticlesSection() {
  const articles = [
    {
      id: "001",
      title: "Velocity Becomes",
      category: "Art Direction",
      year: "© 2025",
      image: "/src/assets/images/article_smiling_beauty_1784255497226.jpg",
    },
    {
      id: "002",
      title: "Way To Clearance",
      category: "Books",
      year: "© 2026",
      image: "/src/assets/images/article_sports_glasses_1784255509544.jpg",
    },
    {
      id: "003",
      title: "All Grapples",
      category: "Automotive",
      year: "© 2025",
      image: "/src/assets/images/article_motion_model_1784255530624.jpg",
    },
    {
      id: "004",
      title: "Flowers Love",
      category: "Gardening",
      year: "© 2026",
      image: "/src/assets/images/article_female_flowers_1784255540468.jpg",
    },
  ];

  return (
    <section
      id="articles"
      className="relative z-10 w-full bg-[#fafafa] text-[#0a0a0a] py-16 px-6 sm:px-12 md:px-16 flex flex-col select-none border-t border-[#0a0a0a]/5"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col">
        {/* Upper Layout Header Bar */}
        <div className="w-full border-t border-[#0a0a0a]/10 pt-4 flex items-center justify-between mb-16">
          <div className="flex items-center gap-2 font-mono text-xs text-[#0a0a0a]/60">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span>● 108</span>
          </div>

          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0a0a0a]/80">
            [Articles]
          </div>

          <div className="font-mono text-xs text-[#0a0a0a]/60">
            © 2025
          </div>
        </div>

        {/* 4-Column Horizontal Square Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {articles.map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col group cursor-pointer"
            >
              {/* Perfectly Square Image container with exactly 8px rounded corners */}
              <div className="relative aspect-square w-full overflow-hidden rounded-[8px] border border-[#0a0a0a]/10 bg-black/5 shadow-[0_8px_24px_rgba(0,0,0,0.03)] group-hover:shadow-[0_16px_32px_rgba(0,0,0,0.08)] transition-all duration-500 mb-4">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-104"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Minimalist lower Meta Details */}
              <div className="flex items-center justify-between w-full font-mono text-[10px] text-[#0a0a0a]/40 mb-1">
                <span>{article.id}</span>
                <span>{article.year}</span>
              </div>

              <div className="flex flex-col text-left">
                <h4 className="font-sans text-[15px] font-bold text-[#0a0a0a] group-hover:text-red-500 transition-colors duration-300">
                  {article.title}
                </h4>
                <span className="font-mono text-[9px] text-[#0a0a0a]/50 uppercase tracking-widest mt-0.5">
                  {article.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
