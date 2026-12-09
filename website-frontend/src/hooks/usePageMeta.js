/**
 * FILE: usePageMeta.js
 * PATH: website-frontend/src/hooks/usePageMeta.js
 * PROJECT: ProJenius
 * PURPOSE: Route-specific SEO title, meta description, and canonical URL management.
 */

import { useEffect } from "react";
import { siteConfig } from "../config/site.js";

export function usePageMeta({ title, description, canonicalPath } = {}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${siteConfig.companyName}`
      : `${siteConfig.companyName} | ${siteConfig.tagline}`;
    document.title = fullTitle;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "description";
        document.head.appendChild(meta);
      }
      meta.content = description;
    }

    if (canonicalPath && typeof window !== "undefined") {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement("link");
        link.rel = "canonical";
        document.head.appendChild(link);
      }
      link.href = `${window.location.origin}${canonicalPath}`;
    }
  }, [title, description, canonicalPath]);
}
