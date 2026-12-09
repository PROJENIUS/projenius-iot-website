/**
 * FILE: Blog.jsx
 * PATH: website-frontend/src/pages/Blog/Blog.jsx
 * PROJECT: ProJenius Kids
 * PURPOSE: Blog listing and/or article presentation.
 * EXPORTS/DECLARATIONS: Blog, BlogDetails
 * IMPORTS: react-router-dom, ../../components/CTASection/CTASection.jsx, ../../components/Blog/BlogHero/BlogHero.jsx, ../../components/Blog/Blogs/Blogs.jsx, ../../components/Blog/BlogDetail/BlogDetail.jsx, ./Blog.css
 * HOOKS: None detected by static scan.
 * API PATH LITERALS: No literal /api path detected; dynamic endpoint construction may still exist.
 * NOTES: Generated documentation header proposal; verify before inserting. No application logic is changed.
 */

import { Link } from "react-router-dom";

import CTASection from "../../components/CTASection/CTASection.jsx";
import BlogHero from "../../components/Blog/BlogHero/BlogHero.jsx";
import Blogs from "../../components/Blog/Blogs/Blogs.jsx";
import BlogDetail from "../../components/Blog/BlogDetail/BlogDetail.jsx";

import "./Blog.css";

export function Blog() {
  return (
    <>
      <BlogHero />
      <Blogs />
      <CTASection />
    </>
  );
}

export function BlogDetails() {
  return <BlogDetail />;
}
