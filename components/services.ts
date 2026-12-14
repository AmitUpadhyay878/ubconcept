import type { Service } from "./services-accordion";

export type ServiceDetail = Service & {
  slug: string;
  sector: string;
  summary: string;
  deliverables: string[];
  stack: string[];
};

export const SERVICES: ServiceDetail[] = [
  {
    slug: "custom-web-development",
    name: "Custom web development",
    sector: "Websites and applications",
    body: "High-performance marketing websites and web applications engineered around your customers, content and business goals.",
    summary:
      "We build fast, accessible websites and web applications that reflect how your business actually works, not a template dressed up as a product.",
    deliverables: [
      "Marketing sites and landing systems",
      "Customer portals and dashboards",
      "Content-driven pages managed in-house",
      "Performance and SEO foundations",
    ],
    stack: ["React", "Next.js", "Node.js", "Cloud deployment"],
  },
  {
    slug: "saas-product-development",
    name: "SaaS product development",
    sector: "Subscription platforms",
    body: "Subscription platforms with authentication, dashboards, payments, administration tools and scalable product features.",
    summary:
      "End-to-end SaaS engineering: accounts, billing, admin tooling and the product features customers pay for, built to keep shipping after launch.",
    deliverables: [
      "Authentication and account management",
      "Subscription billing and plans",
      "Admin and operations dashboards",
      "Usage analytics and reporting",
    ],
    stack: ["Next.js", "Node.js", "Express", "MongoDB", "REST APIs"],
  },
  {
    slug: "mobile-applications",
    name: "Mobile applications",
    sector: "iOS and Android",
    body: "User-focused mobile experiences connected to reliable APIs and designed for consistent performance across modern devices.",
    summary:
      "Mobile products designed around the small screen first, with the API and backend work needed to keep them dependable in the field.",
    deliverables: [
      "Cross-platform application builds",
      "Offline-tolerant data flows",
      "Push notifications and deep links",
      "Store submission and release support",
    ],
    stack: ["React-Native", "REST APIs", "Node.js", "Cloud deployment"],
  },
  {
    slug: "backend-and-api-systems",
    name: "Backend and API systems",
    sector: "Infrastructure",
    body: "Secure backend services, third-party integrations, databases and documented APIs that keep products and operations connected.",
    summary:
      "The unglamorous layer that decides whether a product holds up: data models, permissions, integrations and APIs that other teams can trust.",
    deliverables: [
      "REST API design and documentation",
      "Database modelling and migrations",
      "Third-party and payment integrations",
      "Access control and audit trails",
    ],
    stack: ["Node.js", "Express", "MongoDB", "REST APIs"],
  },
  {
    slug: "product-design",
    name: "Product design",
    sector: "Interface systems",
    body: "User flows, wireframes and interface systems that make complex products clear before development begins.",
    summary:
      "We map the flows and build the interface system early, so complexity is resolved on paper rather than discovered halfway through build.",
    deliverables: [
      "User flows and information architecture",
      "Wireframes and interactive prototypes",
      "Design systems and component libraries",
      "Accessibility review",
    ],
    stack: ["Figma", "React", "Design systems"],
  },
  {
    slug: "dedicated-development-support",
    name: "Dedicated development support",
    sector: "Ongoing engineering",
    body: "Flexible engineering support for product releases, new features, performance improvements and ongoing maintenance.",
    summary:
      "Your existing product, still moving. We join a codebase, ship planned work and handle the maintenance that keeps it healthy.",
    deliverables: [
      "Feature delivery in agreed increments",
      "Performance and reliability improvements",
      "Dependency and security updates",
      "Release and deployment support",
    ],
    stack: ["React", "Next.js", "Node.js", "MongoDB"],
  },
];

export function getService(slug: string): ServiceDetail | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
