/** @type {import('tailwindcss').Config} */
import daisyui from "daisyui";
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
    },
  },
  daisyui: {
    // First entry is the default. "dim" is the dark pair used by the quick toggle.
    // Keep in sync with THEMES in ThemeToggle.tsx and the no-flash script in index.html.
    themes: ["emerald", "dim", "nord", "lofi", "forest", "business"],
  },
  plugins: [daisyui],
};
