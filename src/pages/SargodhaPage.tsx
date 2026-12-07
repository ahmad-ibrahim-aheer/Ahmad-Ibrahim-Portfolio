import { ArrowLeft, ArrowUpRight, Github, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "../components/Animation";
import { SARGODHA, SARGODHA_PATH } from "../data/sargodha";
import { SITE } from "../data/site";
import { useSEO } from "../hooks/useSEO";
import { usePageNavigation } from "../hooks/usePageNavigation";

export function SargodhaPage() {
  usePageNavigation();
  useSEO({
    title: SARGODHA.title,
    description: SARGODHA.description,
    keywords:
      "software developer in Sargodha, computer science student Sargodha, University of Sargodha student, AI ML developer Sargodha, Ahmad Ibrahim Sargodha, Ahmad Ibrahim University of Sargodha, Ahmed Ibrahim Sargodha, Ahmed Ibrahim software developer",
    path: SARGODHA_PATH,
  });
  return (
    <main id="main-content" className="blog-page">
      <div className="shell article-shell">
        <Link to="/" className="text-link">
          <ArrowLeft size={16} /> Back to portfolio
        </Link>
        <Reveal>
          <div className="eyebrow">AHMAD IBRAHIM · SARGODHA, PAKISTAN</div>
          <h1>{SARGODHA.heading}</h1>
          <p className="large-copy muted">{SARGODHA.intro}</p>
        </Reveal>
        <div className="article-list">
          {SARGODHA.sections.map((section) => (
            <article id={section.id} key={section.id} className="article-card">
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </article>
          ))}
          <article className="article-card" id="quick-facts">
            <h2>Quick facts</h2>
            <dl className="fact-list">
              {SARGODHA.facts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <div className="article-foot">
              <a className="text-link" href={`mailto:${SITE.email}`}>
                <Mail size={15} /> Email Ahmad <ArrowUpRight size={15} />
              </a>
              <a
                className="text-link"
                href={SITE.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={15} /> GitHub <ArrowUpRight size={15} />
              </a>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
