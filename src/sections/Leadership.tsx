import { Mic2, Users, Lightbulb, CalendarDays } from "lucide-react";
import { Reveal } from "../components/Animation";
import { SectionHeader } from "../components/SectionHeader";

const activities = [
  {
    icon: Mic2,
    title: "University Community Speaking",
    description:
      "Actively participating in university communities and speaking activities, sharing ideas, engaging with fellow students and contributing to conversations around technology and learning.",
    tags: ["Public Speaking", "Knowledge Sharing", "Student Engagement"],
  },
  {
    icon: Users,
    title: "Peer Community Engagement",
    description:
      "Connecting with students across university communities, exchanging technical perspectives and encouraging collaborative learning and participation in technology-focused activities.",
    tags: ["Community Participation", "Collaboration", "Peer Learning"],
  },
  {
    icon: Lightbulb,
    title: "Developer Community Vision",
    description:
      "Working towards a student-led developer community at the University of Sargodha, with a focus on AI, Google technologies, practical workshops and collaborative projects. This is a proposed initiative, not an officially recognized Google chapter.",
    tags: ["Community Building", "AI & Developer Education", "UOS"],
  },
];

export function Leadership() {
  return (
    <section id="leadership" className="section">
      <div className="shell">
        <SectionHeader
          number="06"
          subtitle="Leadership & community"
          title="Learning is better when shared."
          description="Contributing to university communities through speaking, student engagement and a commitment to making technical learning more collaborative."
        />
        <div className="work-grid leadership-grid">
          {activities.map(({ icon: Icon, title, description, tags }, i) => (
            <Reveal className="work-card" key={title} delay={i * 0.06}>
              <div className="card-topline">
                <Icon size={21} aria-hidden="true" />
                <span className="mono">0{i + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul className="tag-list">
                {tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
