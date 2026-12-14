"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type MenuContextValue = {
  open: boolean;
  toggle: () => void;
  close: () => void;
  attachButton: (element: HTMLButtonElement | null) => void;
};

const MenuContext = createContext<MenuContextValue | null>(null);

export function useMenu() {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error("MenuToggle must be rendered inside SiteMotion");
  return ctx;
}

export default function SiteMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState(false);

  /* Smooth scrolling */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9,
      autoRaf: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (open) lenisRef.current?.stop();
    else lenisRef.current?.start();

    menuButtonRef.current?.setAttribute("aria-expanded", String(open));
    menuButtonRef.current?.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu",
    );
  }, [open]);

  const menu: MenuContextValue = {
    open,
    toggle: () => setOpen((value) => !value),
    close: () => setOpen(false),
    attachButton: (element) => {
      menuButtonRef.current = element;
    },
  };

  useGSAP(
    () => {
      /* Desktop nav is always visible; only the mobile overlay animates. */
      const mobile = window.matchMedia("(max-width: 760px)");
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const apply = () => {
        const navLinks = gsap.utils.toArray<HTMLElement>(
          ".nav-links",
          root.current,
        );
        navLinks.forEach((nav) => {
          if (!mobile.matches) {
            nav.style.removeProperty("opacity");
            nav.style.removeProperty("transform");
            return;
          }
          if (reduceMotion) {
            nav.style.opacity = open ? "1" : "0";
            nav.style.transform = open ? "none" : "translateY(-15px)";
            return;
          }
          gsap.to(nav, {
            opacity: open ? 1 : 0,
            y: open ? 0 : -15,
            duration: 0.3,
            ease: "power2.out",
            overwrite: true,
          });
        });
      };

      apply();
      mobile.addEventListener("change", apply);
      return () => mobile.removeEventListener("change", apply);
    },
    { scope: root, dependencies: [open] },
  );

  useGSAP(
    (_context, contextSafe) => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      /* Anchor scrolling */
      const anchorLinks = gsap.utils.toArray<HTMLAnchorElement>(
        'a[href^="#"]',
        root.current,
      );

      const onAnchorClick = (event: Event) => {
        const link = event.currentTarget as HTMLAnchorElement;
        const selector = link.getAttribute("href");
        const target = selector && selector.length > 1
          ? document.querySelector<HTMLElement>(selector)
          : null;
        if (!target) return;

        event.preventDefault();
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, { offset: 0, duration: 1.15 });
        } else {
          target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
        }
        setOpen(false);
      };

      anchorLinks.forEach((link) => link.addEventListener("click", onAnchorClick));

      /* Service accordion */
      const services = gsap.utils.toArray<HTMLElement>(".service", root.current);

      const openService = contextSafe!((service: HTMLElement, immediate: boolean) => {
        const content = service.querySelector<HTMLElement>(".service-content");
        const button = service.querySelector<HTMLButtonElement>(".service-button");
        if (!content || !button) return;

        service.classList.add("active");
        button.setAttribute("aria-expanded", "true");

        if (reduceMotion || immediate) {
          content.style.height = "auto";
          return;
        }

        gsap.to(content, {
          height: "auto",
          duration: 0.45,
          ease: "power2.out",
          onComplete: () => ScrollTrigger.refresh(),
        });
      });

      const closeService = contextSafe!((service: HTMLElement) => {
        const content = service.querySelector<HTMLElement>(".service-content");
        const button = service.querySelector<HTMLButtonElement>(".service-button");
        if (!content || !button) return;

        service.classList.remove("active");
        button.setAttribute("aria-expanded", "false");

        if (reduceMotion) {
          content.style.height = "0px";
          return;
        }

        gsap.to(content, { height: 0, duration: 0.35, ease: "power2.inOut" });
      });

      const onServiceClick = (event: Event) => {
        const service = (event.currentTarget as HTMLElement).closest<HTMLElement>(".service");
        if (!service) return;
        const isOpen = service.classList.contains("active");

        services.forEach((other) => {
          if (other !== service) closeService(other);
        });

        if (isOpen) closeService(service);
        else openService(service, false);
      };

      services.forEach((service, index) => {
        service
          .querySelector(".service-button")
          ?.addEventListener("click", onServiceClick);
        if (index === 0) openService(service, true);
      });

      /* Everything below needs motion */
      const reveals = gsap.utils.toArray<HTMLElement>(".reveal", root.current);

      if (reduceMotion) {
        reveals.forEach((element) => {
          element.style.opacity = "1";
          element.style.transform = "none";
        });
        return () => {
          anchorLinks.forEach((link) =>
            link.removeEventListener("click", onAnchorClick),
          );
          services.forEach((service) =>
            service
              .querySelector(".service-button")
              ?.removeEventListener("click", onServiceClick),
          );
        };
      }

      reveals.forEach((element) => element.classList.add("anim-ready"));

      /* Hero entrance — home page only */
      if (root.current?.querySelector(".hero")) {
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

        intro
          .from(".hero-copy .section-label.green", { y: 15, opacity: 0, duration: 0.55 })
          .from(".title-inner", { yPercent: 115, duration: 0.95, stagger: 0.11 }, "-=0.2")
          .from(".hero-description", { y: 20, opacity: 0, duration: 0.65 }, "-=0.45")
          .from(".hero-actions", { y: 18, opacity: 0, duration: 0.6 }, "-=0.42")
          .from(".hero-art", { scale: 0.94, y: 20, opacity: 0, duration: 0.9 }, "-=0.75");

        /* Scroll-linked hero */
        gsap.to(".orbital-group", {
          rotation: 170,
          transformOrigin: "250px 250px",
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
        });

        gsap.to(".hero-art", {
          yPercent: 10,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
        });
      }

      /* Infinite ticker — home page only */
      if (root.current?.querySelector(".ticker-track")) {
        gsap.to(".ticker-track", { xPercent: -50, duration: 24, repeat: -1, ease: "none" });
      }

      /* Section reveals */
      reveals.forEach((element) => {
        gsap.to(element, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });

      /* Horizontal project scroll: desktop only, stacked layout preserved otherwise */
      const mm = gsap.matchMedia();

      mm.add("(min-width: 761px)", () => {
        const projectRow = root.current?.querySelector<HTMLElement>(".projects");
        const workSection = root.current?.querySelector<HTMLElement>(".work");
        if (!projectRow || !workSection) return;

        const getScrollDistance = () =>
          Math.max(0, projectRow.scrollWidth - projectRow.parentElement!.clientWidth);

        gsap.to(projectRow, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: workSection,
            start: "top top",
            end: () => "+=" + Math.max(600, getScrollDistance()),
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
      });

      /* Magnetic buttons and custom cursor */
      const cleanups: Array<() => void> = [];

      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

      if (finePointer) {
        gsap.utils.toArray<HTMLElement>(".magnetic", root.current).forEach((element) => {
          const moveX = gsap.quickTo(element, "x", { duration: 0.35, ease: "power3.out" });
          const moveY = gsap.quickTo(element, "y", { duration: 0.35, ease: "power3.out" });

          const onMove = (event: PointerEvent) => {
            const bounds = element.getBoundingClientRect();
            moveX((event.clientX - bounds.left - bounds.width / 2) * 0.18);
            moveY((event.clientY - bounds.top - bounds.height / 2) * 0.22);
          };
          const onLeave = () => {
            moveX(0);
            moveY(0);
          };

          element.addEventListener("pointermove", onMove);
          element.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            element.removeEventListener("pointermove", onMove);
            element.removeEventListener("pointerleave", onLeave);
          });
        });

        const cursor = root.current?.querySelector<HTMLElement>(".cursor");
        const cursorLabel = root.current?.querySelector<HTMLElement>(".cursor-label");

        if (cursor && cursorLabel) {
          const cursorX = gsap.quickTo(cursor, "x", { duration: 0.16, ease: "power3.out" });
          const cursorY = gsap.quickTo(cursor, "y", { duration: 0.16, ease: "power3.out" });
          const labelX = gsap.quickTo(cursorLabel, "x", { duration: 0.3, ease: "power3.out" });
          const labelY = gsap.quickTo(cursorLabel, "y", { duration: 0.3, ease: "power3.out" });

          const onPointerMove = (event: PointerEvent) => {
            cursorX(event.clientX);
            cursorY(event.clientY);
            labelX(event.clientX + 15);
            labelY(event.clientY + 15);
            gsap.to(cursor, { opacity: 1, duration: 0.2 });
          };
          window.addEventListener("pointermove", onPointerMove);
          cleanups.push(() => window.removeEventListener("pointermove", onPointerMove));

          gsap.utils.toArray<HTMLElement>("[data-cursor]", root.current).forEach((element) => {
            const mark = element.querySelector<HTMLElement>(".project-mark");
            const moveMarkX = mark
              ? gsap.quickTo(mark, "x", { duration: 0.45, ease: "power3.out" })
              : null;
            const moveMarkY = mark
              ? gsap.quickTo(mark, "y", { duration: 0.45, ease: "power3.out" })
              : null;

            const onEnter = () => {
              cursorLabel.textContent = element.dataset.cursor ?? "";
              gsap.to(cursorLabel, { opacity: 1, duration: 0.2 });
              gsap.to(cursor, { scale: 0, duration: 0.2 });
            };
            const onMove = (event: PointerEvent) => {
              if (!moveMarkX || !moveMarkY) return;
              const bounds = element.getBoundingClientRect();
              moveMarkX(((event.clientX - bounds.left) / bounds.width - 0.5) * 34);
              moveMarkY(((event.clientY - bounds.top) / bounds.height - 0.5) * 25);
            };
            const onLeave = () => {
              gsap.to(cursorLabel, { opacity: 0, duration: 0.2 });
              gsap.to(cursor, { scale: 1, duration: 0.2 });
              moveMarkX?.(0);
              moveMarkY?.(0);
            };

            element.addEventListener("pointerenter", onEnter);
            element.addEventListener("pointermove", onMove);
            element.addEventListener("pointerleave", onLeave);
            cleanups.push(() => {
              element.removeEventListener("pointerenter", onEnter);
              element.removeEventListener("pointermove", onMove);
              element.removeEventListener("pointerleave", onLeave);
            });
          });
        }
      }

      return () => {
        cleanups.forEach((cleanup) => cleanup());
        anchorLinks.forEach((link) =>
          link.removeEventListener("click", onAnchorClick),
        );
        services.forEach((service) =>
          service
            .querySelector(".service-button")
            ?.removeEventListener("click", onServiceClick),
        );
      };
    },
    { scope: root },
  );

  return (
    <MenuContext.Provider value={menu}>
      <div ref={root}>{children}</div>
    </MenuContext.Provider>
  );
}
