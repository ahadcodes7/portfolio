import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLocation } from "react-router-dom";
import { nav, person, type Link as NavItem } from "../../data/profile";
import { posts } from "../../content/blog/posts";
import ThemeToggle from "./ThemeToggle";
import SiteLink from "./SiteLink";

const useScrollSpy = (ids: string[]) => {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      // A section is "active" when it crosses the upper-middle band of the viewport.
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
};

const sectionIds = nav.map((n) => n.href.slice(1));
const noSections: string[] = [];

// "Writing" appears only once a post is published.
const links: NavItem[] = posts.length > 0 ? [...nav.slice(0, -1), { label: "Writing", href: "/blog" }, nav[nav.length - 1]] : nav;

const Navbar = () => {
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const spied = useScrollSpy(onHome ? sectionIds : noSections);
  const isActive = (href: string) =>
    href.startsWith("#") ? onHome && spied === href.slice(1) : pathname.startsWith(href);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled || open ? "bg-base-100/85 backdrop-blur border-b border-base-content/10" : "bg-transparent"
      }`}
    >
      <nav aria-label="Primary" className="navbar mx-auto max-w-6xl px-4 sm:px-6 min-h-16">
        <div className="flex-1">
          <SiteLink href="#home" className="text-lg font-bold tracking-tight" aria-label={`${person.name}, home`}>
            Ahad<span className="text-primary">.</span>
          </SiteLink>
        </div>

        <ul className="hidden md:flex items-center gap-1 text-sm">
          {links.map((link) => {
            const current = isActive(link.href);
            return (
              <li key={link.href}>
                <SiteLink
                  href={link.href}
                  aria-current={current ? "location" : undefined}
                  className={`btn btn-ghost btn-sm font-medium ${
                    current ? "text-base-content bg-base-content/10" : "text-base-content/70"
                  }`}
                >
                  {link.label}
                </SiteLink>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1 ml-2">
          <ThemeToggle />
          <button
            type="button"
            className="btn btn-ghost btn-circle btn-sm md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-nav" className="menu md:hidden px-4 pb-4 gap-1">
          {links.map((link) => (
            <li key={link.href}>
              <SiteLink
                href={link.href}
                onClick={() => setOpen(false)}
                className={isActive(link.href) ? "active" : undefined}
              >
                {link.label}
              </SiteLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
};

export default Navbar;
