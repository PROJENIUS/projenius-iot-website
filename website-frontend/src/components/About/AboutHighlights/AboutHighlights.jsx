import { Award, Building2, Milestone, Sparkles, ArrowRight } from "lucide-react";
import { openEnquireModal } from "../../EnquireModal/EnquireModal.jsx";
import "./AboutHighlights.css";

const JOURNEY_MILESTONES = [
  { year: "2022", title: "ProJenius Founded", desc: "Started with a mission to make IoT, Robotics, and STEM hands-on for every student." },
  { year: "2023", title: "100+ School Workshops", desc: "Expanded across schools and colleges with practical hardware kits and mentor-led labs." },
  { year: "2024", title: "3D Printing & STEM Kits", desc: "Launched custom 3D printed robotics enclosures, STEM modules, and institutional lab setups." },
  { year: "2025", title: "5,000+ Student Builders", desc: "Empowered thousands of learners to build real-world IoT, AI, and automation projects." },
];

const ACHIEVEMENTS = [
  "Recognized for hands-on STEM & Robotics curriculum innovation",
  "50+ institutional lab and workshop collaborations",
  "120+ real-world student hardware & AI prototypes built",
  "98% student & educator satisfaction across live bootcamps",
];

const COLLABORATIONS = [
  "K-12 Schools & STEM Academies",
  "Engineering & Polytechnic Colleges",
  "Innovation & Tinkering Labs",
  "Industry & Hardware Mentors",
];

export default function AboutHighlights() {
  return (
    <section className="about-highlights-section">
      <div className="about-highlights-container">
        {/* Our Journey */}
        <div className="about-highlights-block">
          <div className="about-highlights-header">
            <span className="about-highlights-badge"><Milestone size={15} /> Our Journey</span>
            <h2>Company Milestones &amp; Growth</h2>
          </div>
          <div className="about-journey-grid">
            {JOURNEY_MILESTONES.map((m) => (
              <div key={m.year} className="about-journey-card card">
                <span className="about-journey-year">{m.year}</span>
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Our Achievements & Collaborations */}
        <div className="about-two-col">
          <div className="about-panel card">
            <span className="about-highlights-badge"><Award size={15} /> Our Achievements</span>
            <h3>Awards, Recognitions &amp; Impact</h3>
            <ul className="about-highlights-list">
              {ACHIEVEMENTS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="about-panel card">
            <span className="about-highlights-badge"><Building2 size={15} /> Our Collaborations</span>
            <h3>Institutions &amp; Partners</h3>
            <ul className="about-highlights-list">
              {COLLABORATIONS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Partner with ProJenius CTA */}
        <div className="about-partner-cta">
          <div>
            <span className="about-highlights-badge"><Sparkles size={15} /> Partner with ProJenius</span>
            <h3>Bring Hands-On IoT, Robotics &amp; AI to Your Institution</h3>
            <p>Collaborate with ProJenius for workshops, STEM labs, and custom hardware kits.</p>
          </div>
          <button type="button" className="pj-btn-coral about-partner-btn" onClick={() => openEnquireModal("Institutional")}>
            <span>Partner with ProJenius</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
