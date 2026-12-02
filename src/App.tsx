import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./sections/HeroSection";
import { ServicesSection } from "./sections/ServicesSection";
import { WhyZoriqSection } from "./sections/WhyZoriqSection";
import { PortfolioSection } from "./sections/PortfolioSection";
import { ProcessSection } from "./sections/ProcessSection";
import { PricingSection } from "./sections/PricingSection";
import { AboutSection } from "./sections/AboutSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";
import { ContactSection } from "./sections/ContactSection";
import { FooterSection } from "./sections/FooterSection";
import { PortfolioModal } from "./components/PortfolioModal";
import { LegalDocType, LegalModal } from "./components/LegalModal";
import { PortfolioItem } from "./data/agencyData";

export function App() {
  const [selectedService, setSelectedService] = useState<string>("");
  const [selectedBudget, setSelectedBudget] = useState<string>("");
  const [activeProject, setActiveProject] = useState<PortfolioItem | null>(
    null
  );
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  const scrollToContactWithService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContactWithPlan = (planLabel: string) => {
    setSelectedBudget(planLabel);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-midnight text-softwhite selection:bg-electric/30 selection:text-cyan">
        <Navbar />

        <main>
          <HeroSection />
          <ServicesSection onSelectService={scrollToContactWithService} />
          <WhyZoriqSection />
          <PortfolioSection onSelectProject={setActiveProject} />
          <ProcessSection />
          <PricingSection onSelectPlan={scrollToContactWithPlan} />
          <AboutSection />
          <TestimonialsSection />
          <ContactSection
            preselectedService={selectedService}
            preselectedBudget={selectedBudget}
          />
        </main>

        <FooterSection
          onOpenLegal={setLegalDoc}
          onSelectService={scrollToContactWithService}
        />

        <PortfolioModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onStartSimilar={scrollToContactWithService}
        />

        <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
      </div>
    </MotionConfig>
  );
}

export default App;
