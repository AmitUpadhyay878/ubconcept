"use client";

import { useEffect, useRef } from "react";
import { useMenu } from "./site-motion";

export function MenuToggle() {
  const { open, toggle, attachButton } = useMenu();
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    attachButton(ref.current);
    return () => attachButton(null);
  }, [attachButton]);

  return (
    <button
      ref={ref}
      className="menu-toggle"
      type="button"
      aria-label={open ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={open}
      onClick={toggle}
    >
      <span />
      <span />
    </button>
  );
}
