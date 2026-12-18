/**
 * FILE: App.jsx
 * PATH: website-frontend/src/App.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: Application route composition and access gates.
 * EXPORTS/DECLARATIONS: ScrollToTop, ScrollAnimations, App
 * IMPORTS: react, react-router-dom, ./components/Home/Reveal.jsx, ./components/Navbar/Navbar.jsx, ./components/Footer/Footer.jsx, ./pages/Home/Home.jsx, ./pages/About/About.jsx, ./pages/Pricing/Pricing.jsx, ./pages/FAQs/FAQs.jsx, ./pages/Contact/Contact.jsx, ./pages/Products/Products.jsx, ./pages/Courses/Courses.jsx
 * HOOKS: useEffect, useLocation
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */


import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Cpu, Wifi } from "lucide-react";
import Reveal from "./components/Home/Reveal.jsx";
import Navbar from "./components/Navbar/Navbar.jsx";
import Footer from "./components/Footer/Footer.jsx";
import EnquireModal from "./components/EnquireModal/EnquireModal.jsx";

import Home from "./pages/Home/Home.jsx";
import About from "./pages/About/About.jsx";
import Institutions from "./pages/Institutions/Institutions.jsx";
import { Blog } from "./pages/Blog/Blog.jsx";
import Pricing from "./pages/Pricing/Pricing.jsx";
import FAQs from "./pages/FAQs/FAQs.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import Products from "./pages/Products/Products.jsx";
import ProductDetails from "./pages/Products/ProductDetails.jsx";
import { HelpCenter, HelpArticleDetails } from "./pages/HelpCenter/HelpCenter.jsx";
import NotFound from "./pages/NotFound/NotFound.jsx";

import { Courses, CourseDetails } from "./pages/Courses/Courses.jsx";
import { Privacy, Terms } from "./pages/Legal/Legal.jsx";

/* Scope reveal styles so the page remains readable if JavaScript is disabled. */
if (typeof document !== "undefined") {
  document.documentElement.classList.add("has-scroll-animations");
}

const REVEAL_SELECTOR = [
  "[data-animate]",
  "h1",
  "h2",
  "h3",
  "h4",
  "p",
  "img",
  "picture",
  "blockquote",
  "li",
  "button",
  "a.primary-btn",
  "a.secondary-btn",
  "a.cta-button",
  '[class*="card"]',
  '[class*="tile"]',
  '[class*="stat"]',
  '[class*="step"]',
  '[class*="feature"]',
].join(",");

function isInsideAnimatedElement(element) {
  return Boolean(element.parentElement?.closest("[data-animate]"));
}

const SECTION_ANIMATIONS = [
  "section-rise",
  "section-slide-left",
  "section-zoom-in",
  "section-slide-right",
  "section-tilt-up",
  "section-blur-up",
  "section-glide-down",
  "section-turn-in",
];

function prepareRevealElements() {
  const pageSections = Array.from(
    document.querySelectorAll("section, article, footer, [data-reveal-section]")
  ).filter(
    (el) => !el.parentElement?.closest("section, article, footer, [data-reveal-section]")
  );

  pageSections.forEach((section, index) => {
    if (!section.hasAttribute("data-section-animate")) {
      section.setAttribute(
        "data-section-animate",
        SECTION_ANIMATIONS[index % SECTION_ANIMATIONS.length]
      );
    }
  });

  const sections = document.querySelectorAll(
    "main, section, article, footer, [data-reveal-section]"
  );

  sections.forEach((section) => {
    const candidates = Array.from(section.querySelectorAll(REVEAL_SELECTOR));
    let delayIndex = 0;

    candidates.forEach((element) => {
      // Keep filter controls permanently visible; global reveal animations can hide them
      // when the observer removes the visible class after a filter click.
      if (
        element.matches(".product-filter-row, .project-filter-row, .gallery-filter-row, .project-filters, .blogs-categories, .popular-category-filter") ||
        element.closest(".product-filter-row, .project-filter-row, .gallery-filter-row, .project-filters, .blogs-categories, .popular-category-filter")
      ) {
        element.classList.add("filter-control-visible");
        return;
      }

 // Keep existing hand-authored animation settings intact.
      if (element.hasAttribute("data-animate")) return;

      // Avoid nested hidden elements inside a card or manually animated wrapper.
      if (isInsideAnimatedElement(element)) return;

      const tag = element.tagName.toLowerCase();
      const className =
        typeof element.className === "string" ? element.className.toLowerCase() : "";

      let animation = "fade-up";

      if (tag === "img" || tag === "picture" || className.includes("image")) {
        animation = "zoom";
      } else if (
        className.includes("card") ||
        className.includes("tile") ||
        className.includes("feature") ||
        className.includes("stat") ||
        className.includes("step")
      ) {
        animation = "pop";
      } else if (tag === "li") {
        animation = "fade-right";
      }

      element.setAttribute("data-animate", animation);

      // Stagger a small number of elements; avoid long delays in large lists.
      const delay = Math.min(delayIndex, 5) + 1;
      element.setAttribute("data-delay", String(delay));
      delayIndex += 1;
    });
  });

  return document.querySelectorAll("[data-animate], [data-section-animate]");
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}

/**
 * Global reveal observer:
 * - covers every route and section
 * - handles elements rendered later
 * - reveals each element once so scrolling does not restart its animation
 * - disconnects all observers when the route changes or component unmounts
 */
function ScrollAnimations() {
  const { pathname } = useLocation();

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let observer;
    let mutationObserver;

    const isInOrAboveViewport = (element) => {
      const rect = element.getBoundingClientRect();
      return rect.top < window.innerHeight + 40 && rect.bottom > -40;
    };

    const observeCurrentElements = () => {
      const elements = prepareRevealElements();

      if (reducedMotion || typeof IntersectionObserver === "undefined") {
        elements.forEach((element) => element.classList.add("is-visible"));
        return;
      }

      elements.forEach((element) => {
        if (!element.classList.contains("is-visible")) {
          if (isInOrAboveViewport(element)) {
            element.classList.add("is-visible", "section-anim-active");
          } else {
            observer.observe(element);
          }
        }
      });
    };

    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      observeCurrentElements();
      return undefined;
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible", "section-anim-active");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0,
        rootMargin: "40px 0px 40px 0px",
      }
    );

    observeCurrentElements();

    // React route content and CMS-driven lists may be inserted after mount.
    mutationObserver = new MutationObserver((records) => {
      const hasNewElements = records.some((record) =>
        Array.from(record.addedNodes).some(
          (node) => node.nodeType === Node.ELEMENT_NODE
        )
      );

      if (hasNewElements) observeCurrentElements();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer?.disconnect();
      mutationObserver?.disconnect();
    };
  }, [pathname]);

  return null;
}

function App() {
  return (
    <div className="app">
      <div className="app-content">
        <div className="site-particles" aria-hidden="true">
          <svg className="site-circuit-art" viewBox="0 0 1600 900" preserveAspectRatio="none">
            <path d="M0 180h168v72h110M1600 150h-160v84h-110M0 710h168v-76h110M1600 690h-168v-78h-110" />
            <circle cx="168" cy="180" r="3" />
            <circle cx="1440" cy="150" r="3" />
            <circle cx="168" cy="710" r="3" />
            <circle cx="1432" cy="690" r="3" />
          </svg>
          <span className="site-tech-float site-tech-float--cpu"><Cpu size={21} /></span>
          <span className="site-tech-float site-tech-float--wifi"><Wifi size={21} /></span>
        </div>
        <Reveal />
        <ScrollToTop />
        <ScrollAnimations />

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetails />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:courseId" element={<CourseDetails />} />
          <Route path="/institutions" element={<Institutions />} />
          <Route path="/news" element={<Blog />} />
          <Route path="/blog" element={<Blog />} />

          <Route path="/pricing" element={<Pricing />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/help/:slug" element={<HelpArticleDetails />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
        <EnquireModal />
      </div>
    </div>
  );
}

export default App;
