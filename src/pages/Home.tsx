import { Hero } from "../sections/Hero";
import { About } from "../sections/About";
import { Skills } from "../sections/Skills";
import { Projects } from "../sections/Projects";
import { AIML, PHPLaravel } from "../sections/Expertise";
import { Experience } from "../sections/Experience";
import { Blog } from "../sections/Blog";
import { Contact } from "../sections/Contact";
import { GitHubActivity } from "../sections/GitHubActivity";
import { useSEO } from "../hooks/useSEO";
import { SITE } from "../data/site";
import { usePageNavigation } from "../hooks/usePageNavigation";

export function Home() {
  usePageNavigation();
  useSEO({
    title: SITE.title,
    description: SITE.description,
    keywords:
      "Ahmad Ibrahim, Ahmad Ibrahim portfolio, Ahmad Ibrahim software developer, Ahmad Ibrahim Pakistan, Ahmad Ibrahim Aheer, software developer in Sargodha, computer science student Sargodha, University of Sargodha student, React, Next.js, Node.js, PHP, Laravel, AI, Machine Learning, Python, Pakistan",
  });

  return (
    <main id="main-content">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <GitHubActivity />
      <AIML />
      <Experience />
      <PHPLaravel />
      <Blog />
      <Contact />
    </main>
  );
}
