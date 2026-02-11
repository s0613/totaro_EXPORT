import { HeroSection } from "@/components/hero-section"
import { SalesLogic } from "@/components/sales-logic"
import { TeamSection } from "@/components/team-section"
import { ServiceFlow } from "@/components/service-flow"
import { ServiceFeatures } from "@/components/service-features" // New
import { ReferenceSection } from "@/components/reference-section"
import { ContactSection } from "@/components/contact-section"

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-cyan-500/30">
      <HeroSection />

      {/* Sales Logic (Persuasion) */}
      <SalesLogic />

      {/* Service Process */}
      <ServiceFlow />

      {/* Feature Details (New) */}
      <ServiceFeatures />

      {/* References */}
      <ReferenceSection />

      {/* About / Team Section */}
      <TeamSection />

      {/* Contact & Pricing */}
      <ContactSection />

      <footer className="py-8 bg-black border-t border-white/10 text-center text-gray-500 text-sm">
        <p>© 2026 Export Web Maker by TOTARO. All rights reserved.</p>
      </footer>
    </main>
  )
}
