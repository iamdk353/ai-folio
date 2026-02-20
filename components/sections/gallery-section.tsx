"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import useEmblaCarousel from "embla-carousel-react";

// Portfolio showcase entries €” use illustrative gradient placeholders to simulate artwork
const portfolios = [
  {
    name: "Aria Chen",
    specialty: "Landscape Photography",
    gradient: "from-amber-900 via-orange-800 to-yellow-900",
    accent: "#3ecf8e",
    description: "Golden hour canyonlands",
  },
  {
    name: "Marcus Veld",
    specialty: "Abstract Digital Art",
    gradient: "from-violet-900 via-purple-800 to-indigo-900",
    accent: "#8b5cf6",
    description: "Neon geometry series",
  },
  {
    name: "Sofia Reyes",
    specialty: "Street Photography",
    gradient: "from-slate-900 via-zinc-800 to-stone-900",
    accent: "#94a3b8",
    description: "Urban silence collection",
  },
  {
    name: "Kenji Aoto",
    specialty: "Nature & Wildlife",
    gradient: "from-emerald-900 via-green-800 to-teal-900",
    accent: "#10b981",
    description: "Forest light studies",
  },
  {
    name: "Lena Frost",
    specialty: "Portrait & Fashion",
    gradient: "from-rose-900 via-pink-800 to-fuchsia-900",
    accent: "#f43f5e",
    description: "Editorial expressions",
  },
  {
    name: "Dev Malhotra",
    specialty: "Architecture",
    gradient: "from-sky-900 via-blue-800 to-cyan-900",
    accent: "#0ea5e9",
    description: "Geometric perspectives",
  },
];

export function GallerySection() {
  const [emblaRef] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });

  return (
    <section className="relative bg-black py-24 overflow-hidden" id="gallery">
      {/* Top divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 mb-12">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-6">
            <span className="text-emerald-400 text-xs font-medium uppercase tracking-widest">
              Community
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            See what&apos;s{" "}
            <span className="italic text-emerald-400">possible.</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Real portfolios. Real creators. All built in under 3 minutes.
          </p>
        </motion.div>
      </div>

      {/* Carousel */}
      <div className="overflow-hidden select-none" ref={emblaRef}>
        <div className="flex gap-4 px-6 cursor-grab active:cursor-grabbing">
          {portfolios.map((portfolio, i) => (
            <motion.div
              key={portfolio.name}
              className="relative flex-none w-[320px] md:w-[380px] rounded-2xl overflow-hidden group"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              {/* Portfolio artwork placeholder */}
              <div
                className={`relative h-[440px] bg-gradient-to-br ${portfolio.gradient} flex items-center justify-center pointer-events-none`}
              >
                {/* Abstract art pattern */}
                <div className="absolute inset-0 opacity-30">
                  <svg
                    viewBox="0 0 400 500"
                    className="w-full h-full"
                    preserveAspectRatio="xMidYMid slice"
                  >
                    <defs>
                      <radialGradient id={`g${i}`} cx="50%" cy="50%" r="60%">
                        <stop
                          offset="0%"
                          stopColor={portfolio.accent}
                          stopOpacity="0.8"
                        />
                        <stop
                          offset="100%"
                          stopColor={portfolio.accent}
                          stopOpacity="0"
                        />
                      </radialGradient>
                    </defs>
                    <ellipse
                      cx="200"
                      cy="250"
                      rx="200"
                      ry="250"
                      fill={`url(#g${i})`}
                    />
                    <circle
                      cx="150"
                      cy="180"
                      r="80"
                      fill={portfolio.accent}
                      fillOpacity="0.15"
                    />
                    <circle
                      cx="280"
                      cy="320"
                      r="120"
                      fill={portfolio.accent}
                      fillOpacity="0.1"
                    />
                    <path
                      d="M0 300 Q100 200 200 250 Q300 300 400 200"
                      stroke={portfolio.accent}
                      strokeWidth="1"
                      fill="none"
                      strokeOpacity="0.4"
                    />
                    <path
                      d="M0 350 Q150 280 250 320 Q350 360 400 280"
                      stroke={portfolio.accent}
                      strokeWidth="0.8"
                      fill="none"
                      strokeOpacity="0.3"
                    />
                  </svg>
                </div>

                {/* Center initial */}
                <div className="relative z-10 text-center">
                  <div
                    className="w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center text-3xl font-bold text-white/90"
                    style={{
                      background: `${portfolio.accent}30`,
                      border: `1px solid ${portfolio.accent}40`,
                    }}
                  >
                    {portfolio.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="text-white/50 text-sm italic">
                    {portfolio.description}
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500" />
              </div>

              {/* Card footer */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black to-transparent p-6 pointer-events-none">
                <div className="text-white font-bold text-base">
                  {portfolio.name}
                </div>
                <div
                  className="text-sm mt-0.5"
                  style={{ color: portfolio.accent }}
                >
                  {portfolio.specialty}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Drag hint */}
      <motion.div
        className="flex items-center justify-center gap-2 mt-8 text-white/30 text-sm"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8 }}
      >
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M7 16l-4-4m0 0l4-4m-4 4h18"
          />
        </svg>
        Drag to explore
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M17 8l4 4m0 0l-4 4m4-4H3"
          />
        </svg>
      </motion.div>
    </section>
  );
}
