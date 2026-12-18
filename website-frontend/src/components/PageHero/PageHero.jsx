import { useLocation } from "react-router-dom";
import {
  Bot, Cpu, Sparkles, Wrench, BookOpen, MessageCircle, Zap, Layers,
  Radio, Thermometer, Wifi,
} from "lucide-react";
import heroAboutImg from "../../assets/hero-about-learning.png";
import heroContactImg from "../../assets/hero-contact-connect.png";
import heroCoursesImg from "../../assets/hero-courses-robotics.png";
import heroFaqImg from "../../assets/hero-faq-learning.png";
import heroPricingImg from "../../assets/hero-pricing-learning.png";
import heroProductsImg from "../../assets/hero-products-iot-kit.png";
import heroRoboImg from "../../assets/hero-robo-devices.png";
import "./PageHero.css";

const PAGE_HERO_IMAGES = {
  about: heroAboutImg,
  contact: heroContactImg,
  courses: heroCoursesImg,
  faq: heroFaqImg,
  pricing: heroPricingImg,
  products: heroProductsImg,
};

const PAGE_FLOATING_ITEMS = {
  about: [
    { icon: Cpu, label: "IoT & Robotics", pos: "top-left", tone: "blue" },
    { icon: Wifi, label: "Connected Learning", pos: "top-right", tone: "yellow" },
    { icon: Bot, label: "Young Makers", pos: "bottom-left", tone: "teal" },
  ],
  courses: [
    { icon: Cpu, label: "Arduino & IoT", pos: "top-left", tone: "blue" },
    { icon: Bot, label: "AI & Robotics", pos: "top-right", tone: "yellow" },
    { icon: Zap, label: "Live Projects", pos: "bottom-left", tone: "teal" },
  ],
  products: [
    { icon: Wrench, label: "STEM Kits", pos: "top-left", tone: "yellow" },
    { icon: Layers, label: "Plug & Play", pos: "top-right", tone: "blue" },
    { icon: Cpu, label: "Smart Sensors", pos: "bottom-left", tone: "teal" },
  ],
  pricing: [
    { icon: Cpu, label: "IoT Kits", pos: "top-left", tone: "blue" },
    { icon: Radio, label: "Hands-on Projects", pos: "top-right", tone: "yellow" },
    { icon: Wrench, label: "Flexible Learning", pos: "bottom-left", tone: "teal" },
  ],
  blog: [
    { icon: BookOpen, label: "Tech Guides", pos: "top-left", tone: "blue" },
    { icon: Sparkles, label: "Student Builds", pos: "top-right", tone: "yellow" },
    { icon: Cpu, label: "IoT Insights", pos: "bottom-left", tone: "teal" },
  ],
  contact: [
    { icon: MessageCircle, label: "Quick Support", pos: "top-left", tone: "yellow" },
    { icon: Wifi, label: "IoT Kit Help", pos: "top-right", tone: "blue" },
    { icon: Cpu, label: "School Labs", pos: "bottom-left", tone: "teal" },
  ],
  faq: [
    { icon: Thermometer, label: "Kit Setup", pos: "top-left", tone: "blue" },
    { icon: Wifi, label: "Device Help", pos: "top-right", tone: "yellow" },
    { icon: BookOpen, label: "Learning Guide", pos: "bottom-left", tone: "teal" },
  ],
};

function getPageKey(pathname, className) {
  const source = `${pathname} ${className}`.toLowerCase();
  if (source.includes("about")) return "about";
  if (source.includes("course")) return "courses";
  if (source.includes("product") || source.includes("kit")) return "products";
  if (source.includes("pricing") || source.includes("plan")) return "pricing";
  if (source.includes("blog")) return "blog";
  if (source.includes("contact")) return "contact";
  if (source.includes("faq") || source.includes("help")) return "faq";
  return "courses";
}

export default function PageHero({
  breadcrumb = null,
  eyebrow,
  title,
  description,
  actions,
  children = null,
  className = "",
  variant = "",
  scene = null,
  sceneLabel = "ProJenius IoT and Robotics learning robot with connected devices",
}) {
  const { pathname } = useLocation();
  const pageKey = getPageKey(pathname, `${className} ${variant}`);
  const floatingItems = PAGE_FLOATING_ITEMS[pageKey] || PAGE_FLOATING_ITEMS.courses;
  const heroImage = PAGE_HERO_IMAGES[variant] || heroRoboImg;

  return (
    <section
      className={`page-hero${variant ? ` page-hero--${variant}` : ""}${
        className ? ` ${className}` : ""
      }`}
      aria-labelledby="page-hero-title"
    >
      <div className="page-hero-inner">
        {breadcrumb && <div className="page-hero-breadcrumb">{breadcrumb}</div>}

        <div className="page-hero-split">
          <div className="page-hero-copy">
            {eyebrow && <span className="page-hero-eyebrow">{eyebrow}</span>}
            <h1 id="page-hero-title">{title}</h1>
            <svg
              className="page-hero-title-curve"
              viewBox="0 0 360 16"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M4 12 C 95 2, 265 2, 356 12"
                stroke="#FBAD16"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
            {description && <p className="page-hero-description">{description}</p>}
            {children && <div className="page-hero-extra">{children}</div>}
            {actions && <div className="page-hero-actions">{actions}</div>}
          </div>

          <div className="page-hero-visual" role="img" aria-label={sceneLabel}>
            <div className="page-hero-arc-bg" aria-hidden="true" />
            <div className="page-hero-rings" aria-hidden="true">
              <span className="page-hero-ring page-hero-ring--outer" />
              <span className="page-hero-ring page-hero-ring--mid" />
              <span className="page-hero-ring page-hero-ring--inner" />
            </div>
            {floatingItems.map(({ icon: Icon, label, pos, tone }) => (
              <div
                key={label}
                className={`page-hero-float-el page-hero-float-el--${pos} page-hero-float-el--${tone}`}
                aria-hidden="true"
              >
                <Icon size={16} strokeWidth={2.2} />
                <span>{label}</span>
              </div>
            ))}
            {scene || (
              <img
                src={heroImage}
                alt={sceneLabel}
                className="page-hero-robo-img"
                loading="eager"
                decoding="async"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
