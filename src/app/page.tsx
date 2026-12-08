import { PreloaderCurtain } from "@/components/PreloaderCurtain";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSkillsSection } from "@/components/AboutSkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactFooterSection } from "@/components/ContactFooterSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-editorial-grid">
      {/* Split-Curtain Editorial Preloader (00% -> 100%) */}
      <PreloaderCurtain />

      {/* Interactive Morphing Custom Cursor (khusus desktop pointer, 0 beban di HP) */}
      <CustomCursor />

      {/* Garis progres scroll tipis di bagian paling atas layar */}
      <ScrollProgressBar />

      {/* Ambient Atmospheric Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(ellipse_75%_45%_at_50%_-15%,rgba(59,130,246,0.14),transparent)] dark:bg-[radial-gradient(ellipse_75%_45%_at_50%_-15%,rgba(124,58,237,0.18),transparent)]"
      />

      {/* Floating Glassmorphic Pill Dock Navbar with Blinking Cyber-Spirit Mascot */}
      <Navbar />

      {/* Main Editorial Narrative Flow */}
      <main>
        <HeroSection />
        <AboutSkillsSection />
        <ProjectsSection />
        <ContactFooterSection />
      </main>
    </div>
  );
}
