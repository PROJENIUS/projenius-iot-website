import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw, Star } from "lucide-react";
import "./TestimonialsSection.css";

const sampleReviews = [
  {
    id: "sample-robotics",
    isSample: true,
    studentName: "Aarav K. (Sample)",
    course: "Beginner Robotics",
    category: "Illustrative project",
    message: "Example project: program a small rover robot to follow a path and see how ultrasonic sensors change its movement.",
    skills: "Robotics, sensors, coding",
  },
  {
    id: "sample-iot",
    isSample: true,
    studentName: "Diya M. (Sample)",
    course: "Introduction to IoT",
    category: "Illustrative project",
    message: "Example project: build a smart weather monitor that uses sensors to track light, humidity, and temperature.",
    skills: "IoT, sensors, data",
  },
  {
    id: "sample-electronics",
    isSample: true,
    studentName: "Rohan S. (Sample)",
    course: "Creative Electronics",
    category: "Illustrative project",
    message: "Example project: connect LEDs, a buzzer, and touch switches to make an interactive mini alarm circuit.",
    skills: "Electronics, circuits",
  },
  {
    id: "sample-coding",
    isSample: true,
    studentName: "Ananya P. (Sample)",
    course: "Coding with Microcontrollers",
    category: "Illustrative project",
    message: "Example project: write a short program that reacts when a button or motion sensor is triggered.",
    skills: "Programming, prototyping",
  },
  {
    id: "sample-smart-home",
    isSample: true,
    studentName: "Vivaan R. (Sample)",
    course: "Smart Home Automation",
    category: "Illustrative project",
    message: "Example project: automate a mini room light and fan using a relay module and ambient light sensor.",
    skills: "Automation, relays, IoT",
  },
  {
    id: "sample-ai-car",
    isSample: true,
    studentName: "Meera T. (Sample)",
    course: "AI & Smart Vehicles",
    category: "Illustrative project",
    message: "Example project: build an obstacle-avoiding smart car that steers itself around objects in real time.",
    skills: "AI logic, motors, sensors",
  },
];

const initialsFor = (name) =>
  String(name || "Learner")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

function formatDate(item) {
  const date = new Date(item.reviewDate || item.createdAt || item.date);
  return Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat("en", { month: "short", year: "numeric" }).format(date);
}

function TestimonialCard({ item, isCentered, isDuplicate = false }) {
  const [flipped, setFlipped] = useState(false);
  const name = item.studentName || item.name || "Learner";
  const program = item.course || item.kit || "Learning program";
  const category = item.category || item.role || "Learner";
  const message = item.message || item.quote || "";
  const rating = Math.max(1, Math.min(5, Number(item.rating) || 5));
  const avatar = item.avatar || item.image || item.photo || "";
  const skills = item.skills || item.projects || item.learningExperience || "Not specified";
  const isSample = item.isSample === true;
  const toggle = () => setFlipped((value) => !value);
  const keyToggle = (event) => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); toggle(); }
  };

  return (
    <article
      className={`testimonial-slide${isCentered ? " is-centered" : ""}`}
      aria-hidden={isDuplicate || undefined}
    >
      <div className={`testimonial-flip-card${flipped ? " is-flipped" : ""}`} onClick={toggle} onKeyDown={keyToggle} tabIndex={isDuplicate ? -1 : 0} role="button" aria-pressed={flipped} aria-label={`${flipped ? "Show overview for" : "Read full review from"} ${name}`}>
        <section className="testimonial-face testimonial-face-front">
          <div className="testimonial-card-top">
            <span className={`testimonial-category${isSample ? " is-sample" : ""}`}>
              {isSample ? "Sample · Not a real review" : category}
            </span>
            {!isSample && (
              <span className="testimonial-rating" aria-label={`${rating.toFixed(1)}/5 rating`}>
                <Star size={15} fill="currentColor" aria-hidden="true" /> {rating.toFixed(1)}/5
              </span>
            )}
          </div>
          <div className="testimonial-person">{avatar ? <img src={avatar} alt="" className="testimonial-avatar" /> : <span className="testimonial-avatar">{initialsFor(name)}</span>}<div><strong>{name}</strong><small>{program}</small></div></div>
          <blockquote>{message}</blockquote>
          <span className="testimonial-flip-hint"><RotateCcw size={15} aria-hidden="true" /> {isSample ? "View example details" : "Flip to read more"}</span>
        </section>
        <section className="testimonial-face testimonial-face-back">
          <div className="testimonial-card-top">
            <div className="testimonial-mini-person">{avatar ? <img src={avatar} alt="" className="testimonial-avatar testimonial-avatar-small" /> : <span className="testimonial-avatar testimonial-avatar-small">{initialsFor(name)}</span>}<strong>{name}</strong></div>
            {!isSample && <span className="testimonial-rating"><Star size={14} fill="currentColor" aria-hidden="true" /> {rating.toFixed(1)}/5</span>}
          </div>
          <p className="testimonial-program">{program}</p>
          <p className="testimonial-full-review">{message}</p>
          <dl className="testimonial-details"><div><dt>Learning experience</dt><dd>{category}</dd></div><div><dt>Skills / projects</dt><dd>{skills}</dd></div></dl>
          <span className="testimonial-back-hint"><RotateCcw size={15} aria-hidden="true" /> {isSample ? "Illustrative example · not a real review" : `Back to overview ${formatDate(item) ? `· ${formatDate(item)}` : ""}`}</span>
        </section>
      </div>
    </article>
  );
}

export default function TestimonialsSection({ reviewQuery }) {
  const { items = [], loading = false, error = "" } = reviewQuery || {};
  const railRef = useRef(null);
  const pointer = useRef({ active: false, startX: 0, startScroll: 0 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPointerDown, setIsPointerDown] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const reviews = (Array.isArray(items) ? items : []).filter((item) => item && item.active !== false && item.approved !== false && item.published !== false && (item.message || item.quote)).slice(0, 8);
  const baseItems = [
    ...reviews,
    ...sampleReviews.slice(0, Math.max(0, 6 - reviews.length)),
  ];
  const physicalItems = baseItems.length > 1
    ? [
        { item: baseItems[baseItems.length - 1], key: "loop-start", isDuplicate: true },
        ...baseItems.map((item, index) => ({
          item,
          key: item._id || item.id || `review-${index}`,
          isDuplicate: false,
        })),
        { item: baseItems[0], key: "loop-end", isDuplicate: true },
      ]
    : baseItems.map((item, index) => ({
        item,
        key: item._id || item.id || `review-${index}`,
        isDuplicate: false,
      }));

  const scrollToPhysical = (index, behavior = "smooth") => {
    const rail = railRef.current;
    const slide = rail?.querySelectorAll(".testimonial-slide")[index];
    if (!rail || !slide) return;
    const railBounds = rail.getBoundingClientRect();
    const slideBounds = slide.getBoundingClientRect();
    const slideLeft = rail.scrollLeft + slideBounds.left - railBounds.left;
    const left = slideLeft - (rail.clientWidth - slideBounds.width) / 2;
    rail.scrollTo({ left: Math.max(0, left), behavior });
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener?.("change", updatePreference);
    return () => mediaQuery.removeEventListener?.("change", updatePreference);
  }, []);

  useEffect(() => {
    if (baseItems.length < 2) return undefined;
    const frame = window.requestAnimationFrame(() => scrollToPhysical(1, "auto"));
    return () => window.cancelAnimationFrame(frame);
  }, [baseItems.length]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return undefined;
    let updateTimer;
    const updateActive = () => {
      window.clearTimeout(updateTimer);
      updateTimer = window.setTimeout(() => {
        const railCenter = rail.getBoundingClientRect().left + rail.clientWidth / 2;
        let closest = 0;
        let distance = Infinity;
        [...rail.querySelectorAll(".testimonial-slide")].forEach((slide, index) => {
          const bounds = slide.getBoundingClientRect();
          const nextDistance = Math.abs(bounds.left + bounds.width / 2 - railCenter);
          if (nextDistance < distance) {
            distance = nextDistance;
            closest = index;
          }
        });
        if (closest === 0 && baseItems.length > 1) {
          scrollToPhysical(baseItems.length, "auto");
          setActiveIndex(baseItems.length - 1);
        } else if (closest === physicalItems.length - 1 && baseItems.length > 1) {
          scrollToPhysical(1, "auto");
          setActiveIndex(0);
        } else {
          setActiveIndex(Math.max(0, closest - (baseItems.length > 1 ? 1 : 0)));
        }
      }, 140);
    };
    rail.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
    return () => {
      window.clearTimeout(updateTimer);
      rail.removeEventListener("scroll", updateActive);
    };
  }, [baseItems.length, physicalItems.length]);

  useEffect(() => {
    if (
      loading ||
      baseItems.length < 2 ||
      prefersReducedMotion ||
      isHovered ||
      isFocused ||
      isPointerDown ||
      isManuallyPaused
    ) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % baseItems.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [baseItems.length, isFocused, isHovered, isManuallyPaused, isPointerDown, loading, prefersReducedMotion]);

  const move = (direction) => {
    if (baseItems.length < 2) return;
    setActiveIndex((prev) => (prev + direction + baseItems.length) % baseItems.length);
  };
  const startDrag = (event) => {
    setIsPointerDown(true);
    const rail = railRef.current;
    if (event.pointerType !== "touch" && rail) {
      pointer.current = { active: true, startX: event.clientX, startScroll: rail.scrollLeft };
      rail.setPointerCapture?.(event.pointerId);
    }
  };
  const drag = (event) => {
    const rail = railRef.current;
    if (pointer.current.active && rail) {
      rail.scrollLeft = pointer.current.startScroll - (event.clientX - pointer.current.startX);
    }
  };
  const getCircularOffset = (index) => {
    const total = baseItems.length;
    if (total <= 1) return 0;
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const endDrag = (event) => {
    if (pointer.current.active && event?.clientX != null) {
      const delta = event.clientX - pointer.current.startX;
      if (Math.abs(delta) > 40) {
        move(delta < 0 ? 1 : -1);
      }
    }
    pointer.current.active = false;
    setIsPointerDown(false);
  };
  const resumeAutoplay = () => {
    setIsManuallyPaused(false);
    setIsHovered(false);
    setIsFocused(false);
  };

  return <section className="home-section testimonials-section" aria-labelledby="learner-reviews-title">
    <header className="testimonials-heading">
      <span className="testimonials-eyebrow">Learner experiences</span>
      <h2 id="learner-reviews-title">What Our Learners Say</h2>
      <p>Real experiences, meaningful projects and inspiring learning journeys from our community.</p>
      <small className="testimonials-disclaimer">Cards marked “Sample” are illustrative examples, not real learner reviews.</small>
      <span className="testimonials-heading-accent" aria-hidden="true" />
    </header>
    {loading ? <p className="testimonials-state" role="status">Loading approved reviews…</p> : null}
    {!loading && error ? <p className="testimonials-state" role="alert">Reviews are temporarily unavailable.</p> : null}
    {!loading && <div
      className="testimonial-carousel"
      role="region"
      aria-label="Learner reviews carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false);
      }}
    >
      <button type="button" className="testimonial-nav" onClick={() => move(-1)} aria-label="Previous testimonials"><ChevronLeft aria-hidden="true" /></button>
      <div className="testimonial-rail-wrap">
        <div className="testimonial-fade testimonial-fade-left" aria-hidden="true" />
        <div className="testimonial-rail testimonial-rail-3d" ref={railRef} onPointerDown={startDrag} onPointerUp={endDrag} onPointerCancel={endDrag}>
          {baseItems.map((item, index) => {
            const offset = getCircularOffset(index);
            const absOffset = Math.abs(offset);
            const isVisible = absOffset <= 2;
            const translateX = offset * 88;
            const translateZ = offset === 0 ? 36 : -absOffset * 90;
            const rotateY = offset === 0 ? 0 : offset * -16;
            const scale = offset === 0 ? 1.03 : Math.max(0.76, 1 - absOffset * 0.12);
            const opacity = offset === 0 ? 1 : absOffset === 1 ? 0.78 : absOffset === 2 ? 0.38 : 0;
            return (
              <div
                key={item._id || item.id || `review-${index}`}
                className={`testimonial-3d-slot${offset === 0 ? " is-centered" : ""}`}
                style={{
                  transform: `translate3d(${translateX}%, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex: 10 - absOffset,
                  pointerEvents: isVisible ? "auto" : "none",
                }}
              >
                <TestimonialCard
                  item={item}
                  isCentered={offset === 0}
                  isDuplicate={false}
                />
              </div>
            );
          })}
        </div>
        <div className="testimonial-fade testimonial-fade-right" aria-hidden="true" />
      </div>
      <button type="button" className="testimonial-nav" onClick={() => move(1)} aria-label="Next testimonials"><ChevronRight aria-hidden="true" /></button>
    </div>}
  </section>;
}
