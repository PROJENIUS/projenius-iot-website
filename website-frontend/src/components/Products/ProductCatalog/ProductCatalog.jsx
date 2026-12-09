import { useMemo, useState } from "react";
import {
  ArrowRight,
  Cpu,
  Flame,
  Layers,
  PackageCheck,
  Search,
  ShoppingCart,
  Sparkles,
  Users,
  Wifi,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";
import sampleIotKitImage from "../../../assets/Products/kit-iot.webp";
import sampleRoboticsKitImage from "../../../assets/Products/kit-robotics.webp";
import sampleArduinoKitImage from "../../../assets/Products/kit-arduino.webp";
import sampleAdvancedKitImage from "../../../assets/Products/kit-advanced.webp";
import sampleAirProjectImage from "../../../assets/Products/project-air.webp";
import sampleRobotProjectImage from "../../../assets/Products/project-robot.webp";
import { usePublicContent } from "../../../hooks/usePublicContent.js";
import "./ProductCatalog.css";

const SAMPLE_KITS = [
  {
    slug: "projenius-iot-learning-kit",
    name: "ProJenius IoT Learning Kit",
    category: "IoT",
    audience: "School & College Beginners",
    badge: "Sample Kit · Card A",
    variant: "a",
    description:
      "Build cloud-connected devices with Wi-Fi microcontrollers, environmental sensors, and guided starter experiments.",
    image: sampleIotKitImage,
    components: ["ESP32 Wi-Fi Board", "DHT11 & Gas Sensors", "OLED Display", "Breadboard & Jumpers"],
    outcome: "Design and deploy live IoT dashboards and smart alerts.",
    projects: "8 Guided Builds",
    popular: true,
    sample: true,
  },
  {
    slug: "projenius-robotics-kit",
    name: "ProJenius Robotics Kit",
    category: "Robotics",
    audience: "Grades 6–12 & Makers",
    badge: "Sample Kit · Card B",
    variant: "b",
    description:
      "Assemble autonomous rovers with motor drivers, ultrasonic obstacle avoidance, and programmable motion control.",
    image: sampleRoboticsKitImage,
    components: ["2WD Chassis", "Ultrasonic Sensor", "L298N Motor Driver", "Arduino-Compatible MCU"],
    outcome: "Master kinematics, sensor feedback, and autonomous navigation.",
    projects: "6 Rover Builds",
    sample: true,
  },
  {
    slug: "projenius-smart-automation-kit",
    name: "ProJenius Smart Automation Kit",
    category: "Automation",
    audience: "College & Innovation Labs",
    badge: "Sample Kit · Card C",
    variant: "c",
    description:
      "Engineer relay-controlled smart switches, automated lighting, and energy-monitoring prototypes.",
    image: sampleAdvancedKitImage,
    components: ["4-Channel Relay", "PIR Motion Sensor", "Current Sensor", "ESP8266 Controller"],
    outcome: "Automate real-world appliances with safe relay logic and telemetry.",
    projects: "10 Automation Labs",
    sample: true,
  },
  {
    slug: "projenius-sensor-exploration-kit",
    name: "ProJenius Sensor Exploration Kit",
    category: "Electronics",
    audience: "Curious Learners (Ages 10+)",
    badge: "Sample Kit · Card D",
    variant: "d",
    description:
      "Discover how light, sound, moisture, and temperature translate into digital signals and interactive outputs.",
    image: sampleAirProjectImage,
    components: ["12-in-1 Sensor Array", "Buzzer & RGB LEDs", "Potentiometers", "Resistor Pack"],
    outcome: "Understand analog/digital interfacing and real-time calibration.",
    projects: "12 Mini Experiments",
    sample: true,
  },
  {
    slug: "projenius-ai-smart-vision-kit",
    name: "ProJenius AI & Smart Vision Kit",
    category: "AI & Vision",
    audience: "College & Engineering",
    badge: "Sample Kit · Card E",
    variant: "e",
    description:
      "Combine edge-AI camera modules with embedded microcontrollers for object detection and smart sorting.",
    image: sampleRobotProjectImage,
    components: ["ESP32-CAM Module", "Servo Pan-Tilt", "FTDI Programmer", "MicroSD & Lens"],
    outcome: "Build edge-vision prototypes and real-time classification workflows.",
    projects: "5 Edge-AI Builds",
    sample: true,
  },
  {
    slug: "projenius-electronics-starter-kit",
    name: "ProJenius Electronics Starter Kit",
    category: "Electronics",
    audience: "First-Time Builders",
    badge: "Sample Kit · Card F",
    variant: "f",
    description:
      "A structured foundation in breadboarding, circuit laws, logic gates, and microcontroller programming.",
    image: sampleArduinoKitImage,
    components: ["Uno R3 Board", "830-Point Breadboard", "7-Segment Display", "65+ Jumper Wires"],
    outcome: "Read circuit diagrams confidently and prototype from scratch.",
    projects: "15 Core Circuits",
    sample: true,
  },
];

const CARD_VARIANTS = ["a", "b", "c", "d", "e", "f"];

function getProductKey(product) {
  return product._id || product.slug || product.name;
}

function getCategoryIcon(category = "") {
  const value = category.toLowerCase();
  if (value.includes("robot")) return Wrench;
  if (value.includes("iot") || value.includes("smart") || value.includes("auto")) return Wifi;
  if (value.includes("ai") || value.includes("vision")) return Sparkles;
  return Layers;
}

function handleTiltMove(event) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  card.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
  card.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
  card.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
  card.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
}

function handleTiltLeave(event) {
  const card = event.currentTarget;
  card.style.setProperty("--rx", "0deg");
  card.style.setProperty("--ry", "0deg");
}

export default function ProductCatalog({ featured = false }) {
  const { items: products, loading, error } = usePublicContent("products");
  const [active, setActive] = useState("All Kits");
  const [query, setQuery] = useState("");

  const sourceProducts =
    !loading && (error || products.length === 0) ? SAMPLE_KITS : products;
  const showingSampleKits = sourceProducts === SAMPLE_KITS;

  const categories = useMemo(
    () => [...new Set(sourceProducts.map((product) => product.category).filter(Boolean))],
    [sourceProducts]
  );

  const shown = useMemo(() => {
    const search = query.trim().toLowerCase();
    return sourceProducts.filter((product) => {
      const matchesCategory = active === "All Kits" || product.category === active;
      const matchesSearch =
        !search ||
        [product.name, product.description, product.category, product.audience, product.outcome]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(search));
      return matchesCategory && matchesSearch;
    });
  }, [active, query, sourceProducts]);

  const visibleProducts = featured ? shown.slice(0, 3) : shown;
  const filterOptions = ["All Kits", ...categories];

  return (
    <section
      className={`product-catalog products-shell${featured ? " product-catalog-featured" : ""}`}
      id={featured ? "featured-kits" : "product-catalog"}
      aria-labelledby={featured ? "featured-kits-title" : "catalog-title"}
    >
      <div className="products-section-heading" data-animate="fade-up">
        <span className="section-kicker">
          <i aria-hidden="true" />
          <span>{featured ? "Build with real components" : "Explore Our Kits"}</span>
          <i aria-hidden="true" />
        </span>

        <h2 id={featured ? "featured-kits-title" : "catalog-title"}>
          {featured ? (
            <>
              Meet the <em>maker kits</em>
            </>
          ) : (
            <>
              Hands-on STEM <em>Kits</em>
            </>
          )}
        </h2>

        <p>
          {featured
            ? "Purposeful electronics kits to turn curiosity into hands-on IoT and robotics projects."
            : "Six distinct hardware learning kits crafted for school students, college innovators, and engineering labs."}
        </p>
      </div>

      {!featured && (
        <div className="product-catalog-controls" data-animate="fade-up">
          <div
            className="product-filter-row"
            role="group"
            aria-label="Filter product kits"
          >
            {filterOptions.map((category) => {
              const Icon =
                category === "All Kits" ? ShoppingCart : getCategoryIcon(category);
              return (
                <button
                  type="button"
                  key={category}
                  className={`product-filter${active === category ? " active" : ""}`}
                  onClick={() => setActive(category)}
                  aria-pressed={active === category}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{category}</span>
                </button>
              );
            })}
          </div>

          <label className="product-search">
            <Search size={17} aria-hidden="true" />
            <input
              type="search"
              aria-label="Search kits"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search kits, sensors, or levels..."
            />
          </label>
        </div>
      )}

      {showingSampleKits && (
        <p className="kit-sample-note" role="note">
          Sample placeholder catalog — illustrative ProJenius kits shown for preview until live inventory is published.
        </p>
      )}

      {loading ? (
        <p className="catalog-state" role="status">
          Loading available kits…
        </p>
      ) : visibleProducts.length ? (
        <div className="kit-showcase-grid">
          {visibleProducts.map((product, index) => {
            const variant = product.variant || CARD_VARIANTS[index % CARD_VARIANTS.length];
            const components = Array.isArray(product.components)
              ? product.components
              : Array.isArray(product.features)
                ? product.features
                : [];
            const slug = product.slug;
            const productUrl = slug
              ? `/products/${encodeURIComponent(slug)}`
              : "/contact";

            return (
              <article
                key={`${active}-${getProductKey(product)}`}
                className={`kit-showcase-card kit-variant-${variant}`}
                style={{ "--card-index": index }}
                onMouseMove={variant === "a" || variant === "f" ? handleTiltMove : undefined}
                onMouseLeave={variant === "a" || variant === "f" ? handleTiltLeave : undefined}
              >
                <div className="kit-card-surface">
                  <div className="kit-card-top">
                    <span className="kit-card-level">
                      {product.popular ? <Flame size={13} aria-hidden="true" /> : <Cpu size={13} aria-hidden="true" />}
                      <span>{product.audience || product.category || "STEM Kit"}</span>
                    </span>
                    {product.projects && (
                      <span className="kit-card-projects">{product.projects}</span>
                    )}
                  </div>

                  <div className="kit-visual-stage">
                    <div className="kit-visual-backdrop" aria-hidden="true" />
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={`${product.name} hardware kit`}
                        className="kit-visual-img"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="kit-visual-placeholder" aria-hidden="true">
                        <PackageCheck size={40} />
                      </div>
                    )}
                  </div>

                  <div className="kit-card-content">
                    <h3>{product.name}</h3>
                    <p className="kit-card-desc">{product.description}</p>

                    {components.length > 0 && (
                      <div className="kit-components-block">
                        <span className="kit-block-label">Key Components</span>
                        <ul className="kit-components-list">
                          {components.slice(0, 4).map((item, itemIndex) => (
                            <li key={`${item}-${itemIndex}`}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {product.outcome && (
                      <div className="kit-outcome-block">
                        <span className="kit-block-label">Learning Outcome</span>
                        <p>{product.outcome}</p>
                      </div>
                    )}

                    <div className="kit-card-footer">
                      <span className="kit-audience-meta">
                        <Users size={14} aria-hidden="true" />
                        <span>{product.category || "Hands-on Kit"}</span>
                      </span>
                      <Link className="kit-explore-cta" to={productUrl}>
                        <span>Explore Details</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="catalog-state" role="status">
          No kits match your current filter. Try clearing the search or selecting &ldquo;All Kits&rdquo;.
        </p>
      )}
    </section>
  );
}
