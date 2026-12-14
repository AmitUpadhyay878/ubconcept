import ServicesAccordion, { type Service } from "@/components/services-accordion";
import { ProjectCard } from "@/components/project-card";
import { Testimonials } from "@/components/testimonial";
import { MAILTO, PROJECTS } from "@/components/projects";
import { TechPill } from "@/components/tech-pill";

const SERVICES: Service[] = [
  {
    name: "Custom web development",
    body: "High-performance marketing websites and web applications engineered around your customers, content and business goals.",
  },
  {
    name: "SaaS product development",
    body: "Subscription platforms with authentication, dashboards, payments, administration tools and scalable product features.",
  },
  {
    name: "Mobile applications",
    body: "User-focused mobile experiences connected to reliable APIs and designed for consistent performance across modern devices.",
  },
  {
    name: "Backend and API systems",
    body: "Secure backend services, third-party integrations, databases and documented APIs that keep products and operations connected.",
  },
  {
    name: "Product design",
    body: "User flows, wireframes and interface systems that make complex products clear before development begins.",
  },
  {
    name: "Dedicated development support",
    body: "Flexible engineering support for product releases, new features, performance improvements and ongoing maintenance.",
  },
];

const TICKER = [
  "React development",
  "Node.js systems",
  "SaaS platforms",
  "Mobile applications",
  "API engineering",
  "Product design",
];

const PROCESS = [
  {
    title: "Define the release",
    body: "We identify the users, business goal, critical workflow and smallest release capable of producing a useful result.",
  },
  {
    title: "Design and build",
    body: "We prototype the important interactions, establish the technical foundation and build the product in reviewable increments.",
  },
  {
    title: "Launch and improve",
    body: "We test critical paths, release the product and use real customer feedback to prioritise the next improvements.",
  },
];

const TECHNOLOGIES = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "REST APIs",
  "Cloud deployment",
];

export default function Home() {
  return (
  <>
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="section-label green">Independent software studio</div>

              <h1 className="hero-title">
                <span className="title-line">
                  <span className="title-inner">Software built</span>
                </span>
                <span className="title-line">
                  <span className="title-inner accent">for the work.</span>
                </span>
              </h1>

              <p className="hero-description">
                UBConcept designs and develops websites, SaaS platforms, mobile
                apps and internal systems for startups and growing businesses.
              </p>

              <div className="hero-actions">
                <a className="button magnetic" href={MAILTO}>
                  <span>Start a project</span>
                  <span className="button-icon">↗</span>
                </a>

                <a className="text-link" href="#work">
                  Explore our work ↓
                </a>
              </div>
            </div>

            <div className="hero-art" aria-label="Animated software system illustration">
              <span className="art-meta top">FIG 01 / PRODUCT SYSTEM</span>
              <span className="art-meta bottom">UBCONCEPT / DIGITAL ENGINEERING</span>
              <span className="art-cursor">LIVE SYSTEM</span>

              <svg viewBox="0 0 500 500" role="img" aria-hidden="true">
                <g fill="none" stroke="#9fb792" strokeWidth="0.7">
                  <line x1="45" y1="250" x2="455" y2="250" strokeDasharray="3 6" />
                  <line x1="250" y1="45" x2="250" y2="455" strokeDasharray="3 6" />
                  <circle cx="250" cy="250" r="168" strokeDasharray="2 7" />
                  <circle cx="250" cy="250" r="115" strokeDasharray="2 8" />
                </g>

                <g className="orbital-group" fill="none" stroke="#c4ff61" strokeWidth="1.8">
                  {[0, 18, 36, 54, 72, 90, 108, 126, 144, 162].map((angle) => (
                    <ellipse
                      key={angle}
                      cx="250"
                      cy="250"
                      rx="145"
                      ry="62"
                      transform={`rotate(${angle} 250 250)`}
                    />
                  ))}
                </g>

                <circle cx="250" cy="250" r="8" fill="#f1f0e7" />
                <circle cx="250" cy="250" r="17" fill="none" stroke="#c4ff61" />

                <g fill="none" stroke="#d8e4d2">
                  <path d="M326 142 L371 95 L434 95" />
                  <path d="M172 356 L130 404 L73 404" />
                </g>

                <g fill="#d8e4d2" fontFamily="DM Mono, monospace" fontSize="9">
                  <text x="375" y="87">API / CONNECTED</text>
                  <text x="73" y="423">BUILD / SCALE / SHIP</text>
                </g>
              </svg>
            </div>
          </div>

          <span className="hero-number">SCROLL / 001</span>
        </section>

        <div className="ticker" aria-label="UBConcept capabilities">
          <div className="ticker-track">
            <div className="ticker-group">
              {TICKER.map((item) => (
                <span className="ticker-item" key={item}>
                  {item}
                </span>
              ))}
            </div>

            <div className="ticker-group" aria-hidden="true">
              {TICKER.map((item) => (
                <span className="ticker-item" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <section className="services light-section" id="services">
          <div className="container services-grid">
            <div className="services-copy reveal">
              <div className="section-label">01 / Capabilities</div>
              <h2 className="section-title">What we build.</h2>

              <p className="services-intro">
                We turn difficult workflows into focused digital products. Every
                engagement starts with the problem, not a predefined technology.
              </p>
            </div>

            <ServicesAccordion services={SERVICES} />
          </div>
        </section>

        <section className="work" id="work">
          <div className="container">
            <div className="work-heading reveal">
              <div>
                <div className="section-label green">02 / Projects</div>
                <h2 className="section-title">Selected work.</h2>
              </div>

              <p>
                A selection of learning, recruitment, security and digital platform
                projects developed from initial concept to launch.
              </p>
            </div>

            <div className="projects">
              {PROJECTS.map((project, index) => (
                <ProjectCard project={project} index={index} key={project.name} />
              ))}
            </div>

            <div className="work-more reveal">
              <a className="text-link" href="/work">
                View all work ↗
              </a>
            </div>
          </div>
        </section>

        <section className="process light-section" id="process">
          <div className="container">
            <div className="reveal">
              <div className="section-label">03 / Delivery model</div>
              <h2 className="section-title">How we ship.</h2>
            </div>

            <div className="process-grid">
              {PROCESS.map((step, index) => (
                <article className="process-step reveal" key={step.title}>
                  <span className="step-number">
                    Phase / {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </article>
              ))}
            </div>

            <div className="technology-row reveal">
              <strong>Core technology</strong>
              {TECHNOLOGIES.map((tech) => (
                <TechPill key={tech} tech={tech} />
              ))}
            </div>
          </div>
        </section>

        <Testimonials />

        <section className="contact" id="contact">
          <div className="container contact-content reveal">
            <div className="section-label green">04 / Start a conversation</div>

            <h2 className="section-title contact-title">What needs to work better?</h2>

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
