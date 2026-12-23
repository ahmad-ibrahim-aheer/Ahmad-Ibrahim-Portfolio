import { CalendarDays, MapPin, Users } from "lucide-react";
import { Reveal } from "../components/Animation";
import { SectionHeader } from "../components/SectionHeader";

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="shell">
        <SectionHeader
          number="05"
          subtitle="Community & events"
          title="Learning beyond the classroom."
          description="Taking part in collaborative technology events, meeting fellow builders, and learning by building under real-world constraints."
        />
        <div className="work-grid">
          <Reveal className="work-card" variant="slide">
            <div className="card-topline">
              <CalendarDays size={21} aria-hidden="true" />
              <span className="mono">2026</span>
            </div>
            <div className="eyebrow">AIR NEXUS 2026 · WEBATHON</div>
            <h3>Webathon Participant</h3>
            <p>
              Participated in AIR Nexus 2026 at Air University, Islamabad, as
              part of a student team. Collaborated on a webathon challenge
              focused on building an AI-powered web solution using React and an
              AI API.
            </p>
            <ul className="tag-list">
              <li>Team Collaboration</li>
              <li>React</li>
              <li>AI Integration</li>
              <li>Hackathon</li>
            </ul>
            <div className="event-meta">
              <span><MapPin size={14} aria-hidden="true" /> Air University, Islamabad</span>
              <span><Users size={14} aria-hidden="true" /> Student team</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
