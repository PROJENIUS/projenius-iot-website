import { ArrowRight, Cpu, Wrench } from "lucide-react";
import PageHero from "../../PageHero/PageHero.jsx";
import productSessionOne from "../../../assets/Products/Hero/products-session-1.png";
import productSessionTwo from "../../../assets/Products/Hero/products-session-2.png";
import productSessionThree from "../../../assets/Products/Hero/products-session-3.png";
import "./ProductsHero.css";

function ProductsPhotoScene() {
  return (
    <div className="products-photo-scene" aria-hidden="true">
      <div className="products-photo-stage">
        <svg className="products-circuit-links" viewBox="0 0 560 400" fill="none" preserveAspectRatio="none">
          <path d="M205 112 C270 112 260 205 350 205" />
          <path d="M205 288 C270 288 270 205 350 205" />
          <circle cx="205" cy="112" r="5" />
          <circle cx="205" cy="288" r="5" />
          <circle cx="350" cy="205" r="7" />
        </svg>

        <figure className="products-photo-panel products-photo-panel-main">
          <img src={productSessionOne} alt="" loading="eager" />
          <figcaption>
            <span>01</span>
            Build station
          </figcaption>
        </figure>
        <figure className="products-photo-panel products-photo-panel-sensor">
          <img src={productSessionTwo} alt="" loading="eager" />
          <figcaption>
            <span>02</span>
            PCB lab
          </figcaption>
        </figure>
        <figure className="products-photo-panel products-photo-panel-device">
          <img src={productSessionThree} alt="" loading="eager" />
          <figcaption>
            <span>03</span>
            Device build
          </figcaption>
        </figure>
        <div className="products-iot-node">
          <span />
          <strong>IoT</strong>
        </div>
      </div>
    </div>
  );
}

const productHighlights = [
  { label: "Components to explore", icon: Cpu },
  { label: "Projects to build", icon: Wrench },
];

export default function ProductsHero() {
  return (
    <PageHero
      variant="products"
      eyebrow="IoT · Robotics · Embedded Systems"
      title={<>Turn ideas into <span>real-world technology.</span></>}
      description="Explore hands-on IoT kits and practical tools for learning, prototyping, and building connected projects."
      scene={<ProductsPhotoScene />}
      sceneLabel="ProJenius product development and electronics workshop"
      actions={
        <>
          <a className="pj-btn pj-btn-primary" href="#product-catalog">
            Browse the kits <ArrowRight size={17} aria-hidden="true" />
          </a>
          <a className="pj-btn pj-btn-secondary" href="#project-showcase">
            See project ideas <ArrowRight size={17} aria-hidden="true" />
          </a>
        </>
      }
      stats={productHighlights}
    />
  );
}
