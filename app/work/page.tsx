import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { MAILTO, PROJECTS } from "@/components/projects";
import { TechPill } from "@/components/tech-pill";

export const metadata: Metadata = {
  title: "Work | UBConcept",
  description:
    "Selected UBConcept projects across learning, security, education and recruitment platforms.",
  keywords: [
    "portfolio",
    "case studies",
    "web development projects",
    "SaaS projects",
    "mobile app projects",
    "React projects",
    "Next.js projects",
    "Node.js projects",
    "software development portfolio",
  ],
};

const CAPABILITIES = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "REST APIs",
  "Cloud deployment",
];

export default function Work() {
  return (
      <>
        <section className="page-hero" id="home">
          <div className="container">
            <div className="section-label green">Projects</div>

            <h1 className="page-title">
              Selected work<span className="accent">.</span>
            </h1>

            <div className="page-hero-meta">
              <p className="page-intro">
                Learning, security, education and recruitment platforms developed
                from initial concept to launch.
              </p>
              <span className="page-count">
                {String(PROJECTS.length).padStart(2, "0")} / Projects
              </span>
            </div>
          </div>
        </section>

        <section className="work work--index">
          <div className="container">
            <div className="work-grid">
              {PROJECTS.map((project, index) => (
                <ProjectCard project={project} index={index} detailed key={project.name} />
              ))}
            </div>
          </div>
        </section>

        <section className="process light-section" id="process">
          <div className="container">
            <div className="reveal">
              <div className="section-label">03 / Delivery model</div>
              <h2 className="section-title">Built with the same stack.</h2>
            </div>

            <div className="technology-row reveal">
              <strong>Core technology</strong>
              {CAPABILITIES.map((tech) => (
                <TechPill key={tech} tech={tech} />
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="container contact-content reveal">
            <div className="section-label green">04 / Start a conversation</div>

            <h2 className="section-title contact-title">Have a product in mind?</h2>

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
