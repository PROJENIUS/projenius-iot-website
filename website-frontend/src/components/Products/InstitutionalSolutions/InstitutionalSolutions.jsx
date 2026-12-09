import { ArrowRight, Building2, GraduationCap, Layers, School, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import bulkKitsImg from "../../../assets/Products/bulk-kits.webp";
import galleryCollegeImg from "../../../assets/Products/gallery-college.webp";
import galleryWorkshopImg from "../../../assets/Products/gallery-workshop.webp";
import "./InstitutionalSolutions.css";

export default function InstitutionalSolutions() {
  return (
    <section
      className="institutional-solutions"
      id="institutional-solutions"
      aria-labelledby="institutional-title"
    >
      <div className="products-shell">
        <header className="products-section-heading" data-animate="fade-up">
          <span className="section-kicker">
            <i aria-hidden="true" />
            <span>INSTITUTIONAL SOLUTIONS</span>
            <i aria-hidden="true" />
          </span>
          <h2 id="institutional-title">
            Tailored hardware &amp; labs for <em>every campus</em>
          </h2>
          <p>
            Structured STEM, IoT, and robotics programs built separately for schools, engineering colleges, and educational institutions.
          </p>
        </header>

        <div className="is-bento-grid">
          {/* Large Featured Card: Educational Institutions */}
          <article className="is-bento-card is-bento-featured">
            <div className="is-bento-media">
              <img
                src={bulkKitsImg}
                alt="Bulk STEM and IoT kits for educational institutions"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="is-bento-body">
              <span className="is-bento-tag">
                <Building2 size={14} aria-hidden="true" />
                <span>Educational Institutions</span>
              </span>
              <h3>Customised Campus Programs &amp; Bulk Kits</h3>
              <p>
                End-to-end lab setup, curriculum-aligned training, bulk kit procurement, and faculty development programs.
              </p>
              <ul className="is-bento-list">
                <li>Customised learning programs</li>
                <li>Bulk kit requirements</li>
                <li>Curriculum-aligned training</li>
                <li>Faculty development</li>
              </ul>
              <Link to="/contact" className="is-bento-cta">
                <span>Discuss Institutional Requirements</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Medium Card 1: Schools */}
          <article className="is-bento-card is-bento-medium">
            <div className="is-bento-media">
              <img
                src={galleryWorkshopImg}
                alt="School students learning STEM and beginner electronics"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="is-bento-body">
              <span className="is-bento-tag">
                <School size={14} aria-hidden="true" />
                <span>Schools</span>
              </span>
              <h3>School STEM &amp; Innovation</h3>
              <ul className="is-bento-list">
                <li>School-level IoT learning</li>
                <li>Beginner electronics</li>
                <li>STEM activities</li>
                <li>Student innovation programs</li>
              </ul>
              <Link to="/contact" className="is-bento-link">
                <span>Enquire for Schools</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Medium Card 2: Colleges */}
          <article className="is-bento-card is-bento-medium">
            <div className="is-bento-media">
              <img
                src={galleryCollegeImg}
                alt="College engineering students building advanced IoT and robotics"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="is-bento-body">
              <span className="is-bento-tag">
                <GraduationCap size={14} aria-hidden="true" />
                <span>Colleges</span>
              </span>
              <h3>Engineering &amp; Technical Labs</h3>
              <ul className="is-bento-list">
                <li>Advanced IoT projects</li>
                <li>Robotics and automation</li>
                <li>Technical project development</li>
                <li>Practical engineering workshops</li>
              </ul>
              <Link to="/contact" className="is-bento-link">
                <span>Enquire for Colleges</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Supporting Card 1 */}
          <article className="is-bento-card is-bento-support">
            <span className="is-support-icon" aria-hidden="true">
              <Layers size={20} />
            </span>
            <h4>Turnkey Lab Setup</h4>
            <p>Ready-to-run workbenches, component kits, and structured lab manuals.</p>
          </article>

          {/* Supporting Card 2 */}
          <article className="is-bento-card is-bento-support">
            <span className="is-support-icon" aria-hidden="true">
              <Sparkles size={20} />
            </span>
            <h4>Mentor-Led Bootcamps</h4>
            <p>On-campus technical mentors guiding students from concept to demo day.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
