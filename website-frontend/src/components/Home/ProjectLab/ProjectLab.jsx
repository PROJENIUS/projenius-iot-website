/**
 * FILE: ProjectLab.jsx
 * PATH: website-frontend/src/components/Home/ProjectLab/ProjectLab.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: ProjectLab module; inspect exported declarations and imports for exact responsibility.
 * EXPORTS/DECLARATIONS: ProjectLab
 * IMPORTS: react, react-router-dom, lucide-react, ../../../hooks/usePublicContent.js, ../Reveal.jsx, ./ProjectLab.css
 * HOOKS: useEffect, useLocation, useMemo, usePublicContent, useRef, useState
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Cpu,
  FolderOpen,
  Leaf,
  Lightbulb,
  Settings,
  Wifi,
} from "lucide-react";

import conceptHomeImage from "../../../assets/project-home.png";
import conceptPlantImage from "../../../assets/project-plant.png";
import { usePublicContent } from "../../../hooks/usePublicContent.js";
import Reveal from "../Reveal.jsx";
import "./ProjectLab.css";

const getCategoryKey = (value) => String(value || "").trim().toLowerCase();

const conceptPreviews = [
  {
    image: conceptPlantImage,
    category: "IOT CONCEPT",
    title: "Smart garden",
    text: "A sensor-led idea for monitoring plant conditions.",
  },
  {
    image: conceptHomeImage,
    category: "AUTOMATION CONCEPT",
    title: "Connected home",
    text: "Explore how everyday devices can work together.",
  },
];

function getCategoryIcon(category) {
  const value = getCategoryKey(category);
  if (value.includes("robot")) return Cpu;
  if (value.includes("plant") || value.includes("environment")) return Leaf;
  if (value.includes("home") || value.includes("iot")) return Wifi;
  if (value.includes("light") || value.includes("energy")) return Lightbulb;
  if (value.includes("automation")) return Settings;
  return Cpu;
}

export default function ProjectLab() {
  const { items: projectItems = [], loading, error } = usePublicContent("projects");
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeStackIndex, setActiveStackIndex] = useState(0);
  const sectionRef = useRef(null);
  const frontLinkRef = useRef(null);
  const focusFrontAfterSelection = useRef(false);
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();

  const projects = useMemo(
    () => (Array.isArray(projectItems) ? projectItems : []).filter((item) => item && item.active !== false),
    [projectItems]
  );

  const categories = useMemo(() => {
    const seen = new Map();
    projects.forEach((project) => {
      const label = String(project.category || "").trim();
      const key = getCategoryKey(label);
      if (key && !seen.has(key)) seen.set(key, label);
    });
    return [{ key: "all", label: "All" }, ...Array.from(seen, ([key, label]) => ({ key, label }))];
  }, [projects]);

  useEffect(() => {
    if (activeFilter !== "all" && !categories.some((item) => item.key === activeFilter)) {
      setActiveFilter("all");
    }
  }, [activeFilter, categories]);

  const visibleProjects = useMemo(
    () => activeFilter === "all"
      ? projects
      : projects.filter((project) => getCategoryKey(project.category) === activeFilter),
    [projects, activeFilter]
  );

  const stackItems = useMemo(() => {
    const items = visibleProjects.map((project, index) => ({
      key: `project-${project._id || project.slug || project.title || index}`,
      title: project.title || "Project",
      description: project.description || "A hands-on technology project.",
      category: project.category || "PROJECT",
      image: String(project.image || project.imageUrl || project.thumbnailUrl || "").trim(),
      isConcept: false,
    }));

    let conceptIndex = 0;
    while (items.length < 3 && conceptIndex < conceptPreviews.length) {
      const concept = conceptPreviews[conceptIndex];
      items.push({
        key: `concept-${concept.title}`,
        title: concept.title,
        description: concept.text,
        category: concept.category,
        image: concept.image,
        isConcept: true,
      });
      conceptIndex += 1;
    }

    return items;
  }, [visibleProjects]);

  const displayedStackItems = useMemo(() => {
    if (stackItems.length === 0) return [];

    const centerIndex = activeStackIndex % stackItems.length;

    return [-1, 0, 1].map((offset) => {
      const index = (centerIndex + offset + stackItems.length) % stackItems.length;

      return {
        ...stackItems[index],
        index,
        position: offset === 0 ? "front" : offset < 0 ? "left" : "right",
      };
    });
  }, [activeStackIndex, stackItems]);

  const changeStackIndex = (direction) => {
    setActiveStackIndex((current) => {
      if (stackItems.length === 0) return 0;
      return (current + direction + stackItems.length) % stackItems.length;
    });
  };

  const selectStackItem = (index) => {
    focusFrontAfterSelection.current = true;
    setActiveStackIndex(index);
  };

  useEffect(() => {
    if (!focusFrontAfterSelection.current) return;
    focusFrontAfterSelection.current = false;
    frontLinkRef.current?.focus({ preventScroll: true });
  }, [activeStackIndex, displayedStackItems]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (location.pathname !== "/" || location.hash !== "#project-lab") return undefined;
    const frameId = requestAnimationFrame(() => sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    return () => cancelAnimationFrame(frameId);
  }, [location.pathname, location.hash]);

  return (
    <section ref={sectionRef} id="project-lab" className={`project-lab ${isVisible ? "project-in-view" : ""}`} aria-labelledby="project-lab-title">
      <div className="project-decor decor-left" aria-hidden="true" />
      <div className="project-decor decor-right" aria-hidden="true" />

      <div className="project-container">
        <Reveal>
          <header className="project-heading">
            <div className="project-eyebrow">
              <span className="project-eyebrow-line" aria-hidden="true" />
              <span>PROJECT LAB</span>
              <span className="project-eyebrow-line" aria-hidden="true" />
            </div>
            <h2 id="project-lab-title">What kids can <strong>build</strong></h2>
            <p>Hands-on projects help children connect coding, sensors, electronics and real-world problems.</p>
          </header>
        </Reveal>

        {!loading && !error && categories.length > 1 && (
          <div className="project-filters" role="group" aria-label="Project categories">
            {categories.map((category) => (
              <button
                type="button"
                key={category.key}
                className={activeFilter === category.key ? "active" : ""}
                aria-pressed={activeFilter === category.key}
                onClick={() => setActiveFilter(category.key)}
              >
                {category.label}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <p className="project-empty">Loading project lab…</p>
        ) : error ? (
          <p className="project-empty" role="alert">Projects are temporarily unavailable.</p>
        ) : visibleProjects.length === 0 ? (
          <p className="project-empty">{projects.length ? "No projects are available in this category." : "Projects added in the admin dashboard will appear here."}</p>
        ) : (
          <div className="project-grid-home project-card-stack" aria-live="polite">
            {displayedStackItems.map((item) => {
              const Icon = getCategoryIcon(item.category);
              const isFront = item.position === "front";

              return (
                <article
                  className={`project-home-card project-stack-card project-stack-${item.position}${item.isConcept ? " project-concept-card" : ""}`}
                  key={item.key}
                  aria-label={`${item.title}${item.isConcept ? ", concept preview" : ""}`}
                >
                  <div className="project-home-art">
                    {item.image ? (
                      <img src={item.image} alt="" loading="lazy" decoding="async" />
                    ) : (
                      <div className="project-home-no-image" aria-hidden="true">
                        <Icon className="project-art-icon" size={42} />
                      </div>
                    )}
                  </div>
                  <span className="project-home-category">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  {isFront ? (
                    <Link ref={frontLinkRef} to="/products#project-showcase">
                      {item.isConcept ? "Explore Project Ideas" : "View Project"}
                      <ArrowRight size={17} aria-hidden="true" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className="project-stack-select"
                      onClick={() => selectStackItem(item.index)}
                      aria-label={`Bring ${item.title} to the front`}
                    />
                  )}
                </article>
              );
            })}
          </div>
        )}

        {!loading && !error && visibleProjects.length > 0 && (
          <div className="project-stack-controls" role="group" aria-label="Choose a project card">
            <button type="button" onClick={() => changeStackIndex(-1)} aria-label="Previous project card">
              <ArrowLeft size={17} aria-hidden="true" />
            </button>
            <span>{(activeStackIndex % stackItems.length) + 1} / {stackItems.length}</span>
            <button type="button" onClick={() => changeStackIndex(1)} aria-label="Next project card">
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        )}

        <Reveal direction="zoom" className="all-projects-wrap">
          <Link className="all-projects" to="/products#project-showcase">
            <FolderOpen size={19} aria-hidden="true" />
            View All Projects
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
