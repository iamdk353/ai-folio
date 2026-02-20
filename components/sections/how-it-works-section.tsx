"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const steps = [
  {
    number: "01",
    title: "Upload Your Work",
    description:
      "Drag in your photos, illustrations, or design files. Any format. Any size. We handle the rest.",
    mockup: "upload",
  },
  {
    number: "02",
    title: "AI Designs Your Page",
    description:
      "Our AI studies your work, then assembles a layout, colour palette, and typography that perfectly frames your style.",
    mockup: "ai",
  },
  {
    number: "03",
    title: "Go Live in One Click",
    description:
      "Your portfolio is instantly published on your custom domain. Share it, and start getting seen.",
    mockup: "live",
  },
];

// Animated upload mockup
function UploadMockup() {
  return (
    <div className="w-full h-full flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <div className="border-2 border-dashed border-emerald-500/30 rounded-2xl p-8 flex flex-col items-center gap-4 bg-emerald-500/5">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-emerald-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
          <div className="text-white/60 text-sm text-center">
            Drop your work here
          </div>
          <div className="text-white/30 text-xs">
            JPG, PNG, PDF, MP4 supported
          </div>
        </div>
        {/* Mini image grid */}
        <div className="grid grid-cols-3 gap-2 mt-4">
          {[
            "from-amber-800 to-orange-900",
            "from-violet-800 to-purple-900",
            "from-emerald-800 to-teal-900",
          ].map((g, i) => (
            <motion.div
              key={i}
              className={`h-16 rounded-lg bg-gradient-to-br ${g} border border-white/10`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2 + 0.4, duration: 0.4 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Animated AI mockup
function AiMockup() {
  return (
    <div className="w-full h-full flex items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-3">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex gap-1">
            {[0, 0.2, 0.4].map((d) => (
              <motion.div
                key={d}
                className="w-2 h-2 rounded-full bg-emerald-500"
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 1, repeat: Infinity, delay: d }}
              />
            ))}
          </div>
          <span className="text-white/40 text-sm">
            AI is generating your Layout
          </span>
        </div>
        {/* Skeleton layout */}
        {[
          { w: "w-2/3", h: "h-8" },
          { w: "w-full", h: "h-32" },
          { w: "w-full", h: "h-4" },
          { w: "w-3/4", h: "h-4" },
          { w: "w-1/2", h: "h-4" },
        ].map((s, i) => (
          <motion.div
            key={i}
            className={`${s.w} ${s.h} rounded-lg bg-white/5 border border-white/8`}
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
        <div className="mt-4 flex gap-2">
          <div className="flex-1 h-24 rounded-xl bg-gradient-to-br from-emerald-900/50 to-emerald-800/20 border border-emerald-500/20" />
          <div className="flex-1 h-24 rounded-xl bg-gradient-to-br from-violet-900/50 to-violet-800/20 border border-violet-500/20" />
        </div>
      </div>
    </div>
  );
}

// Animated live mockup
function LiveMockup() {
  return (
    <div className="w-full h-full flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        {/* Browser chrome */}
        <div className="rounded-t-xl border border-white/10 bg-white/5 p-3 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
          </div>
          <div className="flex-1 bg-white/5 rounded-md px-3 py-1 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400" />
            <motion.span
              className="text-white/60 text-xs font-mono"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              arachen.portfolio.io
            </motion.span>
          </div>
        </div>
        {/* Page preview */}
        <div className="rounded-b-xl border border-t-0 border-white/10 bg-black/80 p-4 space-y-2">
          <div className="h-3 w-1/3 rounded bg-gradient-to-r from-emerald-500/60 to-emerald-400/30" />
          <div className="h-2 w-2/3 rounded bg-white/10" />
          <div className="h-2 w-1/2 rounded bg-white/8" />
          <div className="grid grid-cols-3 gap-1.5 mt-3">
            {[
              "from-amber-800/60",
              "from-violet-800/60",
              "from-emerald-800/60",
            ].map((g, i) => (
              <div
                key={i}
                className={`h-16 rounded-lg bg-gradient-to-br ${g} to-black/40`}
              />
            ))}
          </div>
        </div>
        {/* Live badge */}
        <motion.div
          className="mt-3 flex items-center justify-center gap-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-full px-4 py-1.5">
            <div className="w-2 h-2 rounded-full bg-green-400">
              <motion.div
                className="w-2 h-2 rounded-full bg-green-400"
                animate={{ scale: [1, 2, 1], opacity: [1, 0, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <span className="text-green-400 text-xs font-medium">
              Live & Published
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

const mockups = { upload: UploadMockup, ai: AiMockup, live: LiveMockup };

export function HowItWorksSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Sync the mockup panel to the 3 steps
  const step1Opacity = useTransform(scrollYProgress, [0, 0.25, 0.4], [1, 1, 0]);
  const step2Opacity = useTransform(
    scrollYProgress,
    [0.3, 0.45, 0.65],
    [0, 1, 0],
  );
  const step3Opacity = useTransform(scrollYProgress, [0.6, 0.75, 1], [0, 1, 1]);

  const opacities = [step1Opacity, step2Opacity, step3Opacity];

  return (
    <section
      ref={containerRef}
      className="relative bg-black"
      id="how-it-works"
      style={{ height: "280vh" }}
    >
      <div className="sticky top-0 h-screen overflow-hidden flex">
        {/* Top divider */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent z-20" />

        {/* Left: Step list */}
        <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 py-16 max-w-xl">
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-6">
              <span className="text-emerald-400 text-xs font-medium uppercase tracking-widest">
                How It Works
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              Three steps to{" "}
              <span className="italic text-emerald-400">live.</span>
            </h2>
          </motion.div>

          <div className="space-y-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                className="flex gap-6"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <div className="flex-none">
                  <div className="w-12 h-12 rounded-xl border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-center">
                    <span className="text-emerald-400 font-bold text-sm">
                      {step.number}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-px h-full bg-white/8 mx-auto mt-3" />
                  )}
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl mb-2">
                    {step.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Animated mockup panel */}
        <div className="hidden md:flex flex-1 items-center justify-center relative p-8 border-l border-white/5">
          {/* Glow */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[500px] h-[400px] rounded-full bg-emerald-500/5 blur-[100px]" />
          </div>

          <div className="relative w-full max-w-sm aspect-[4/5] rounded-3xl border border-white/10 bg-white/[0.02] overflow-hidden backdrop-blur">
            {steps.map((step, i) => {
              const MockupComponent =
                mockups[step.mockup as keyof typeof mockups];
              return (
                <motion.div
                  key={step.mockup}
                  className="absolute inset-0"
                  style={{ opacity: opacities[i] }}
                >
                  <MockupComponent />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
