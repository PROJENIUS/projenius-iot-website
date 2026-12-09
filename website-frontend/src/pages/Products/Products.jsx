import ProductsHero from "../../components/Products/ProductsHero/ProductsHero.jsx";
import ProductCatalog from "../../components/Products/ProductCatalog/ProductCatalog.jsx";
import WhatYouCanBuild from "../../components/Products/WhatYouCanBuild/WhatYouCanBuild.jsx";
import KitLearningProcess from "../../components/Products/KitLearningProcess/KitLearningProcess.jsx";
import ProjectShowcase from "../../components/Products/ProjectShowcase/ProjectShowcase.jsx";
import InstitutionalSolutions from "../../components/Products/InstitutionalSolutions/InstitutionalSolutions.jsx";
import WorkshopGallery from "../../components/Products/WorkshopGallery/WorkshopGallery.jsx";
import Testimonials from "../../components/Products/Testimonials/Testimonials.jsx";
import BulkOrders from "../../components/Products/BulkOrders/BulkOrders.jsx";
import "./Products.css";

export default function Products() {
  return (
    <main className="products-page">
      <ProductsHero />
      <ProductCatalog />
      <WhatYouCanBuild />
      <KitLearningProcess />
      <ProjectShowcase />
      <InstitutionalSolutions />
      <WorkshopGallery />
      <Testimonials />
      <BulkOrders />
    </main>
  );
}
