import { School, GraduationCap, Wrench, Handshake, HelpCircle, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { openEnquireModal } from "../../components/EnquireModal/EnquireModal.jsx";
import heroImage from "../../assets/hero-robo-devices.png";
import "./Institutions.css";

const INSTITUTION_FAQS = [
  {
    q: "How can schools or colleges partner with ProJenius?",
    a: "Institutions can partner with us for one-day or multi-day on-site workshops, full-semester STEM & IoT lab setups, or bulk kit procurement.",
  },
  {
    q: "Do you provide trainer support and curriculum?",
    a: "Yes. Every institutional programme includes structured lesson plans, hands-on hardware kits, and mentor/trainer support.",
  },
  {
    q: "Can we request custom 3D printed parts or kits for our lab?",
    a: "Yes, we design and supply custom 3D printed robot chassis, sensor mounts, and tailored IoT/Robotics kits for institutional labs.",
  },
];

export default function Institutions() {
  return (
    <main className="institutions-page">
      {/* 1. Hero (matching Home/Page Hero structure) */}
      <section className="institutions-hero">
        <div className="institutions-container inst-hero-grid">
          <div className="inst-hero-content">
            <span className="inst-badge">
              <Sparkles size={14} aria-hidden="true" />
              For Schools, Colleges &amp; Academies
            </span>
            <h1>Empowering Institutions Through Technology</h1>
            <p className="inst-hero-sub">
              Turnkey IoT, Robotics, AI, and 3D Printing labs, hands-on workshops, and curriculum-aligned STEM programmes designed for schools and colleges.
            </p>
            <div className="inst-hero-actions">
              <button type="button" className="pj-btn-coral inst-cta-btn" onClick={() => openEnquireModal("Institutional")}>
                <span>Request Institutional Proposal</span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
              <a href="#inst-solutions" className="pj-btn-secondary inst-secondary-btn">
                Explore Solutions
              </a>
            </div>
          </div>

          <div className="inst-hero-visual card">
            <div className="inst-hero-image-frame">
              <span className="inst-hero-image-orbit inst-hero-image-orbit--one" aria-hidden="true" />
              <span className="inst-hero-image-orbit inst-hero-image-orbit--two" aria-hidden="true" />
              <img
                className="inst-hero-image"
                src={heroImage}
                alt="Students building robotics and IoT projects in a technology lab"
                fetchPriority="high"
              />
              <span className="inst-hero-image-chip">
                <CheckCircle2 size={16} aria-hidden="true" />
                Hands-on STEM labs
              </span>
            </div>
            <div className="inst-hero-details">
              <div className="inst-hero-stat-row">
                <div className="inst-hero-stat">
                  <strong>50+</strong>
                  <span>Partner Institutions</span>
                </div>
                <div className="inst-hero-stat">
                  <strong>100+</strong>
                  <span>Campus Workshops</span>
                </div>
              </div>
              <ul className="inst-hero-checklist">
                <li><CheckCircle2 size={18} /> Turnkey STEM &amp; Robotics Lab Setup</li>
                <li><CheckCircle2 size={18} /> Mentor-Led On-Site Bootcamps</li>
                <li><CheckCircle2 size={18} /> Custom 3D Printed Hardware Kits</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. Solutions for Schools & Colleges */}
      <section id="inst-solutions" className="inst-section">
        <div className="institutions-container inst-two-col">
          <article className="inst-card card">
            <div className="inst-icon-wrap"><School size={26} /></div>
            <h2>Solutions for Schools</h2>
            <p>Age-appropriate STEM modules, robotics kits, and interactive coding programmes for K-12 learners.</p>
            <ul>
              <li>Grades 3–12 progressive STEM &amp; Robotics curriculum</li>
              <li>Safe, plug-and-play IoT &amp; electronics learning kits</li>
              <li>Tinkering lab setup &amp; teacher enablement</li>
            </ul>
          </article>

          <article className="inst-card card">
            <div className="inst-icon-wrap"><GraduationCap size={26} /></div>
            <h2>Solutions for Colleges</h2>
            <p>Industry-aligned Embedded Systems, IoT, AI, and 3D Printing programmes for engineering and degree students.</p>
            <ul>
              <li>Microcontroller, ESP32, &amp; cloud IoT project labs</li>
              <li>Internship &amp; capstone prototype mentorship</li>
              <li>Custom 3D printed enclosures &amp; hardware kits</li>
            </ul>
          </article>
        </div>
      </section>

      {/* 4 & 5. On-site Workshops & Institutional Collaborations */}
      <section className="inst-section">
        <div className="institutions-container inst-two-col">
          <article className="inst-card card">
            <div className="inst-icon-wrap"><Wrench size={26} /></div>
            <h2>On-site Workshops</h2>
            <p>High-energy, mentor-led bootcamps conducted right at your campus with all kits and tools provided.</p>
            <ul>
              <li>1-day, 3-day, and week-long intensive formats</li>
              <li>Every student builds a working hardware project</li>
              <li>Certificates of completion for participants</li>
            </ul>
          </article>

          <article className="inst-card card">
            <div className="inst-icon-wrap"><Handshake size={26} /></div>
            <h2>Institutional Collaborations</h2>
            <p>Long-term academic partnerships with schools, polytechnics, and engineering colleges.</p>
            <ul>
              <li>Annual STEM &amp; Robotics lab maintenance</li>
              <li>Faculty development &amp; technical training</li>
              <li>Co-hosted hackathons and project expos</li>
            </ul>
          </article>
        </div>
      </section>

      {/* 6. FAQs */}
      <section className="inst-section">
        <div className="institutions-container">
          <div className="inst-faq-header">
            <span className="inst-badge"><HelpCircle size={15} /> FAQs</span>
            <h2>Common Institutional Questions</h2>
          </div>
          <div className="inst-faq-list">
            {INSTITUTION_FAQS.map((item) => (
              <div key={item.q} className="inst-faq-item card">
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="inst-section">
        <div className="institutions-container">
          <div className="inst-final-cta">
            <div>
              <h2>Ready to Bring ProJenius to Your Campus?</h2>
              <p>Connect with our institutional team for custom workshop plans, lab setups, or bulk kit pricing.</p>
            </div>
            <button type="button" className="pj-btn-coral inst-cta-btn" onClick={() => openEnquireModal("Institutional")}>
              <span>Enquire for Institution</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
