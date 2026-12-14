import type { Metadata } from "next";
import { MAILTO } from "@/components/projects";

export const metadata: Metadata = {
  title: "Sitemap | UBConcept",
  description: "Complete site structure for UBConcept — independent software studio building websites, SaaS platforms, mobile apps, and internal systems.",
  robots: {
    index: true,
    follow: true,
  },
};

const NAV_SECTIONS = [
  {
    label: "Core Pages",
    items: [
      { href: "/", title: "Home", description: "Independent software studio — software built for the work." },
      { href: "/work", title: "Work", description: "Selected projects across learning, security, education and recruitment." },
      { href: "/services", title: "Services", description: "Custom web development, SaaS, mobile apps, backend, product design, and dedicated support." },
    ],
  },
  {
    label: "Service Details",
    items: [
      { href: "/services/custom-web-development", title: "Custom Web Development", description: "High-performance marketing websites and web applications." },
      { href: "/services/saas-product-development", title: "SaaS Product Development", description: "Subscription platforms with auth, billing, dashboards, and admin tools." },
      { href: "/services/mobile-applications", title: "Mobile Applications", description: "Cross-platform mobile experiences with reliable APIs." },
      { href: "/services/backend-and-api-systems", title: "Backend & API Systems", description: "Secure backend services, integrations, databases, and documented APIs." },
      { href: "/services/product-design", title: "Product Design", description: "User flows, wireframes, design systems, and accessibility review." },
      { href: "/services/dedicated-development-support", title: "Dedicated Development Support", description: "Flexible engineering support for releases, features, and maintenance." },
    ],
  },
  {
    label: "Legal & Meta",
    items: [
      { href: "/privacy-policy", title: "Privacy Policy", description: "How we collect, use, and protect your data." }
]
}
]


export default function SitemapPage() {
  return (
    <>
      <section className="page-hero" id="home">
        <div className="container">
          <div className="section-label green">Site structure</div>

          <h1 className="page-title">
            Sitemap<span className="accent">.</span>
          </h1>

          <div className="page-hero-meta">
            <p className="page-intro">
              Complete overview of all pages and sections across the UBConcept website.
            </p>
            <span className="page-count">
              {NAV_SECTIONS.reduce((acc, s) => acc + s.items.length, 0)} / Pages
            </span>
          </div>
        </div>
      </section>

      <section className="sitemap-content" aria-labelledby="sitemap-heading">
        <div className="container">
          <h2 id="sitemap-heading" className="sr-only">Site navigation</h2>
          {NAV_SECTIONS.map((section, sectionIndex) => (
            <div key={section.label} className="reveal" style={{ marginTop: sectionIndex === 0 ? 0 : "100px" }}>
              <div className="section-label" style={{ marginBottom: "24px" }}>
                {section.label}
              </div>
              <ul className="sitemap-list">
                {section.items.map((item, itemIndex) => (
                  <li key={item.href} className="sitemap-item reveal" style={{ transitionDelay: `${itemIndex * 40}ms` }}>
                    <a href={item.href} className="sitemap-link">
                      <span className="sitemap-title">{item.title}</span>
                      <span className="sitemap-desc">{item.description}</span>
                      <span className="sitemap-href">{item.href}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="container contact-content reveal">
          <div className="section-label green">Connect</div>

          <h2 className="section-title contact-title">Start a project</h2>

          <p className="contact-description">
            Tell us who the product is for, what they need to accomplish and where
            the current process is slowing them down.
          </p>

          <div className="contact-actions">
            <a className="button magnetic" href={MAILTO}>
              <span>Email your brief</span>
              <span className="button-icon">↗</span>
            </a>

            <a className="text-link" href="mailto:info.ubconcept@gmail.com">
              info.ubconcept@gmail.com
            </a>
          </div>
        </div>
      </section>
    </>
  );
}