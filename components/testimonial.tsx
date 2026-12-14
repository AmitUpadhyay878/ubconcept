"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "UBConcept didn't just build our platform — they understood the problem space deeply and delivered a product that our users genuinely love. The team's ability to translate complex requirements into clean, scalable architecture is rare.",
    author: "Sarah Chen",
    role: "Founder & CEO",
    company: "Rigvedit",
  },
  {
    quote:
      "Working with UBConcept felt like having an extension of our own team. They took ownership of the security operations platform end-to-end, from architecture decisions to deployment workflows. The result is a system our analysts trust daily.",
    author: "Marcus Webb",
    role: "CTO",
    company: "SecretSSM",
  },
  {
    quote:
      "The academy platform UBConcept built handles our enrollment flows, course delivery, and learner progress tracking seamlessly. What impressed me most was how they anticipated edge cases we hadn't even considered yet.",
    author: "Elena Rossi",
    role: "Product Director",
    company: "Secret Key Academy",
  },
];

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cards = containerRef.current?.querySelectorAll<HTMLDivElement>(".testimonial-card");
      if (!cards?.length) return;

      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              once: true,
            },
          },
        );
      });
    },
    { scope: containerRef },
  );

  return (
    <section className="testimonials light-section" id="testimonials" ref={containerRef}>
      <div className="container">
        <div className="testimonials-header reveal">
          <div className="section-label">00 / Social proof</div>
          <h2 className="section-title">What clients say.</h2>
          <p className="testimonials-intro">
            Real outcomes from teams we've partnered with across learning, security and recruitment platforms.
          </p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((testimonial, index) => (
            <article className="testimonial-card reveal" key={testimonial.author}>
              <blockquote className="testimonial-quote">
                <span className="quote-mark">"</span>
                <p>{testimonial.quote}</p>
              </blockquote>
              <footer className="testimonial-footer">
                <div className="testimonial-author">
                  <cite className="author-name">{testimonial.author}</cite>
                  <span className="author-role">{testimonial.role}</span>
                </div>
                <div className="testimonial-company">
                  <span className="company-label">Built for</span>
                  <span className="company-name">{testimonial.company}</span>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}