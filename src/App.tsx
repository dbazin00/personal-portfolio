import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { PrinciplesSection } from "./components/PrinciplesSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { SelectedWork } from "./components/SelectedWork";
import { SkillsSection } from "./components/SkillsSection";
import { useRevealElements } from "./hooks/useRevealElements";

export default function App() {
  useRevealElements();

  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={() => document.getElementById("main-content")?.focus()}
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <SelectedWork />
        <ExperienceTimeline />
        <PrinciplesSection />
        <SkillsSection />
        <ProjectsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
