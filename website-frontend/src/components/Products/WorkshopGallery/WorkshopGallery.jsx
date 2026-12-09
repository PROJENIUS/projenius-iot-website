import { ArrowUpRight, Cpu, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import galleryWorkshopImg from "../../../assets/Products/gallery-workshop.webp";
import galleryCollegeImg from "../../../assets/Products/gallery-college.webp";
import galleryRoboticsImg from "../../../assets/Products/gallery-robotics.webp";
import galleryMentorImg from "../../../assets/Products/gallery-mentor.webp";
import "./WorkshopGallery.css";

export default function WorkshopGallery() {
  return (
    <section
      className="workshop-gallery"
      id="workshop-services"
      aria-labelledby="workshop-services-title"
    >
      <div className="products-shell">
        <header className="products-section-heading" data-animate="fade-up">
          <span className="section-kicker">
            <i aria-hidden="true" />
            <span>SCHOOL &amp; COLLEGE WORKSHOP SERVICES</span>
            <i aria-hidden="true" />
          </span>
          <h2 id="workshop-services-title">
            Hands-on workshops <em>on your campus</em>
          </h2>
          <p>
            From school STEM discovery days to intensive college IoT and faculty development sessions.
          </p>
        </header>

        <div className="wg-arch-grid">
          {/* Column 1: Tall + Small */}
          <div className="wg-col wg-col-outer">
            <article className="wg-photo-tile wg-tall">
              <img src={galleryWorkshopImg} alt="School STEM Workshops" loading="lazy" decoding="async" />
              <div className="wg-photo-overlay">
                <span className="wg-audience-badge">Grades 5–10</span>
                <h3>School STEM Workshops</h3>
              </div>
            </article>
            <Link to="/contact" className="wg-mini-pill wg-mini-dark">
              <Cpu size={16} aria-hidden="true" />
              <span>Hands-on Electronics</span>
            </Link>
          </div>

          {/* Column 2: Medium */}
          <div className="wg-col wg-col-mid">
            <article className="wg-photo-tile wg-medium">
              <img src={galleryCollegeImg} alt="College IoT Workshops" loading="lazy" decoding="async" />
              <div className="wg-photo-overlay">
                <span className="wg-audience-badge">Engineering</span>
                <h3>College IoT Workshops</h3>
              </div>
            </article>
          </div>

          {/* Column 3: Center CTA Card */}
          <div className="wg-col wg-col-center">
            <div className="wg-center-card">
              <span className="wg-center-icon" aria-hidden="true">
                <Sparkles size={20} />
              </span>
              <h3>6+ Campus Workshop Formats</h3>
              <p>Tailored for schools, colleges &amp; faculty.</p>
              <Link to="/contact" className="wg-center-btn">
                <span>Request a Workshop</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Column 4: Medium */}
          <div className="wg-col wg-col-mid">
            <article className="wg-photo-tile wg-medium">
              <img src={galleryRoboticsImg} alt="Robotics Workshops" loading="lazy" decoding="async" />
              <div className="wg-photo-overlay">
                <span className="wg-audience-badge">Teams</span>
                <h3>Robotics Workshops</h3>
              </div>
            </article>
          </div>

          {/* Column 5: Tall + Small */}
          <div className="wg-col wg-col-outer">
            <article className="wg-photo-tile wg-tall">
              <img src={galleryMentorImg} alt="Faculty Development Sessions" loading="lazy" decoding="async" />
              <div className="wg-photo-overlay">
                <span className="wg-audience-badge">Educators</span>
                <h3>Faculty Development</h3>
              </div>
            </article>
            <Link to="/contact" className="wg-mini-pill wg-mini-blue">
              <span>Project Bootcamps</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
