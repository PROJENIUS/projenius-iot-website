import { ArrowRight, Building2, CalendarCheck, Cpu, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import "./BulkOrders.css";

export default function BulkOrders() {
  return (
    <section
      className="bulk-orders-cta"
      id="book-workshop-cta"
      aria-labelledby="final-cta-title"
    >
      <div className="products-shell">
        <div className="boc-surface" data-animate="fade-up">
          <div className="boc-grid-bg" aria-hidden="true" />
          <div className="boc-floating-chip boc-chip-1" aria-hidden="true">
            <Cpu size={22} />
          </div>
          <div className="boc-floating-chip boc-chip-2" aria-hidden="true">
            <Building2 size={20} />
          </div>

          <div className="boc-content">
            <span className="boc-kicker">CAMPUS &amp; INSTITUTIONAL PARTNERSHIPS</span>
            <h2 id="final-cta-title">Let&apos;s Build Something Innovative Together</h2>
            <p>
              Bring hands-on IoT, Robotics and Innovation learning to your campus with ProJenius.
            </p>

            <div className="boc-actions">
              <Link to="/contact" className="boc-btn boc-btn-primary">
                <CalendarCheck size={17} aria-hidden="true" />
                <span>Book a Workshop</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="boc-btn boc-btn-secondary">
                <Building2 size={17} aria-hidden="true" />
                <span>Discuss Institutional Requirements</span>
              </Link>
              <Link to="/contact" className="boc-btn boc-btn-ghost">
                <Mail size={17} aria-hidden="true" />
                <span>Contact Our Team</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
