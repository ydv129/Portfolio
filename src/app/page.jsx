import React from "react";
import { PageShell } from "@/components/templates/PageShell";
import { HeroSection } from "@/components/organisms/HeroSection";
import { AboutSection } from "@/components/organisms/AboutSection";
import { TechMarquee } from "@/components/organisms/TechMarquee";
import { ServicesSection } from "@/components/organisms/ServicesSection";
import { ProjectsSection } from "@/components/organisms/ProjectsSection";
import { ContactSection } from "@/components/organisms/ContactSection";

export default function HomePage() {
  return (
    <PageShell mode="home">
      <HeroSection />
      <AboutSection />
      <TechMarquee />
      <ServicesSection />
      <ProjectsSection />
      <ContactSection />
    </PageShell>
  );
}
