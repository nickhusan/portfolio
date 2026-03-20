import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { PapersSection } from "@/components/home/PapersSection";
import { ContactSection } from "@/components/home/ContactSection";
import { getAllPapers } from "@/lib/content";

export default function Home() {
  const papers = getAllPapers();

  return (
    <>
      <HeroSection />
      <AboutSection />
      <PapersSection papers={papers} />
      <ContactSection />
    </>
  );
}
