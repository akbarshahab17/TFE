import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowUp,
  ArrowUpRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  PhoneCall,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import logoMark from "@/assets/terraforma-mark.png";
import { contactDetails, serviceAreas } from "@/lib/terraforma-content";

const navigation = [
  { label: "Home", to: "/" as const },
  { label: "About Us", to: "/about" as const },
  { label: "Services", to: "/services" as const },
  { label: "Projects", to: "/projects" as const },
  { label: "Why Us", to: "/why-us" as const },
  { label: "Careers", to: "/careers" as const },
  { label: "Contact Us", to: "/contact" as const },
];

function BrandLockup({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link to="/" className="flex min-w-0 items-center gap-2.5" aria-label="Terraforma Engineering home">
      <img
        src={logoMark}
        alt="TFE Terraforma Engineering emblem"
        width={58}
        height={58}
        className="h-12 w-12 shrink-0 object-contain"
      />
      <span className={`grid min-w-0 leading-none ${inverse ? "text-primary-foreground" : "text-deep-blue"}`}>
        <span className="font-display text-sm font-bold tracking-normal sm:text-base">TERRAFORMA</span>
        <span className="mt-1 text-[0.61rem] font-semibold tracking-[0.12em]">ENGINEERING</span>
      </span>
    </Link>
  );
}

function Footer() {
  return (
    <footer className="bg-deep-blue text-primary-foreground">
      <div className="site-container grid gap-x-10 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr_1.2fr]">
        <div>
          <BrandLockup inverse />
          <p className="mt-5 max-w-sm text-sm leading-7 text-primary-foreground/75">
            Industrial construction and contracting for Pakistan’s oil and gas sector, built on experience,
            safety, and dependable field delivery.
          </p>
          <div className="mt-6 flex items-center gap-2" aria-label="Social media links">
            <a className="footer-social" href="https://www.linkedin.com" aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <Linkedin size={16} />
            </a>
            <a className="footer-social" href="https://www.facebook.com" aria-label="Facebook" target="_blank" rel="noreferrer">
              <Facebook size={16} />
            </a>
            <a className="footer-social" href="https://www.instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer">
              <Instagram size={16} />
            </a>
            <a className="footer-social text-sm font-semibold" href="https://x.com" aria-label="X" target="_blank" rel="noreferrer">
              X
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold">Quick links</h2>
          <ul className="mt-5 grid gap-3 text-sm text-primary-foreground/75">
            {navigation.slice(1).map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="transition-colors hover:text-primary-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold">Services</h2>
          <ul className="mt-5 grid gap-3 text-sm text-primary-foreground/75">
            {serviceAreas.slice(0, 5).map((service) => (
              <li key={service.title}>
                <Link to="/services" className="transition-colors hover:text-primary-foreground">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold">Contact</h2>
          <div className="mt-5 grid gap-3 text-sm leading-6 text-primary-foreground/75">
            <a className="flex items-start gap-2.5 hover:text-primary-foreground" href={contactDetails.phoneHref}>
              <PhoneCall className="mt-1 shrink-0" size={15} />
              <span>{contactDetails.phone}</span>
            </a>
            <a className="flex items-start gap-2.5 break-all hover:text-primary-foreground" href={`mailto:${contactDetails.topEmail}`}>
              <Mail className="mt-1 shrink-0" size={15} />
              <span>{contactDetails.topEmail}</span>
            </a>
            <a className="flex items-start gap-2.5 break-all hover:text-primary-foreground" href={`mailto:${contactDetails.hrEmail}`}>
              <Mail className="mt-1 shrink-0" size={15} />
              <span>{contactDetails.hrEmail}</span>
            </a>
            <p>{contactDetails.address}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="site-container flex flex-col gap-2 py-5 text-xs text-primary-foreground/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Terraforma Engineering. All rights reserved.</p>
          <p>Building Pakistan’s energy infrastructure for 35+ years.</p>
        </div>
      </div>
    </footer>
  );
}

function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setShowTop(window.scrollY > 560);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
      {showTop ? (
        <Button
          size="icon"
          variant="outline"
          className="h-11 w-11 rounded-full border-border bg-background shadow-md"
          aria-label="Back to top"
          title="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp size={18} />
        </Button>
      ) : null}
      <Button
        asChild
        size="icon"
        className="h-12 w-12 rounded-full shadow-lg transition-transform hover:scale-105"
        aria-label="Call Terraforma Engineering"
        title="Call Terraforma Engineering"
      >
        <a href={contactDetails.phoneHref}>
          <PhoneCall size={19} />
        </a>
      </Button>
    </div>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <div className="bg-deep-blue text-primary-foreground">
        <div className="site-container grid grid-cols-2 gap-3 py-2 text-[0.7rem] sm:flex sm:items-center sm:justify-end sm:gap-6 sm:text-xs">
          <a className="flex items-center gap-2 hover:text-primary-foreground/80" href={contactDetails.phoneHref}>
            <PhoneCall size={13} />
            <span>{contactDetails.phone}</span>
          </a>
          <a className="flex min-w-0 items-center justify-self-end gap-2 hover:text-primary-foreground/80 sm:justify-self-auto" href={`mailto:${contactDetails.topEmail}`}>
            <Mail size={13} className="shrink-0" />
            <span className="truncate">{contactDetails.topEmail}</span>
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 shadow-sm backdrop-blur-md">
        <div className="site-container grid min-h-[4.75rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 md:flex md:justify-between">
          <BrandLockup />
          <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-6">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "nav-link whitespace-nowrap text-xs font-medium text-bright-blue" }}
                inactiveProps={{ className: "nav-link whitespace-nowrap text-xs font-medium text-foreground/75 transition-colors hover:text-bright-blue" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden lg:block">
            <Button asChild size="sm" className="gap-2">
              <Link to="/contact">
                Get a Quote <ArrowUpRight size={15} />
              </Link>
            </Button>
          </div>
          <Button
            variant="outline"
            size="icon"
            className="justify-self-end lg:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
        {menuOpen ? (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-border bg-background px-4 pb-5 pt-3 lg:hidden">
            <div className="site-container grid gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  activeProps={{ className: "rounded-md bg-light-blue px-3 py-2.5 text-sm font-semibold text-deep-blue" }}
                  inactiveProps={{ className: "rounded-md px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-muted" }}
                >
                  {item.label}
                </Link>
              ))}
              <Button asChild className="mt-2 justify-center">
                <Link to="/contact">Get a Quote <ArrowUpRight size={16} /></Link>
              </Button>
            </div>
          </nav>
        ) : null}
      </header>

      <main id="main-content" className="min-h-[65vh]">
        <div key={pathname} className="page-enter">{children}</div>
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={`reveal ${className}`} data-visible={visible}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={`mb-10 max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.13em] text-bright-blue">{eyebrow}</p>
      <h2 className="font-display text-3xl font-bold leading-tight text-deep-blue sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">{description}</p> : null}
    </div>
  );
}

export function PageBanner({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="relative isolate flex min-h-[20rem] items-end overflow-hidden bg-deep-blue py-12 sm:min-h-[23rem] sm:py-16">
      <img src={image} alt={imageAlt} width={1536} height={1024} className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="page-banner-shade absolute inset-0 -z-10" />
      <div className="site-container w-full">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground/75">{eyebrow}</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight text-primary-foreground sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-primary-foreground/80 sm:text-base">{description}</p>
          <nav aria-label="Breadcrumb" className="mt-6 text-xs text-primary-foreground/70">
            <Link to="/" className="hover:text-primary-foreground">Home</Link>
            <span className="px-2">/</span>
            <span aria-current="page" className="text-primary-foreground">{title}</span>
          </nav>
        </Reveal>
      </div>
    </section>
  );
}