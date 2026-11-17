import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, person } from "../../data/profile";
import ThemeToggle from "./ThemeToggle";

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

const Navbar = () => {
  const active = useScrollSpy(sectionIds);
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
          <a href="#home" className="text-lg font-bold tracking-tight" aria-label={`${person.name} — home`}>
            Ahad<span className="text-primary">.</span>
          </a>
        </div>

        <ul className="hidden md:flex items-center gap-1 text-sm">
          {nav.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`btn btn-ghost btn-sm font-medium ${
                    isActive ? "text-base-content bg-base-content/10" : "text-base-content/70"
                  }`}
                >
                  {link.label}
                </a>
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
          {nav.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className={active === link.href.slice(1) ? "active" : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
};

export default Navbar;
