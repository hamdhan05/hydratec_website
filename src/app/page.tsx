"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import OnboardingAndPortals from "@/components/OnboardingAndPortals";
import ModulesAndGallery from "@/components/ModulesAndGallery";
import ComparisonAndEcosystem from "@/components/ComparisonAndEcosystem";
import DemoAndFooter from "@/components/DemoAndFooter";

export default function HomePage() {
  const [selectedService, setSelectedService] = useState<string>("");

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <Navbar />
      <main>
        <HeroSection />
        <OnboardingAndPortals onSelectDemoContext={setSelectedService} />
        <ModulesAndGallery />
        <ComparisonAndEcosystem onSelectService={setSelectedService} />
      </main>
      <DemoAndFooter preselectedService={selectedService} />
    </div>
  );
}
