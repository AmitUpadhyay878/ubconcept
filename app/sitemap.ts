import { MetadataRoute } from "next";

const BASE_URL = "https://ubconcept.vercel.app";

const STATIC_PAGES = [
  { path: "", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "work", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "services", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "privacy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "terms", priority: 0.3, changeFrequency: "yearly" as const },
];

const SERVICE_SLUGS = [
  "custom-web-development",
  "saas-product-development",
  "mobile-applications",
  "backend-and-api-systems",
  "product-design",
  "dedicated-development-support",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = STATIC_PAGES.map((page) => ({
    url: `${BASE_URL}/${page.path}`,
    lastModified: new Date(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const serviceEntries = SERVICE_SLUGS.map((slug) => ({
    url: `${BASE_URL}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticEntries, ...serviceEntries];
}