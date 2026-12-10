import { BLOG_POSTS } from "@/lib/blog-posts";

const BASE_URL = "https://www.balajitechs.com";

const STATIC_ROUTES = [
  "",
  "/about",
  "/services",
  "/services/web-development",
  "/services/web-design",
  "/services/seo",
  "/services/crm-management",
  "/portfolio",
  "/testimonials",
  "/blog",
  "/contact",
  "/schedule-a-call",
  "/privacy",
  "/terms",
];

const BUILD_DATE = "2026-11-28";

export default function sitemap() {
  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: BUILD_DATE,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));

  const blogEntries = BLOG_POSTS.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticEntries, ...blogEntries];
}
