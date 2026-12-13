"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ExperienceSection from "@/components/ExperienceSection";
import ArsenalSection from "@/components/ArsenalSection";
import ProjectsSection from "@/components/ProjectsSection";
import CredentialsSection from "@/components/CredentialsSection";
import CertificatesSection from "@/components/CertificatesSection";
import BadgesSection from "@/components/BadgesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import CursorSpotlight from "@/components/CursorSpotlight";
import CyberParticles from "@/components/CyberParticles";

const SmoothScroll = dynamic(() => import("@/components/SmoothScroll"), { ssr: false });

export default function HomePage() {
  return (
    <SmoothScroll>
      <CyberParticles />
      <ScrollProgress />
      <CursorSpotlight />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ExperienceSection />
        <ArsenalSection />
        <ProjectsSection />
        <CredentialsSection />
        <CertificatesSection />
        <BadgesSection />
        <ContactSection />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
