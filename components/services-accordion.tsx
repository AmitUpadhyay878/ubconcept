"use client";

export type Service = {
  name: string;
  body: string;
};

export default function ServicesAccordion({ services }: { services: Service[] }) {
  return (
    <div className="service-list reveal">
      {services.map((service, index) => {
        const isFirst = index === 0;

        return (
          <article className={isFirst ? "service active" : "service"} key={service.name}>
            <button
              className="service-button"
              type="button"
              aria-expanded={isFirst}
            >
              <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="service-name">{service.name}</span>
              <span className="service-plus" aria-hidden="true">
                +
              </span>
            </button>
            <div className="service-content" style={isFirst ? { height: "auto" } : undefined}>
              <p>{service.body}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
