/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CinematicHero } from "./components/ui/cinematic-landing-hero";
import { JourneySection } from "./components/ui/journey-section";
import { ManifestoSection } from "./components/ui/manifesto-section";
import { TimelineSection } from "./components/ui/timeline-section";
import { PortfolioSection } from "./components/ui/portfolio-section";
import { InitiativesSection } from "./components/ui/initiatives-section";
import { ContactSection } from "./components/ui/contact-section";
import { PhotoGallery } from "./components/ui/gallery";

export default function App() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#FDFDFB] selection:bg-zinc-900 selection:text-white">
      <CinematicHero
        brandName="TOVIHOTO AYEMI"
        tagline1="Serving Nagaland"
        tagline2="With Pride & Purpose"
        cardHeading="Leadership Built on Trust."
        metricValue={3}
        metricLabel="Terms as MLA"
      />

      {/* Narrative Sections */}
      <JourneySection />
      <ManifestoSection />
      <TimelineSection />
      <PortfolioSection />
      
      <PhotoGallery />

      <InitiativesSection />
      <ContactSection />

      {/* Footer */}
      <footer className="py-20 bg-zinc-900 border-t border-zinc-800 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.5em] mb-4 block">
            Member of Nagaland Legislative Assembly
          </span>
          <p className="text-zinc-400 font-medium mb-2">
            © 2026 H. TOVIHOTO AYEMI. All Rights Reserved.
          </p>
          <p className="text-[11px] text-zinc-600 mt-4 font-medium tracking-widest uppercase">
            Developed by{" "}
            <span className="text-amber-500 font-black">NIITI Technologies</span>
          </p>
        </div>
      </footer>
    </main>
  );
}