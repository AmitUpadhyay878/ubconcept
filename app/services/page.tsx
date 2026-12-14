import type { Metadata } from "next";
import { MAILTO } from "@/components/projects";
import { SERVICES } from "@/components/services";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services | UBConcept",
  description:
    "Web development, SaaS platforms, mobile applications, backend systems, product design and ongoing engineering support from UBConcept.",
  keywords: [
    "web development services",
    "SaaS development",
    "mobile app development",
    "backend development",
    "API development",
    "product design",
    "software engineering",
    "React",
    "Next.js",
    "Node.js",
  ],
};

export default function Services() {
  return (
  <>
        <section className="page-hero" id="home">
          <div className="container">
            <div className="section-label green">01 / Capabilities</div>

            <h1 className="page-title">
              What we build<span className="accent">.</span>
            </h1>

            <div className="page-hero-meta">
              <p className="page-intro">
                Six connected disciplines, from interface design through to the
                backend systems and releases that keep a product running.
              </p>
              <span className="page-count">
                {String(SERVICES.length).padStart(2, "0")} / Services
              </span>
            </div>
          </div>
        </section>

        <section className="service-index">
          <div className="container">
            <div className="reveal">
              <div className="section-label">02 / Service index</div>
              <h2 className="section-title">Explore each service.</h2>
            </div>

            <div className="service-index-list">
              {SERVICES.map((service, index) => (
                <Link
                  className="service-index-item reveal"
                  href={`/services/${service.slug}`}
                  key={service.slug}
                >
                  <span className="step-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="service-index-name">{service.name}</span>
                  <span className="service-index-sector">{service.sector}</span>
                  <span className="service-index-go" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="container contact-content reveal">
            <div className="section-label green">03 / Start a conversation</div>

            <h2 className="section-title contact-title">Need one of these?</h2>

            <p className="contact-description">
              Tell us the product you have in mind and where the current process
              is slowing you down.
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
