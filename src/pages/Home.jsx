import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { SkillsSection } from "../components/SkillsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";
import { lazy, Suspense, useEffect } from "react";
import emailjs from "@emailjs/browser";

// Three.js est lourd : le fond animé est chargé à part, après le contenu.
const GradientBackground = lazy(() => import("@/components/GradientBackground"));

export const Home = () => {
  useEffect(() => {
    emailjs.init(import.meta.env.EMAIL_JS_PUBLIC_KEY);
  }, []);

  return (
    // isolate : le fond (en -z-10) passe derrière le contenu sans disparaître sous bg-background.
    <div className="isolate min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Background Effects */}
      <Suspense fallback={null}>
        <GradientBackground />
      </Suspense>

      {/* Navbar */}
      <Navbar />
      {/* Main Content */}
      <main>
        <HeroSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};
