import AboutSection from "@/components/about.section";
import HeroSection from "@/components/hero.section";
import NavSection from "@/components/nav.section";

export default function Home() {
  return (
    <main className="container mx-auto min-h-screen px-16">
      <NavSection/>
      <HeroSection/>
      <AboutSection />
    </main>
  );
}
