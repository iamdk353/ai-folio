"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check } from "lucide-react";
import { ShimmerButton } from "@/components/shimmer-button";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Free",
    monthlyPrice: 0,
    annualPrice: 0,
    tagline: "For hobbyists & explorers",
    features: [
      "1 portfolio",
      "10 limited templates",
      "Subdomain (yourname.portfolio.io)",
      "Basic analytics",
      "Community gallery listing",
    ],
    cta: "Get Started Free",
    highlighted: false,
  },
  {
    name: "Pro",
    monthlyPrice: 12,
    annualPrice: 9,
    tagline: "For serious creators",
    features: [
      "Unlimited portfolios",
      "All premium templates",
      "Custom domain included",
      "Advanced analytics & insights",
      "AI Layout Engine",
      "Priority community placement",
      "Remove branding",
    ],
    cta: "Start Pro Trial",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Studio",
    monthlyPrice: 29,
    annualPrice: 22,
    tagline: "For agencies & teams",
    features: [
      "Everything in Pro",
      "10 team seats",
      "White-label branding",
      "Client management dashboard",
      "Priority support",
      "Custom integrations",
      "Bulk export",
    ],
    cta: "Start Studio Trial",
    highlighted: false,
  },
];

export function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section
      className="relative bg-black py-24 px-6 overflow-hidden"
      id="pricing"
    >
      {/* Faint grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Orange core glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full bg-emerald-500/5 blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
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
              Pricing
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Simple, honest{" "}
            <span className="italic text-emerald-400">pricing.</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto mb-10">
            Start free. Upgrade when you're ready. No surprises.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-full p-1">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${!annual ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30" : "text-white/50 hover:text-white"}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${annual ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30" : "text-white/50 hover:text-white"}`}
            >
              Annual
              <span className="ml-2 text-xs text-green-400 font-semibold">
                €“25%
              </span>
            </button>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl p-8 border transition-all duration-500 ${
                plan.highlighted
                  ? "bg-gradient-to-b from-emerald-500/10 to-black border-emerald-500/60 shadow-[0_0_30px_rgba(62,207,142,0.15)]"
                  : "bg-white/[0.03] border-white/10 hover:border-white/20"
              }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              {/* Top accent line for highlighted card */}
              {plan.highlighted && (
                <div className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent pointer-events-none" />
              )}

              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-emerald-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg shadow-emerald-500/40 uppercase tracking-wider">
                    {plan.badge}
                  </div>
                </div>
              )}

              {/* Plan header */}
              <div className="mb-8">
                <div className="text-white font-bold text-xl mb-1">
                  {plan.name}
                </div>
                <div className="text-white/40 text-sm mb-6">{plan.tagline}</div>
                <div className="flex items-end gap-1">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={annual ? "annual" : "monthly"}
                      className="text-5xl font-bold text-white"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.25 }}
                    >
                      ${annual ? plan.annualPrice : plan.monthlyPrice}
                    </motion.span>
                  </AnimatePresence>
                  <span className="text-white/40 text-sm mb-2">/mo</span>
                </div>
                {annual && plan.monthlyPrice > 0 && (
                  <div className="text-green-400 text-xs mt-1">
                    Save ${(plan.monthlyPrice - plan.annualPrice) * 12}/yr
                  </div>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${plan.highlighted ? "bg-emerald-500/20" : "bg-white/10"}`}
                    >
                      <Check
                        className={`w-3 h-3 ${plan.highlighted ? "text-emerald-400" : "text-white/60"}`}
                      />
                    </div>
                    <span className="text-white/70 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              {plan.highlighted ? (
                <ShimmerButton className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-xl font-semibold text-sm shadow-xl shadow-emerald-500/30">
                  {plan.cta}
                </ShimmerButton>
              ) : (
                <Button className="w-full bg-white/10 hover:bg-white/15 text-white border border-white/10 py-3 rounded-xl font-semibold text-sm backdrop-blur">
                  {plan.cta}
                </Button>
              )}
            </motion.div>
          ))}
        </div>

        {/* Footer note */}
        <motion.p
          className="text-center text-white/30 text-sm mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          14-day free trial on all paid plans· No credit card required · Cancel
          anytime
        </motion.p>
      </div>
    </section>
  );
}
