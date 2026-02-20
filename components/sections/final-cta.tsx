"use client";

import { motion } from "motion/react";
import { ShimmerButton } from "@/components/shimmer-button";

const words = ["Your", "work", "deserves", "to", "be", "seen."];

export function FinalCta() {
  return (
    <section className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden">
      {/* Mirrored neon thread background (bookend of hero) */}
      <div className="absolute inset-0">
        <svg
          className="absolute inset-0 w-full h-full scale-x-[-1]"
          viewBox="0 0 1200 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="ctaPulse1" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(255,255,255,1)" />
              <stop offset="30%" stopColor="rgba(94,224,168,1)" />
              <stop offset="70%" stopColor="rgba(62,207,142,0.8)" />
              <stop offset="100%" stopColor="rgba(62,207,142,0)" />
            </radialGradient>
            <radialGradient id="ctaPulse2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
              <stop offset="25%" stopColor="rgba(94,224,168,0.9)" />
              <stop offset="60%" stopColor="rgba(45,168,110,0.7)" />
              <stop offset="100%" stopColor="rgba(45,168,110,0)" />
            </radialGradient>
            <linearGradient
              id="ctaThreadFade1"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="rgba(0,0,0,1)" />
              <stop offset="15%" stopColor="rgba(62,207,142,0.6)" />
              <stop offset="85%" stopColor="rgba(62,207,142,0.6)" />
              <stop offset="100%" stopColor="rgba(0,0,0,1)" />
            </linearGradient>
            <linearGradient
              id="ctaThreadFade2"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="rgba(0,0,0,1)" />
              <stop offset="12%" stopColor="rgba(94,224,168,0.5)" />
              <stop offset="88%" stopColor="rgba(94,224,168,0.5)" />
              <stop offset="100%" stopColor="rgba(0,0,0,1)" />
            </linearGradient>
            <filter id="ctaGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <g>
            {[
              {
                id: "c1",
                d: "M50 720 Q200 590 350 540 Q500 490 650 520 Q800 550 950 460 Q1100 370 1200 340",
                sw: 0.8,
                op: 0.6,
                dur: "4s",
                r: 2,
                p: "ctaPulse1",
                f: "ctaThreadFade1",
              },
              {
                id: "c2",
                d: "M80 730 Q250 620 400 570 Q550 520 700 550 Q850 580 1000 490 Q1150 400 1300 370",
                sw: 1.5,
                op: 0.5,
                dur: "5s",
                r: 3,
                p: "ctaPulse2",
                f: "ctaThreadFade2",
              },
              {
                id: "c3",
                d: "M20 710 Q180 580 320 530 Q460 480 600 510 Q740 540 880 450 Q1020 360 1200 330",
                sw: 1.2,
                op: 0.6,
                dur: "4.5s",
                r: 2.5,
                p: "ctaPulse1",
                f: "ctaThreadFade1",
              },
              {
                id: "c4",
                d: "M120 740 Q280 640 450 590 Q620 540 770 570 Q920 600 1070 510 Q1220 420 1350 390",
                sw: 0.6,
                op: 0.4,
                dur: "5.5s",
                r: 1.5,
                p: "ctaPulse2",
                f: "ctaThreadFade2",
              },
              {
                id: "c5",
                d: "M85 719 Q235 605 385 555 Q535 505 675 535 Q815 565 955 475 Q1095 385 1320 355",
                sw: 1.5,
                op: 0.7,
                dur: "4.1s",
                r: 3.2,
                p: "ctaPulse1",
                f: "ctaThreadFade1",
              },
              {
                id: "c6",
                d: "M50 720 Q195 750 350 710 Q505 670 645 690 Q785 710 925 650 Q1065 590 1200 340",
                sw: 1.0,
                op: 0.5,
                dur: "4.3s",
                r: 2.8,
                p: "ctaPulse2",
                f: "ctaThreadFade2",
              },
            ].map((t) => (
              <g key={t.id}>
                <path
                  id={t.id}
                  d={t.d}
                  stroke={`url(#${t.f})`}
                  strokeWidth={t.sw}
                  fill="none"
                  opacity={t.op}
                />
                <circle
                  r={t.r}
                  fill={`url(#${t.p})`}
                  opacity={1}
                  filter="url(#ctaGlow)"
                >
                  <animateMotion dur={t.dur} repeatCount="indefinite">
                    <mpath href={`#${t.id}`} />
                  </animateMotion>
                </circle>
              </g>
            ))}
          </g>
        </svg>
      </div>

      {/* Orange radial glow behind CTA */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[400px] rounded-full bg-emerald-500/10 blur-[120px]" />
      </div>

      {/* Top divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Word-by-word reveal headline */}
        <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
          {words.map((word, i) => (
            <motion.span
              key={i}
              className={`inline-block mr-[0.25em] ${word === "work" || word === "seen." ? "italic text-emerald-400" : ""}`}
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          ))}
        </h2>

        <motion.p
          className="text-white/50 text-lg md:text-xl mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          Join 12,400 creators who launched their portfolio this month.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1.0 }}
        >
          <ShimmerButton className="bg-emerald-500 hover:bg-emerald-600 text-white px-10 py-4 rounded-xl text-lg font-semibold shadow-2xl shadow-emerald-500/30">
            Start Building Free
          </ShimmerButton>
          <p className="text-white/30 text-sm">
            No credit card · Live in minutes · Cancel anytime
          </p>
        </motion.div>
      </div>

      {/* Bottom edge */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
