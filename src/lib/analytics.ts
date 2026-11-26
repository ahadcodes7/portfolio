// Analytics: Umami Cloud (cookieless counts and events) plus Microsoft Clarity (session recordings, heatmaps).
// Both load ONLY in production builds with their ID set (Vercel env vars), so local dev and previews never send anything.
// Never pass form contents, names, or email addresses to track(). The contact form is masked in Clarity (data-clarity-mask).

type EventData = Record<string, string | number | boolean>;
type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[][] };

declare global {
  interface Window {
    umami?: { track: (event: string, data?: EventData) => void };
    clarity?: ClarityFn;
  }
}

const UMAMI_SRC = "https://cloud.umami.is/script.js";
const DOMAIN = "abdulahad.me";
const SITE_HOSTS = [DOMAIN, `www.${DOMAIN}`];

const initUmami = () => {
  const websiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID as string | undefined;
  if (!websiteId || document.querySelector(`script[src="${UMAMI_SRC}"]`)) return;

  const script = document.createElement("script");
  script.defer = true;
  script.src = UMAMI_SRC;
  script.dataset.websiteId = websiteId;
  script.dataset.domains = DOMAIN; // ignore traffic from preview URLs and localhost
  document.head.appendChild(script);
};

const initClarity = () => {
  const projectId = import.meta.env.VITE_CLARITY_PROJECT_ID as string | undefined;
  // Hostname check keeps Vercel preview URLs and localhost out of recordings.
  if (!projectId || !SITE_HOSTS.includes(location.hostname) || window.clarity) return;

  // Standard Clarity loader: queue calls until the tag script arrives.
  const clarity: ClarityFn = (...args: unknown[]) => {
    (clarity.q = clarity.q || []).push(args);
  };
  window.clarity = clarity;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${encodeURIComponent(projectId)}`;
  document.head.appendChild(script);

  // Links tracked declaratively for Umami (data-umami-event) also tag the Clarity recording.
  document.addEventListener(
    "click",
    (e) => {
      const el = (e.target as Element | null)?.closest?.("[data-umami-event]");
      const name = el?.getAttribute("data-umami-event");
      if (name) window.clarity?.("event", name);
    },
    { capture: true, passive: true },
  );
};

export const initAnalytics = () => {
  if (!import.meta.env.PROD) return;
  initUmami();
  initClarity();
};

/** Record a custom event. Safe no-op when analytics is off, blocked, or not loaded yet. */
export const track = (event: string, data?: EventData) => {
  try {
    window.umami?.track(event, data);
    window.clarity?.("event", event); // name only; Clarity gets no event data
  } catch {
    /* analytics must never break the site */
  }
};
