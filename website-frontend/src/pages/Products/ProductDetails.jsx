import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Layers,
  Lightbulb,
  Package,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs.jsx";
import PageHero from "../../components/PageHero/PageHero.jsx";
import { ProductDetailScene } from "../../components/PageHero/HeroScenes.jsx";
import { usePageMeta } from "../../hooks/usePageMeta.js";
import "./ProductDetails.css";

const API_BASE =
  String(import.meta.env.VITE_API_BASE_URL || "").trim().replace(/\/+$/, "") ||
  (import.meta.env.DEV ? "http://localhost:5000/api" : "");

export default function ProductDetails() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const base = /\/api$/i.test(API_BASE) ? API_BASE : `${API_BASE}/api`;
        const res = await fetch(`${base}/products/${encodeURIComponent(slug)}`);
        if (!res.ok) {
          throw new Error(res.status === 404 ? "Kit not found" : "Failed to load kit");
        }
        const data = await res.json();
        if (!cancelled) setProduct(data);
      } catch (err) {
        if (!cancelled) setError(err.message || "Unable to load product");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    if (slug && API_BASE) {
      load();
    } else {
      setLoading(false);
      setError("Product unavailable");
    }
    return () => {
      cancelled = true;
    };
  }, [slug]);

  usePageMeta({
    title: product?.name || "Kit Details",
    description: product?.description || "Explore hands-on technology kit specifications and projects.",
    canonicalPath: `/products/${slug}`,
  });

  if (loading) {
    return (
      <main className="pj-kit-detail-page">
        <div className="pj-container pj-kit-state">Loading kit details...</div>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="pj-kit-detail-page">
        <div className="pj-container pj-kit-state">
          <h1>{error || "Kit not found"}</h1>
          <Link to="/products" className="pj-btn pj-btn-primary">
            <ArrowLeft size={16} aria-hidden="true" /> Back to Products &amp; Kits
          </Link>
        </div>
      </main>
    );
  }

  const features = Array.isArray(product.features) ? product.features : [];
  const components = Array.isArray(product.components) ? product.components : [];
  const specs = Array.isArray(product.specifications) ? product.specifications : [];

  return (
    <main className="pj-kit-detail-page">
      <section className="pj-kit-hero">
        <PageHero
          variant="product-detail"
          eyebrow={product.category || "IoT learning kit"}
          title={product.name}
          description={product.description}
          scene={<ProductDetailScene image={product.image} name={product.name} />}
          sceneLabel={`Product image and connected components for ${product.name}`}
          breadcrumb={
            <Breadcrumbs
              items={[
                { label: "Products & Kits", to: "/products" },
                { label: product.name },
              ]}
            />
          }
          actions={
            <>
              <Link
                to={`/contact?type=kit&item=${encodeURIComponent(product.name)}`}
                className="pj-btn pj-btn-primary"
              >
                Enquire / Order Kit
              </Link>
              <Link
                to="/contact?type=workshop"
                className="pj-btn pj-btn-secondary"
              >
                Request Institutional Bulk Order
              </Link>
            </>
          }
          stats={[
            ...(product.ageRange
              ? [{ label: "Suitability", description: product.ageRange, icon: Sparkles }]
              : []),
            ...(product.price
              ? [{ label: "Kit price", description: product.price, icon: Package }]
              : []),
          ]}
        />
      </section>

      <section className="pj-kit-sections">
        <div className="pj-container pj-kit-sections-grid">
          {features.length > 0 && (
            <div className="pj-kit-box">
              <h2>
                <CheckCircle2 size={20} aria-hidden="true" /> Key Features &amp; Learning Benefits
              </h2>
              <ul>
                {features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          )}

          {components.length > 0 && (
            <div className="pj-kit-box">
              <h2>
                <Layers size={20} aria-hidden="true" /> Components Included
              </h2>
              <ul>
                {components.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          )}

          {specs.length > 0 && (
            <div className="pj-kit-box">
              <h2>
                <Wrench size={20} aria-hidden="true" /> Technical Specifications
              </h2>
              <ul>
                {specs.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
          )}

          {product.application && (
            <div className="pj-kit-box">
              <h2>
                <Lightbulb size={20} aria-hidden="true" /> What learners can build
              </h2>
              <p>{product.application}</p>
            </div>
          )}

          <div className="pj-kit-box">
            <h2>
              <ShieldCheck size={20} aria-hidden="true" /> Setup &amp; Support
            </h2>
            <p>
              Includes step-by-step wiring diagrams, starter code examples, and access to our Help Center troubleshooting guides.
            </p>
            <Link to="/help" className="pj-kit-inline-link">
              Visit Kit Setup &amp; Help Center →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
