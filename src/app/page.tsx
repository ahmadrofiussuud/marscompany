import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return <><a className="skip-link" href="#main-content">Lewati ke konten utama</a><Header /><main id="main-content"><HeroSection /><AboutSection /><ServicesSection /><ProjectsSection /><ProcessSection /><ContactSection /></main><Footer /></>;
}

