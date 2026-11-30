import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Work } from "@/components/sections/work";
import { Skills } from "@/components/sections/skills";
import { Lab } from "@/components/sections/lab";
import { Writing } from "@/components/sections/writing";
import { Contact } from "@/components/sections/contact";
import { ReadingProgress } from "@/components/case/case-client";

export default function Home() {
  return (
    <>
      <ReadingProgress />
      <Hero />
      <About />
      <Experience />
      <Work />
      <Skills />
      <Lab />
      <Writing />
      <Contact />
    </>
  );
}
