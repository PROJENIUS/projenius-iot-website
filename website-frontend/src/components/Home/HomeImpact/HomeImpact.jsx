import {
  ArrowUpRight,
  FolderKanban,
  MessageSquareQuote,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";

import { usePublicContent } from "../../../hooks/usePublicContent.js";
import "./HomeImpact.css";

function visibleItems(items, kind) {
  return (Array.isArray(items) ? items : []).filter((item) => {
    if (!item || item.active === false || item.published === false) return false;
    if (kind === "reviews" && item.approved === false) return false;
    return true;
  });
}

export default function HomeImpact({ reviewsQuery }) {
  const projectsQuery = usePublicContent("projects");
  const projects = visibleItems(projectsQuery.items, "projects");
  const reviews = visibleItems(reviewsQuery.items, "reviews");
  const ratings = reviews
    .map((item) => Number(item.rating))
    .filter((rating) => Number.isFinite(rating) && rating >= 1 && rating <= 5);
  const average = ratings.length
    ? (ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length).toFixed(1)
    : null;

  const cards = [
    {
      icon: FolderKanban,
      label: "Published projects",
      value: projectsQuery.loading ? "…" : projectsQuery.error ? "—" : String(projects.length),
      detail: projectsQuery.error
        ? "Project data is temporarily unavailable."
        : projects.length
          ? "Project examples published on our site."
          : "No project examples have been published yet.",
      tone: "impact-blue",
    },
    {
      icon: MessageSquareQuote,
      label: "Approved learner reviews",
      value: reviewsQuery.loading ? "…" : reviewsQuery.error ? "—" : String(reviews.length),
      detail: reviewsQuery.error
        ? "Review data is temporarily unavailable."
        : reviews.length
          ? "Reviews shown only after approval."
          : "Approved reviews will appear here.",
      tone: "impact-violet",
    },
    {
      icon: Star,
      label: "Average review rating",
      value: reviewsQuery.loading ? "…" : reviewsQuery.error ? "—" : average ? `${average}/5` : "Not rated",
      detail: ratings.length
        ? `Calculated from ${ratings.length} approved rating${ratings.length === 1 ? "" : "s"}.`
        : "Displayed when approved reviews include a rating.",
      tone: "impact-teal",
    },
  ];

  return (
    <section className="home-impact" aria-labelledby="home-impact-title">
      <header className="home-impact-heading" data-animate="fade-up">
        <span>REAL WORK, REAL FEEDBACK</span>
        <h2 id="home-impact-title">Achievements &amp; <strong>ratings.</strong></h2>
        <p>Live totals use published projects and approved reviews—no placeholder numbers.</p>
      </header>

      <div className="home-impact-grid">
        {cards.map(({ icon: Icon, label, value, detail, tone }, index) => (
          <article
            className={`impact-card ${tone} motion-card motion-card-${index === 1 ? "tilt" : "lift"}`}
            key={label}
          >
            <span className="impact-icon" aria-hidden="true"><Icon size={22} /></span>
            <strong className="impact-value" aria-live="polite">{value}</strong>
            {label === "Average review rating" && ratings.length > 0 && (
              <span className="impact-rating-stars" role="img" aria-label={`${average} out of 5 average rating`}>
                {Array.from({ length: 5 }, (_, starIndex) => (
                  <Star
                    className={starIndex < Math.round(Number(average)) ? "is-filled" : ""}
                    key={starIndex}
                    size={14}
                    aria-hidden="true"
                  />
                ))}
              </span>
            )}
            <h3>{label}</h3>
            <p>{detail}</p>
          </article>
        ))}
      </div>

      <Link className="home-impact-link" to="/products#past-experiences">
        Browse project and workshop photos <ArrowUpRight size={17} aria-hidden="true" />
      </Link>
    </section>
  );
}
