import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { PapersSection } from "@/components/home/PapersSection";
import { ContactSection } from "@/components/home/ContactSection";
import { ReferencesSection } from "@/components/home/ReferencesSection";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { getAllPapers, getAllProjects } from "@/lib/content";
import { siteConfig } from "@/config/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.url,
  jobTitle: "Lead ML Engineer",
  affiliation: [
    { "@type": "Organization", name: "Senren, Inc." },
    { "@type": "Organization", name: "Kyoto University, Kurohashi Lab" },
  ],
  sameAs: [siteConfig.github, siteConfig.linkedin, siteConfig.twitter],
};

export default function Home() {
  const papers = getAllPapers();
  const projects = getAllProjects();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <SectionDivider />
      <AboutSection />
      <SectionDivider />
      <ExperienceSection />
      <SectionDivider />
      <ProjectsSection projects={projects} />
      <SectionDivider />
      <PapersSection papers={papers} />
      <SectionDivider />
      <ReferencesSection />
      <SectionDivider />
      <ContactSection />
    </>
  );
}
