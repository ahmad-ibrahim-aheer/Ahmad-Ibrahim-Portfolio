import { BrainCircuit, Database, Workflow, Sparkles } from "lucide-react";
import { Reveal } from "../components/Animation";
import { SectionHeader } from "../components/SectionHeader";

const topics = [
  {
    icon: Database,
    title: "Retrieval-Augmented Generation",
    description:
      "Understanding and working with RAG workflows that connect language models to external knowledge through document processing, retrieval, embeddings and contextual generation.",
    skills: ["RAG", "Chunking", "Vector Search", "Embeddings"],
  },
  {
    icon: Workflow,
    title: "LangChain & AI Workflows",
    description:
      "Building an understanding of LangChain components for composing model calls, retrieval pipelines, prompt templates and tool-connected workflows.",
    skills: ["LangChain", "Chains", "Retrievers", "Tool Calling"],
  },
  {
    icon: Sparkles,
    title: "LLMs & Generative AI",
    description:
      "Exploring how large language models are used through APIs, prompt design and structured interactions to create useful AI-powered applications.",
    skills: ["LLM APIs", "Prompt Engineering", "Structured Output", "AI Agents"],
  },
];

export function GenerativeAI() {
  return (
    <section id="generative-ai" className="section section-tinted">
      <div className="shell">
        <SectionHeader
          number="05"
          subtitle="Large language models"
          title="Building with language models."
          description="Exploring the systems around modern LLMs—from retrieval and orchestration to prompts, tools and AI-powered applications."
        />
        <div className="genai-intro">
          <Reveal>
            <div className="eyebrow cyan">GENERATIVE AI · LLM ENGINEERING</div>
            <h3>From model capability to useful systems.</h3>
            <p>
              My Generative AI learning and implementation work covers the
              building blocks used to connect language models with external
              knowledge, application logic and tools.
            </p>
          </Reveal>
          <Reveal className="genai-mark" variant="scale">
            <BrainCircuit size={42} aria-hidden="true" />
            <span>RETRIEVE</span>
            <span>ORCHESTRATE</span>
            <span>GENERATE</span>
          </Reveal>
        </div>
        <div className="work-grid genai-grid">
          {topics.map(({ icon: Icon, title, description, skills }, i) => (
            <Reveal className="work-card" key={title} delay={i * 0.06}>
              <div className="card-topline">
                <Icon size={21} aria-hidden="true" />
                <span className="mono">0{i + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul className="tag-list">
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
