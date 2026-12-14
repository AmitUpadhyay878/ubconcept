"use client";

import { ReactLogo } from "./tech-logos";
import { NextJsLogo } from "./tech-logos";
import { NodeJsLogo } from "./tech-logos";
import { ExpressLogo } from "./tech-logos";
import { MongoDBLogo } from "./tech-logos";
import { RestApiLogo } from "./tech-logos";
import { CloudLogo } from "./tech-logos";

const logoMap: Record<string, React.ComponentType<{ className?: string }>> = {
  React: ReactLogo,
  "React-Native": ReactLogo,
  "Next.js": NextJsLogo,
  "Node.js": NodeJsLogo,
  Express: ExpressLogo,
  MongoDB: MongoDBLogo,
  "REST APIs": RestApiLogo,
  "Cloud deployment": CloudLogo,
};

interface TechPillProps {
  tech: string;
}

export function TechPill({ tech }: TechPillProps) {
  const Logo = logoMap[tech];
  return (
    <span className="technology-pill">
      {Logo && <Logo className="tech-logo" />}
      {tech}
    </span>
  );
}