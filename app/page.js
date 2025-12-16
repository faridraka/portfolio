import AboutSection from "@/components/about.section";
import ContactSection from "@/components/contact.section";
import HeroSection from "@/components/hero.section";
import NavSection from "@/components/nav.section";
import ProjectSection from "@/components/project.section";
import SkillSection from "@/components/skill.section";

export default function Home() {
  return (
    <main className="container mx-auto min-h-screen px-4 sm:px-8 lg:px-12 xl:px-20">
      <NavSection/>
      <HeroSection/>
      <AboutSection />
      <SkillSection/>
      <ProjectSection />
      <ContactSection />
    </main>
  );
}
