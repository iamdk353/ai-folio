"use client";

import { useRef, useState, useCallback } from "react";
import { motion } from "motion/react";
import {
  Sparkles,
  Rocket,
  Users,
  Globe,
  BarChart2,
  Smartphone,
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI Layout Engine",
    description:
      "Describe your style in one sentence. Watch your portfolio come alive with perfectly chosen layouts, type, and colour.",
    size: "large", // spans 2 rows
    accent: true,
  },
  {
    icon: Rocket,
    title: "One-Click Publish",
    description:
      "No hosting config. No DNS headaches. Hit publish €” and you're live.",
    size: "normal",
    accent: false,
  },
  {
    icon: Users,
    title: "Community Gallery",
    description:
      "Get discovered by 12K+ creatives. The community feeds you clients.",
    size: "normal",
    accent: false,
  },
  {
    icon: Globe,
    title: "Custom Domain",
    description: "Your name, your URL. yourname.com €” always.",
    size: "normal",
    accent: false,
  },
  {
    icon: BarChart2,
    title: "Analytics Dashboard",
    description:
      "See who's viewing your work, where they're from, and what they love most.",
    size: "normal",
    accent: false,
  },
  {
    icon: Smartphone,
    title: "Mobile ‘Perfect",
    description:
      "Every portfolio adapts beautifully to any screen size, automatically.",
    size: "normal",
    accent: false,
  },
];

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [glowPos, setGlowPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setGlowPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  const Icon = feature.icon;

  return (
    <motion.div
      ref={cardRef}
      className={`cursor-none relative rounded-2xl border bg-white/[0.03] p-6 overflow-hidden cursor-default group
        ${feature.accent ? "md:row-span-2 border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-transparent" : "border-white/8 hover:border-white/15"}
        ${index === 0 ? "" : ""}
      `}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Cursor spotlight glow */}
      {isHovered && (
        <div
          className="absolute pointer-events-none z-0 transition-opacity duration-300"
          style={{
            left: glowPos.x,
            top: glowPos.y,
            width: 240,
            height: 240,
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(circle, rgba(62,207,142,0.15) 0%, transparent 70%)",
          }}
        />
      )}

      {/* Accent card animated glow orb */}
      {feature.accent && (
        <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-emerald-500/15 blur-[60px] pointer-events-none" />
      )}

      {/* Content */}
      <div className="relative z-10">
        <div
          className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-5 ${feature.accent ? "bg-emerald-500/20 text-emerald-400" : "bg-white/8 text-white/70 group-hover:bg-white/12 group-hover:text-white"} transition-all duration-300`}
        >
          <Icon className="w-6 h-6" />
        </div>

        <h3
          className={`font-bold text-lg mb-3 ${feature.accent ? "text-white" : "text-white/90"}`}
        >
          {feature.title}
        </h3>

        <p
          className={`text-sm leading-relaxed ${feature.accent ? "text-white/60" : "text-white/40 group-hover:text-white/60"} transition-colors duration-300`}
        >
          {feature.description}
        </p>

        {/* AI feature prompt demo */}
        {feature.accent && (
          <div className="mt-8 rounded-xl border border-emerald-500/20 bg-black/40 p-4 backdrop-blur">
            <div className="text-white/30 text-xs mb-2 uppercase tracking-widest">
              Try it
            </div>
            <div className="text-white/80 text-sm font-mono">
              <TypingDemo />
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

const prompts = [
  '"Dark moody landscape photography..."',
  '"Bright minimalist art portfolio..."',
  '"Bold street photography zine..."',
  '"Soft dreamy nature photography..."',
];

function TypingDemo() {
  const [promptIndex, setPromptIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [phase, setPhase] = useState<"typing" | "pause" | "erasing">("typing");

  // Simple CSS-based cycling via opacity trick €” uses the animation to cycle between prompts
  return (
    <div className="flex items-center gap-2">
      <span className="text-emerald-400/60">†’</span>
      <span className="text-white/70 italic">{prompts[0]}</span>
      <span className="inline-block w-0.5 h-4 bg-emerald-400 animate-pulse" />
    </div>
  );
}

export function FeaturesSection() {
  return (
    <section
      className="relative bg-black py-24 px-6 overflow-hidden"
      id="features"
    >
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto ">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-6">
            <span className="text-emerald-400 text-xs font-medium uppercase tracking-widest">
              Features
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Why creators{" "}
            <span className="italic text-emerald-400">love it.</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Everything you need to go from scattered files to a published,
            professional portfolio.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[minmax(200px,auto)] ">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
