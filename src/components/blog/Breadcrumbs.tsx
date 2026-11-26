import { Link } from "react-router-dom";
import { Home } from "lucide-react";

export interface Crumb {
  label: string;
  /** Omit for the current page. */
  to?: string;
}

/** Visible path back to the main site from blog pages: Home › Writing › Post. */
const Breadcrumbs = ({ items }: { items: Crumb[] }) => (
  <nav aria-label="Breadcrumb" className="breadcrumbs mb-8 max-w-full py-0 text-sm">
    <ul>
      <li>
        {/* restoreHome: return to where the visitor left the home page (see ScrollManager in App.tsx) */}
        <Link to="/" state={{ restoreHome: true }} className="gap-1.5 font-medium">
          <Home className="size-4" aria-hidden="true" />
          Home
        </Link>
      </li>
      {items.map((c) =>
        c.to ? (
          <li key={c.label}>
            <Link to={c.to} className="font-medium">
              {c.label}
            </Link>
          </li>
        ) : (
          <li key={c.label} aria-current="page" className="min-w-0 text-base-content/60">
            <span className="truncate">{c.label}</span>
          </li>
        ),
      )}
    </ul>
  </nav>
);

export default Breadcrumbs;
