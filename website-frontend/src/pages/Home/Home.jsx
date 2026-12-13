/**
 * FILE: Home.jsx
 * PATH: website-frontend/src/pages/Home/Home.jsx
 * PROJECT: ProJenius
 * PURPOSE: Home page composition for the public learning platform.
 */

import HomeHero from "../../components/Home/HomeHero/HomeHero.jsx";
import LearningSection from "../../components/Home/LearningSection/LearningSection.jsx";
import WhatCanYouLearn from "../../components/Home/WhatCanYouLearn/WhatCanYouLearn.jsx";
import PopularLearning from "../../components/Home/PopularLearning/PopularLearning.jsx";
import ProductCatalog from "../../components/Products/ProductCatalog/ProductCatalog.jsx";
import ProjectLab from "../../components/Home/ProjectLab/ProjectLab.jsx";
import ParentSection from "../../components/Home/ParentSection/ParentSection.jsx";
import HomeImpact from "../../components/Home/HomeImpact/HomeImpact.jsx";
import TestimonialsSection from "../../components/Home/TestimonialsSection/TestimonialsSection.jsx";
import WorkshopGallery from "../../components/Products/WorkshopGallery/WorkshopGallery.jsx";
import CTASection from "../../components/CTASection/CTASection.jsx";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { usePublicContent } from "../../hooks/usePublicContent.js";

import "./Home.css";

export default function Home() {
  const reviewsQuery = usePublicContent("reviews");

  return (
    <main className="home-page">
      <HomeHero />
      <LearningSection />
      <WhatCanYouLearn />
      <PopularLearning />
      <ProductCatalog featured />
      <div className="home-kit-course-link">
        <span>Pair a kit with a guided learning path</span>
        <Link to="/courses">
          Explore courses <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <ProjectLab />
      <ParentSection />
      <TestimonialsSection reviewQuery={reviewsQuery} />
      <WorkshopGallery />
      <HomeImpact reviewsQuery={reviewsQuery} />
      <CTASection />
    </main>
  );
}
