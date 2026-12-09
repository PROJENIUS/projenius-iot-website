import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Search,
  BookOpen,
  CreditCard,
  Cpu,
  GraduationCap,
  Building2,
  LifeBuoy,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";

import { usePublicContent } from "../../hooks/usePublicContent.js";
import { usePageMeta } from "../../hooks/usePageMeta.js";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs.jsx";
import PageHero from "../../components/PageHero/PageHero.jsx";
import { HelpArticleScene, HelpScene } from "../../components/PageHero/HeroScenes.jsx";
import "./HelpCenter.css";

const HELP_CATEGORIES = [
  { id: "All", label: "All Topics", icon: LifeBuoy },
  { id: "Getting Started", label: "Getting Started", icon: BookOpen },
  { id: "Course Access", label: "Course Access & Learning", icon: GraduationCap },
  { id: "Payment Assistance", label: "Payment Assistance", icon: CreditCard },
  { id: "Kit Setup", label: "Kit Setup & Troubleshooting", icon: Cpu },
  { id: "Workshops", label: "Workshops & Institutions", icon: Building2 },
];

const FALLBACK_ARTICLES = [
  {
    slug: "getting-started-with-projenius",
    title: "Getting Started with Your First Course or Kit",
    category: "Getting Started",
    summary: "How to choose the right learning track, set up your workspace, and begin your first project.",
    steps: [
      "Browse our Courses or Products & Kits to pick a track matching your current skill level.",
      "Review the prerequisites and required hardware or software tools.",
      "Submit an enrollment or kit enquiry to receive onboarding instructions and schedule details.",
    ],
    content:
      "Whether you are a school student, college learner, or working professional, starting with a structured track ensures steady progress. Our mentors guide you through setup, safety, and your first working prototype.",
  },
  {
    slug: "course-access-and-learning-support",
    title: "Course Access, Schedules & Mentor Support",
    category: "Course Access",
    summary: "Everything you need to know about accessing sessions, project reviews, and mentor feedback.",
    steps: [
      "Check your enrollment confirmation email for batch timings and portal access.",
      "Join live or guided lab sessions with your kit or simulation environment.",
      "Reach out to your assigned mentor or use the Contact Support form for schedule adjustments.",
    ],
    content:
      "All enrolled learners receive structured module guides, hands-on project checklists, and direct mentor feedback during scheduled sessions.",
  },
  {
    slug: "payment-and-enrollment-assistance",
    title: "Payment Methods, Invoices & Institutional Billing",
    category: "Payment Assistance",
    summary: "Supported payment options, fee receipts, and institutional purchase orders.",
    steps: [
      "Individual learners can pay via UPI, bank transfer, or card as shared during enrollment.",
      "Schools and colleges can request a formal quotation and GST invoice.",
      "Contact our support team with your enquiry reference ID for payment verification.",
    ],
    content:
      "We keep course fees and physical kit pricing transparent and separate so families and institutions only pay for what they need.",
  },
  {
    slug: "kit-setup-and-troubleshooting",
    title: "Hardware Kit Setup & Driver Troubleshooting",
    category: "Kit Setup",
    summary: "Resolve common USB driver, board connection, and sensor wiring issues.",
    steps: [
      "Verify that your USB data cable is firmly connected (avoid charge-only cables).",
      "Install the recommended board drivers (CP2102 / CH340) and select the correct COM port.",
      "Double-check power and ground (GND) connections before uploading code.",
    ],
    content:
      "If a board is not detected or a sensor reading looks unexpected, follow the step-by-step checks above or contact our technical support team with a photo of your wiring.",
  },
  {
    slug: "workshops-and-institutional-support",
    title: "Organizing a School or College Workshop",
    category: "Workshops",
    summary: "How institutions can schedule hands-on bootcamps, lab setups, and faculty training.",
    steps: [
      "Submit a Workshop Enquiry with your institution name, participant count, and preferred dates.",
      "Our academic coordinator will share a customized syllabus and kit requirement plan.",
      "Confirm the schedule and receive pre-workshop setup guidelines for your lab.",
    ],
    content:
      "We partner with schools, colleges, and universities to deliver practical workshops in Robotics, IoT, AI, and Embedded Systems.",
  },
];

export function HelpCenter() {
  usePageMeta({
    title: "Help Center",
    description:
      "Find step-by-step guides for getting started, course access, payment assistance, kit setup, and institutional workshops.",
    canonicalPath: "/help",
  });

  const { items: apiArticles, loading } = usePublicContent("help");
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const articles = apiArticles.length > 0 ? apiArticles : FALLBACK_ARTICLES;

  const filtered = useMemo(() => {
    return articles.filter((art) => {
      const matchesCat =
        activeCategory === "All" ||
        (art.category || "").toLowerCase() === activeCategory.toLowerCase();
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        art.title?.toLowerCase().includes(q) ||
        art.summary?.toLowerCase().includes(q) ||
        art.category?.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [articles, activeCategory, search]);

  return (
    <main className="pj-help-page">
      <PageHero
        variant="help"
        eyebrow="Support & Documentation"
        title={<>How can we <span>help you today?</span></>}
        description="Step-by-step troubleshooting, kit setup guides, course access help, and institutional support."
        scene={<HelpScene />}
        sceneLabel="Illustration of a support device diagnostic with setup, network, and guide checkpoints"
        breadcrumb={<Breadcrumbs items={[{ label: "Help Center" }]} />}
      >
        <div className="pj-help-search-wrap">
          <Search size={18} className="pj-help-search-icon" aria-hidden="true" />
          <input
            type="search"
            className="pj-help-search"
            placeholder="Search help articles (e.g. kit setup, drivers, payment, workshop)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search help articles"
          />
        </div>
      </PageHero>

      <section className="pj-help-body">
        <div className="pj-container">
          <div className="pj-help-categories" role="tablist" aria-label="Help categories">
            {HELP_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`pj-help-cat-btn ${isActive ? "is-active" : ""}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {loading ? (
            <div className="pj-help-state">Loading help articles...</div>
          ) : filtered.length === 0 ? (
            <div className="pj-help-state">
              <p>No help articles matched your search.</p>
              <button
                type="button"
                className="pj-btn pj-btn-secondary"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="pj-help-grid">
              {filtered.map((article) => (
                <article key={article.slug || article._id} className="pj-help-card">
                  <span className="pj-help-card-cat">{article.category || "General"}</span>
                  <h2>{article.title}</h2>
                  <p>{article.summary}</p>
                  <Link
                    to={`/help/${article.slug}`}
                    className="pj-help-card-link"
                  >
                    Read Guide <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          )}

          <div className="pj-help-support-box">
            <div>
              <h3>Still need assistance?</h3>
              <p>
                Our technical and academic support team is ready to help you with setup, enrollments, or institutional enquiries.
              </p>
            </div>
            <div className="pj-help-support-actions">
              <Link to="/contact" className="pj-btn pj-btn-primary">
                Contact Support
              </Link>
              <Link to="/faqs" className="pj-btn pj-btn-secondary">
                Browse FAQs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export function HelpArticleDetails() {
  const { slug } = useParams();
  const { items: apiArticles, loading } = usePublicContent("help");
  const articles = apiArticles.length > 0 ? apiArticles : FALLBACK_ARTICLES;
  const article = articles.find((a) => a.slug === slug);

  usePageMeta({
    title: article ? article.title : "Help Guide",
    description: article?.summary || "Step-by-step support guide from ProJenius.",
    canonicalPath: `/help/${slug}`,
  });

  if (loading && !article) {
    return (
      <main className="pj-help-page">
        <div className="pj-container pj-help-state">Loading guide...</div>
      </main>
    );
  }

  if (!article) {
    return (
      <main className="pj-help-page">
        <div className="pj-container pj-help-state">
          <h1>Help article not found</h1>
          <Link to="/help" className="pj-btn pj-btn-primary">
            <ArrowLeft size={16} aria-hidden="true" /> Back to Help Center
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pj-help-page">
      <PageHero
        variant="help-article"
        eyebrow={article.category || "Support Guide"}
        title={article.title}
        description={article.summary}
        scene={<HelpArticleScene />}
        sceneLabel="Illustration of a guide progressing through check, resolve, and continue steps"
        breadcrumb={
          <Breadcrumbs
            items={[
              { label: "Help Center", to: "/help" },
              { label: article.title },
            ]}
          />
        }
      />
      <section className="pj-help-detail-section">
        <div className="pj-container pj-help-detail-wrap">
          <article className="pj-help-detail-card">
            <div className="pj-help-detail-body">{article.content}</div>

            {Array.isArray(article.steps) && article.steps.length > 0 && (
              <div className="pj-help-steps">
                <h2>Step-by-Step Resolution</h2>
                <ol>
                  {article.steps.map((step, i) => (
                    <li key={i}>
                      <CheckCircle2 size={18} aria-hidden="true" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="pj-help-detail-footer">
              <Link to="/help" className="pj-btn pj-btn-secondary">
                <ArrowLeft size={16} aria-hidden="true" /> All Help Guides
              </Link>
              <Link to="/contact" className="pj-btn pj-btn-primary">
                Contact Support
              </Link>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
