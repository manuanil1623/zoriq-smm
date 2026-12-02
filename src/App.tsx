import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { PointerGlowAndBlur } from "./components/PointerGlowAndBlur";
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
import { ServicePriceModal } from "./components/ServicePriceModal";
import { BrochureModal } from "./components/BrochureModal";
import { PortfolioItem, ServiceItem } from "./data/agencyData";

export function App() {
  const [selectedService, setSelectedService] = useState<string>("");
  const [selectedBudget, setSelectedBudget] = useState<string>("");
  const [activeProject, setActiveProject] = useState<PortfolioItem | null>(
    null
  );
  const [activeServicePrice, setActiveServicePrice] =
    useState<ServiceItem | null>(null);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  const scrollToContactWithService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContactWithPlan = (planLabel: string) => {
    setSelectedBudget(planLabel);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050203] text-white">
        <PointerGlowAndBlur />
        <Navbar />

        <main className="relative z-[1]">
          <HeroSection onOpenBrochure={() => setBrochureOpen(true)} />
          <ServicesSection onViewPrices={setActiveServicePrice} />
          <WhyZoriqSection />
          <PortfolioSection onSelectProject={setActiveProject} />
          <ProcessSection />
          <PricingSection
            onSelectPlan={scrollToContactWithPlan}
            onOpenBrochure={() => setBrochureOpen(true)}
          />
          <AboutSection />
          <TestimonialsSection />
          <ContactSection
            preselectedService={selectedService}
            preselectedBudget={selectedBudget}
          />
        </main>

        <FooterSection
          onOpenLegal={setLegalDoc}
          onViewServicePrices={setActiveServicePrice}
          onOpenBrochure={() => setBrochureOpen(true)}
        />

        <ServicePriceModal
          service={activeServicePrice}
          onClose={() => setActiveServicePrice(null)}
          onRequestQuote={scrollToContactWithService}
          onOpenBrochure={() => setBrochureOpen(true)}
        />

        <BrochureModal
          open={brochureOpen}
          onClose={() => setBrochureOpen(false)}
          onRequestQuote={scrollToContact}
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
