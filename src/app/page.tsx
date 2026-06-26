import Hero from "@/components/sections/Hero";
import WorkSection from "@/components/sections/WorkSection";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <WorkSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
