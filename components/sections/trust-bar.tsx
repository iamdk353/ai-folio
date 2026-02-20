"use client";

import { motion } from "motion/react";

const stats = [
  { value: "12,400+", label: "Portfolios Launched" },
  { value: "98%", label: "5-Star Reviews" },
  { value: "180+", label: "Countries" },
  { value: "< 3 min", label: "Avg. Build Time" },
];

const platforms = [
  "Behance",
  "Dribbble",
  "Adobe",
  "500px",
  "Unsplash",
  "Flickr",
  "DeviantArt",
  "ArtStation",
];

// Duplicate for seamless infinite scroll
const marqueeItems = [...platforms, ...platforms];

export function TrustBar() {
  return (
    <section className="relative bg-black py-16 overflow-hidden">
      {/* Subtle green glow bleeding in from hero above */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-emerald-500/5 to-transparent pointer-events-none" />

      {/* Stats Row */}
      <div className="max-w-5xl mx-auto px-6 mb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-white/50 text-sm tracking-wide uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-5xl mx-auto px-6 mb-10">
        <div className="flex items-center gap-4">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-white/30 text-xs uppercase tracking-widest">
            Loved by creators on
          </span>
          <div className="flex-1 h-px bg-white/10" />
        </div>
      </div>

      {/* Infinite Marquee */}
      <div className="relative overflow-hidden">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-12 items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ width: "max-content" }}
        >
          {marqueeItems.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex items-center gap-2 px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm whitespace-nowrap group hover:border-emerald-500/40 hover:bg-emerald-500/5 transition-all duration-300"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-500/50 group-hover:bg-emerald-500 transition-colors" />
              <span className="text-white/60 group-hover:text-white/90 text-sm font-medium transition-colors">
                {name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
