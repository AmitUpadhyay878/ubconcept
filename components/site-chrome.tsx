import Image from "next/image";
import { MenuToggle } from "./menu-toggle";
import Link from "next/link";

export function Logo({ href, children }: { href: string; children?: React.ReactNode }) {
  return (
    <a className="logo flex justify-center gap-2" href={href} aria-label="UBConcept home">
     <Image src="/logo.svg" height={27} width={27} alt="UBConcept" /> <strong> UB</strong>Concept{children}
    </a>
  );
}

export function Cursor() {
  return (
    <>
      <div className="cursor" aria-hidden="true" />
      <div className="cursor-label" aria-hidden="true">
        VIEW PROJECT ↗
      </div>
    </>
  );
}

export function SiteHeader({ active }: { active?: "home" | "services" | "work" | "process" }) {
  const link = (href: string, label: string, key: typeof active) => (
    <a className="nav-link" href={href} aria-current={active === key ? "page" : undefined}>
      {label}
    </a>
  );

  return (
    <header className="header">
      <div className="container navigation">
        <Logo href="/" />

        <nav className="nav-links" aria-label="Main navigation">
          {link("/services", "Services", "services")}
          {link("/work", "Work", "work")}
          {link("/#process", "Process", "process")}
          <a className="nav-contact magnetic" href="/#contact">
            Start a project ↗
          </a>
        </nav>

        <MenuToggle />
      </div>
    </header>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-content">
        <Logo href="/" />

        <div className="footer-links">
          {/* <a href="https://github.com/amitupadhyay878" target="_blank" rel="noopener noreferrer">
            GitHub
          </a> */}
          <a
            href="https://www.linkedin.com/company/ubconcept/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>

      <div className="container footer-meta">
        <span>© {year} UBConcept</span>
        <span><Link href="/privacy-policy">Privacy</Link> | <Link href="/sitemap">Sitemap</Link> </span>
        <span>Independent software studio</span>
      </div>
    </footer>
  );
}
