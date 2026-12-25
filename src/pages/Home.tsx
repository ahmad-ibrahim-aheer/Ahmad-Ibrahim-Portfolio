import { Hero } from "../sections/Hero";
import { About } from "../sections/About";
import { Skills } from "../sections/Skills";
import { Projects } from "../sections/Projects";
import { AIML, PHPLaravel } from "../sections/Expertise";
import { GenerativeAI } from "../sections/GenerativeAI";
import { Leadership } from "../sections/Leadership";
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
      "Ahmad Ibrahim, Ahmad Ibrahim portfolio, software developer, University of Sargodha, React, AI, Machine Learning, Deep Learning, NLP, RAG, LangChain, Generative AI, LLM, Pakistan",
  });

  return (
    <main id="main-content">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <GitHubActivity />
      <AIML />
      <GenerativeAI />
      <Leadership />
      <Experience />
      <PHPLaravel />
      <Blog />
      <Contact />
    </main>
  );
}
