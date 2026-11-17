import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Moon, Sun, Palette, Check } from "lucide-react";

const LIGHT = "emerald";
const DARK = "dim";
const DARK_THEMES = new Set(["dim", "night", "forest", "luxury"]);
const THEMES = [
  { id: "emerald", label: "Emerald" },
  { id: "nord", label: "Nord" },
  { id: "dim", label: "Dim" },
  { id: "night", label: "Night" },
  { id: "forest", label: "Forest" },
  { id: "luxury", label: "Luxury" },
];

const readTheme = () => {
  try {
    return localStorage.getItem("theme") || LIGHT;
  } catch {
    return LIGHT;
  }
};

const ThemeToggle = () => {
  const [theme, setTheme] = useState(readTheme);
  const reduce = useReducedMotion();
  const isDark = DARK_THEMES.has(theme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage unavailable — theme still applies for this visit */
    }
  }, [theme]);

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={() => setTheme(isDark ? LIGHT : DARK)}
        className="btn btn-ghost btn-circle btn-sm overflow-hidden"
        aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
        title={isDark ? "Light mode" : "Dark mode"}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isDark ? "moon" : "sun"}
            initial={reduce ? false : { rotate: -90, scale: 0.4, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={reduce ? undefined : { rotate: 90, scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex"
          >
            {isDark ? <Moon className="size-[18px]" /> : <Sun className="size-[18px]" />}
          </motion.span>
        </AnimatePresence>
      </button>

      <div className="dropdown dropdown-end">
        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle btn-sm" aria-label="Choose theme">
          <Palette className="size-[18px]" />
        </div>
        <ul tabIndex={0} className="dropdown-content menu menu-sm z-50 mt-3 w-44 rounded-box bg-base-200 p-2 shadow-lg">
          {THEMES.map((t) => (
            <li key={t.id}>
              <button
                type="button"
                data-theme={t.id}
                onClick={() => setTheme(t.id)}
                className="flex items-center justify-between bg-base-100 text-base-content my-0.5"
                aria-pressed={theme === t.id}
              >
                <span className="flex items-center gap-2">
                  <span className="flex gap-0.5" aria-hidden="true">
                    <span className="size-2 rounded-full bg-primary" />
                    <span className="size-2 rounded-full bg-secondary" />
                    <span className="size-2 rounded-full bg-accent" />
                  </span>
                  {t.label}
                </span>
                {theme === t.id && <Check className="size-3.5" />}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ThemeToggle;
