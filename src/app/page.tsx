import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Build } from "@/components/sections/Build";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Beyond } from "@/components/sections/Beyond";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { CurrentlyExploring } from "@/components/sections/CurrentlyExploring";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Build />
      <Projects />
      <Skills />
      <Beyond />
      <Education />
      <Experience />
      <CurrentlyExploring />
      <Contact />
    </>
  );
}
