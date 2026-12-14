"use client";

import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostman,
  SiVercel,
} from "react-icons/si";

import { techLogoMap } from "./tech-logos-map";

export function ReactLogo({ className = "" }: { className?: string }) {
  return <SiReact className={className} aria-hidden="true" />;
}

export function NextJsLogo({ className = "" }: { className?: string }) {
  return <SiNextdotjs className={className} aria-hidden="true" />;
}

export function NodeJsLogo({ className = "" }: { className?: string }) {
  return <SiNodedotjs className={className} aria-hidden="true" />;
}

export function ExpressLogo({ className = "" }: { className?: string }) {
  return <SiExpress className={className} aria-hidden="true" />;
}

export function MongoDBLogo({ className = "" }: { className?: string }) {
  return <SiMongodb className={className} aria-hidden="true" />;
}

export function RestApiLogo({ className = "" }: { className?: string }) {
  return <SiPostman className={className} aria-hidden="true" />;
}

export function CloudLogo({ className = "" }: { className?: string }) {
  return <SiVercel className={className} aria-hidden="true" />;
}

// Populate the shared map with actual components
techLogoMap.React = ReactLogo;
techLogoMap["Next.js"] = NextJsLogo;
techLogoMap["Node.js"] = NodeJsLogo;
techLogoMap.Express = ExpressLogo;
techLogoMap.MongoDB = MongoDBLogo;
techLogoMap["REST APIs"] = RestApiLogo;
techLogoMap["Cloud deployment"] = CloudLogo;

export { techLogoMap } from "./tech-logos-map";
export type { TechName } from "./tech-logos-map";