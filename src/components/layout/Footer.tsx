import { nav, person, socials } from "../../data/profile";
import { posts } from "../../content/blog/posts";
import SocialIcon from "../ui/SocialIcon";
import SiteLink from "./SiteLink";

// Same rule as the navbar: "Writing" appears only once a post is published.
const links = posts.length > 0 ? [...nav.slice(0, -1), { label: "Writing", href: "/blog" }, nav[nav.length - 1]] : nav;

// Name only the analytics tools that are actually configured (see src/lib/analytics.ts); no note when none are.
const analyticsTools = [
  import.meta.env.VITE_UMAMI_WEBSITE_ID && "Umami",
  import.meta.env.VITE_CLARITY_PROJECT_ID && "Microsoft Clarity",
].filter(Boolean);

const Footer = () => (
  <footer className="border-t border-base-content/10">
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="font-bold tracking-tight">
          {person.name}
          <span className="text-primary">.</span>
        </p>
        <p className="text-sm text-base-content/60">
          {person.role} · {person.location}
        </p>
      </div>

      <nav aria-label="Footer">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-base-content/70">
          {links.map((l) => (
            <li key={l.href}>
              <SiteLink href={l.href} className="link link-hover">
                {l.label}
              </SiteLink>
            </li>
          ))}
        </ul>
      </nav>

      <ul className="flex gap-1">
        {socials.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target={s.icon === "email" ? undefined : "_blank"}
              rel={s.icon === "email" ? undefined : "noopener noreferrer"}
              className="btn btn-ghost btn-circle btn-sm"
              aria-label={s.label}
              data-umami-event="social-click"
              data-umami-event-network={s.icon}
              data-umami-event-from="footer"
            >
              <SocialIcon icon={s.icon} className="size-4" />
            </a>
          </li>
        ))}
      </ul>
    </div>
    <p className="pb-8 text-center text-xs text-base-content/50">
      © 2026 {person.name}. All rights reserved.
      {analyticsTools.length > 0 &&
        ` · Anonymous analytics (${analyticsTools.join(", ")}). Form contents are never recorded.`}
    </p>
  </footer>
);

export default Footer;
