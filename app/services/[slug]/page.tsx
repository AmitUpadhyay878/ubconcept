import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MAILTO } from "@/components/projects";
import { getService, SERVICES } from "@/components/services";
import { TechPill } from "@/components/tech-pill";
import Link from "next/link";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) return { title: "Service not found | UBConcept" };

  return {
    title: `${service.name} | UBConcept`,
    description: service.summary,
    keywords: [
      service.name.toLowerCase(),
      "web development",
      "software development",
      ...service.stack.map((tech) => tech.toLowerCase()),
    ],
  };
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) notFound();

  const index = SERVICES.findIndex((item) => item.slug === service.slug);
  const next = SERVICES[(index + 1) % SERVICES.length];

  return (
   <>
        <section className="page-hero" id="home">
          <div className="container">
            <div className="section-label green">
              Service {String(index + 1).padStart(2, "0")} /{" "}
              {SERVICES.length.toString().padStart(2, "0")}
            </div>

            <h1 className="page-title">
              {service.name}
              <span className="accent">.</span>
            </h1>

            <div className="page-hero-meta">
              <p className="page-intro">{service.summary}</p>
              <span className="page-count">{service.sector}</span>
            </div>
          </div>
        </section>

        <section className="service-detail">
          <div className="container service-detail-grid">
            <div className="service-detail-copy reveal">
              <div className="section-label">01 / What is included</div>
              <h2 className="section-title">Deliverables.</h2>
              <p className="services-intro">{service.body}</p>
            </div>

            <ul className="service-deliverables reveal">
              {service.deliverables.map((item, itemIndex) => (
                <li key={item}>
                  <span className="step-number">
                    {String(itemIndex + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="process light-section" id="process">
          <div className="container">
            <div className="reveal">
              <div className="section-label">02 / Core technology</div>
              <h2 className="section-title">Built with the same stack.</h2>
            </div>

            <div className="technology-row reveal">
              <strong>Typical stack</strong>
              {service.stack.map((tech) => (
                <TechPill key={tech} tech={tech} />
              ))}
            </div>
          </div>
        </section>

        <section className="service-next">
          <div className="container">
            <Link className="service-next-link reveal" href={`/services/${next.slug}`}>
              <span className="step-number">Next service</span>
              <span className="service-next-name">{next.name}</span>
              <span className="service-index-go" aria-hidden="true">
                ↗
              </span>
            </Link>

            <div className="service-next-back">
              <Link className="text-link" href="/services">
                All services
              </Link>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="container contact-content reveal">
            <div className="section-label green">03 / Start a conversation</div>

            <h2 className="section-title contact-title">
              Start with {service.name.toLowerCase()}.
            </h2>

            <p className="contact-description">
              Tell us who the product is for, what they need to accomplish and
              where the current process is slowing them down.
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
