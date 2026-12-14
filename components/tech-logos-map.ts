import type { ReactElement } from "react";

export type TechLogoComponent = ({ className }: { className?: string }) => ReactElement | null;

export const techLogoMap: Record<string, TechLogoComponent> = {
  React: () => null,
  "Next.js": () => null,
  "Node.js": () => null,
  Express: () => null,
  MongoDB: () => null,
  "REST APIs": () => null,
  "Cloud deployment": () => null,
};

export type TechName = keyof typeof techLogoMap;