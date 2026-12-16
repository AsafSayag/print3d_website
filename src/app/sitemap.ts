import type { MetadataRoute } from "next";
import { CONTACT } from "@/lib/constants";
import { PORTFOLIO_PROJECTS, PROJECT_PAGES_LAST_MODIFIED } from "@/lib/portfolioContent";
import { blogArticleSlugs, getBlogArticle } from "./knowledge/content";
import { glossaryTermSlugs } from "./knowledge/glossary";

/**
 * Project pages that have their own route under /projects — derived from the
 * portfolio, which is the single source of truth for which projects exist and
 * which are live (`PORTFOLIO_PROJECTS` is already filtered by
 * HIDDEN_PROJECT_SLUGS). A project earns a sitemap entry exactly when its card
 * links through to a case-study page, i.e. it has an `href`.
 *
 * Derived rather than hand-listed: the previous hardcoded list had drifted to 6
 * slugs while 20 project pages were live, leaving 14 of them out of the sitemap.
 */
const PROJECT_PAGES = PORTFOLIO_PROJECTS.flatMap((p) =>
  p.href ? [{ path: p.href, updated: p.updated ?? PROJECT_PAGES_LAST_MODIFIED }] : []
);

/** Fixed content-update stamp — keeps the sitemap fully static (no request-time
 *  API), so it stays SSG/cache-friendly. The fallback for entries without their
 *  own date below; give a page its own date when it changes materially, rather
 *  than bumping this for everything. */
const LAST_MODIFIED = "2026-07-17";

/** Last material change to the glossary term pages (their shared template). */
const GLOSSARY_LAST_MODIFIED = "2026-11-06";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = CONTACT.siteUrl;
  const entry = (
    path: string,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: number,
    lastModified = LAST_MODIFIED,
  ): MetadataRoute.Sitemap[number] => ({
    url: `${base}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });

  const staticPages: MetadataRoute.Sitemap = [
    entry("/", "weekly", 1, "2026-11-03"),
    entry("/services/architectural-models", "monthly", 0.9, "2026-10-22"),
    entry("/services/urban-renewal-models", "monthly", 0.8, "2026-12-16"),
    entry("/about", "monthly", 0.7, "2026-11-06"),
    entry("/contact", "yearly", 0.6, "2026-11-05"),
    entry("/projects", "weekly", 0.9, "2026-11-03"),
    entry("/knowledge", "weekly", 0.9, "2026-11-03"),
    entry("/knowledge/articles", "weekly", 0.8, "2026-11-03"),
    entry("/knowledge/glossary", "weekly", 0.8, GLOSSARY_LAST_MODIFIED),
    entry("/faq", "monthly", 0.6, "2026-11-06"),
    entry("/legal", "yearly", 0.3),
    entry("/legal/privacy", "yearly", 0.3),
    entry("/legal/terms", "yearly", 0.3),
    entry("/legal/cookies", "yearly", 0.3),
    entry("/legal/accessibility", "yearly", 0.3),
  ];

  const projects = PROJECT_PAGES.map(({ path, updated }) =>
    entry(path, "monthly", 0.7, updated)
  );

  // Each article carries its own update date, so a new or edited article tells
  // Google it changed without bumping every other entry.
  const articles = blogArticleSlugs().map((slug) =>
    entry(`/knowledge/${slug}`, "monthly", 0.8, getBlogArticle(slug)?.updatedDate)
  );

  const glossary = glossaryTermSlugs().map((slug) =>
    entry(`/knowledge/glossary/${slug}`, "monthly", 0.5, GLOSSARY_LAST_MODIFIED)
  );

  return [...staticPages, ...projects, ...articles, ...glossary];
}
