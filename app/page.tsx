import { projects } from "@/lib/content/projects";
import { SHOW_WRITING } from "@/lib/content/profile";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Education } from "@/components/sections/education";
import { Work } from "@/components/sections/work";
import { Skills } from "@/components/sections/skills";
import { Writing } from "@/components/sections/writing";
import { Contact } from "@/components/sections/contact";
import { ReadingProgress } from "@/components/case/case-client";

export default function Home() {
  return (
    <>
      <ReadingProgress />
      <Hero />
      <Work />
      <About />
      <Experience projectSlugs={projects.map((p) => p.slug)} />
      <Education />
      <Skills />
      {SHOW_WRITING && <Writing />}
      <Contact />
    </>
  );
}
