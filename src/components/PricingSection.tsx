import { motion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";

export default function PricingSection() {
  const plans = [
    {
      id: "starter",
      name: "Starter",
      description: "Essential design support for new brands taking the first step.",
      price: "999",
      period: "/ Month",
      darkTheme: false,
      benefits: [
        "Custom-crafted visual identity",
        "Responsive, modern website design",
        "High-quality imagery and production",
      ],
    },
    {
      id: "professional",
      name: "Professional",
      description: "Ideal for brands seeking refined systems and digital presence.",
      price: "7299",
      period: "/ Month",
      darkTheme: false,
      benefits: [
        "Custom-crafted visual identity",
        "Responsive, modern website design",
        "High-quality imagery and production",
        "Structured layouts with clean typography",
        "Conversion-focused page strategy",
        "Fast, optimized performance setup",
      ],
    },
    {
      id: "elite",
      name: "Elite",
      description: "High-touch and a fully crafted brand experience by Æther.",
      price: "10999",
      period: "/ Month",
      darkTheme: true,
      benefits: [
        "Custom-crafted visual identity",
        "Responsive, modern website design",
        "High-quality imagery and production",
        "Structured layouts with clean typography",
        "Conversion-focused page strategy",
        "Fast, optimized performance setup",
        "Seamless CMS and organization",
        "Dedicated support for revisions",
      ],
    },
  ];

  return (
    <section
      id="pricing"
      className="relative z-10 w-full min-h-screen bg-[#fafafa] text-[#0a0a0a] py-24 px-6 sm:px-12 md:px-16 flex flex-col select-none border-t border-[#0a0a0a]/5"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col">
        {/* Upper Layout Header Bar */}
        <div className="w-full border-t border-[#0a0a0a]/10 pt-4 flex items-center justify-between mb-16 sm:mb-24">
          <div className="flex items-center gap-2 font-mono text-xs text-[#0a0a0a]/60">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span>● 404</span>
          </div>

          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0a0a0a]/80">
            [Pricing]
          </div>

          <div className="font-mono text-xs text-[#0a0a0a]/60">
            © 2025
          </div>
        </div>

        {/* 3-Column Plan Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pb-20">
          {plans.map((plan, index) => {
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col justify-between p-8 sm:p-10 rounded-[8px] border transition-all duration-500 shadow-[0_8px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.06)] ${
                  plan.darkTheme
                    ? "bg-[#0a0a0a] text-white border-white/10"
                    : "bg-white text-[#0a0a0a] border-[#0a0a0a]/5"
                }`}
              >
                {/* Upper Details */}
                <div className="flex flex-col">
                  {/* Plan Name */}
                  <h3 className="font-display text-2xl font-bold tracking-tight mb-2">
                    {plan.name}
                  </h3>
                  {/* Plan Description */}
                  <p
                    className={`font-sans text-xs leading-relaxed mb-8 ${
                      plan.darkTheme ? "text-white/60" : "text-[#0a0a0a]/60"
                    }`}
                  >
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="font-sans text-lg font-bold align-top relative -top-4 mr-0.5">$</span>
                    <span className="font-display text-5xl sm:text-6xl font-black tracking-tight">
                      {plan.price}
                    </span>
                    <span
                      className={`font-sans text-xs ml-1 font-medium ${
                        plan.darkTheme ? "text-white/40" : "text-[#0a0a0a]/40"
                      }`}
                    >
                      {plan.period}
                    </span>
                  </div>

                  {/* L-bracketed Join Us button */}
                  <div className="mb-10">
                    <a
                      href="#contact"
                      className={`group relative flex items-center justify-between pl-3 pb-2 pt-1 pr-6 border-l border-b transition-colors duration-300 ${
                        plan.darkTheme
                          ? "border-white/20 hover:border-white/80"
                          : "border-[#0a0a0a]/20 hover:border-[#0a0a0a]/80"
                      }`}
                    >
                      <span
                        className={`font-sans text-[13px] font-medium tracking-[0.12em] transition-colors duration-300 ${
                          plan.darkTheme
                            ? "text-white/80 group-hover:text-white"
                            : "text-[#0a0a0a]/80 group-hover:text-[#0a0a0a]"
                        }`}
                      >
                        Join Us Now
                      </span>
                      <ArrowUpRight
                        className={`w-4 h-4 absolute right-1 bottom-2.5 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          plan.darkTheme ? "text-white/50 group-hover:text-white" : "text-[#0a0a0a]/50 group-hover:text-[#0a0a0a]"
                        }`}
                      />
                    </a>
                  </div>
                </div>

                {/* Benefits List */}
                <div className="flex flex-col border-t pt-8 border-current/10">
                  <span
                    className={`font-sans text-xs font-bold uppercase tracking-wider mb-6 ${
                      plan.darkTheme ? "text-white/80" : "text-[#0a0a0a]/80"
                    }`}
                  >
                    What's Included
                  </span>
                  <ul className="flex flex-col gap-4">
                    {plan.benefits.map((benefit, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3">
                        <Plus
                          className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                            plan.darkTheme ? "text-white/40" : "text-[#0a0a0a]/40"
                          }`}
                        />
                        <span
                          className={`font-sans text-xs sm:text-[13px] leading-normal ${
                            plan.darkTheme ? "text-white/70" : "text-[#0a0a0a]/70"
                          }`}
                        >
                          {benefit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
