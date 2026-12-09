import { useState } from "react";
import { ArrowRight, Cpu, Package, Wifi, Wrench } from "lucide-react";
import PageHero from "../../PageHero/PageHero.jsx";
import { ProductsScene } from "../../PageHero/HeroScenes.jsx";
import heroKit from "../../../assets/Products/hero-kit.jpg";
import heroKitFallback from "../../../assets/Products/hero-kit.webp";

function HeroKitImage() {
  const [imageSource, setImageSource] = useState(heroKit);
  const [imageFailed, setImageFailed] = useState(false);

  function handleImageError() {
    if (imageSource !== heroKitFallback) {
      setImageSource(heroKitFallback);
      return;
    }

    setImageFailed(true);
  }

  if (imageFailed) {
    return (
      <span className="product-scene-photo-fallback">
        <Package size={46} aria-hidden="true" />
      </span>
    );
  }

  return (
    <img
      className="product-scene-photo"
      src={imageSource}
      alt="ProJenius IoT learning kit with robotics components and electronics"
      loading="eager"
      decoding="async"
      onError={handleImageError}
    />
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
      scene={<ProductsScene><HeroKitImage /></ProductsScene>}
      sceneLabel="IoT learning kit presented with separated sensor, signal, and controller components"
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
