import { HeroSection } from "@/components/sections/hero-section";
import { TrustBar } from "@/components/sections/trust-bar";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { Pricing } from "@/components/sections/pricing";
import { FinalCta } from "@/components/sections/final-cta";

export default function HomePage() {
  return (
    <main className="bg-black">
      <HeroSection />
      <TrustBar />
      <HowItWorksSection />
      <FeaturesSection />
      <GallerySection />
      <Pricing />
      <FinalCta />

      {/* Footer */}
      <footer className="relative bg-black border-t border-white/5 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-emerald-500 flex items-center justify-center shadow-md shadow-emerald-500/20">
              <span className="text-white font-black text-sm leading-none">
                F
              </span>
            </div>
            <span className="text-white/30 text-sm">
              © 2026 Folio. All rights reserved.
            </span>
          </div>
          <div className="flex items-center gap-6 text-white/30 text-sm">
            <a href="#" className="hover:text-white/60 transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-white/60 transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-white/60 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
