import { Suspense, lazy, useEffect, useLayoutEffect, useRef } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigationType } from "react-router-dom";
import Home from "./pages/Home";

// Blog pages load on demand so the home page bundle stays small.
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));

/** Jump to a scroll position without the site-wide smooth scrolling. Waits (up to ~1s) until the page is tall enough. */
const restoreScroll = (y: number) => {
  const start = performance.now();
  const tick = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max >= y || performance.now() - start > 1000) {
      window.scrollTo({ top: Math.min(y, Math.max(max, 0)), behavior: "instant" });
    } else {
      requestAnimationFrame(tick);
    }
  };
  requestAnimationFrame(tick);
};

/**
 * Scroll behaviour on navigation:
 * - Back/forward restores where you were on that page.
 * - Links with a #section jump to it.
 * - Blog "Home" links (state.restoreHome) return to your last position on the home page.
 * - Any other new page opens at the top.
 */
const ScrollManager = () => {
  const location = useLocation();
  const navType = useNavigationType();
  const positions = useRef(new Map<string, number>());
  const currentKey = useRef(location.key);
  const onHome = useRef(location.pathname === "/");
  const lastHomeY = useRef<number | null>(null);

  // The browser's own restoration fights client-side rendering; we handle it here.
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

  // Remember the scroll position of the current history entry (and of the home page).
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        positions.current.set(currentKey.current, window.scrollY);
        if (onHome.current) lastHomeY.current = window.scrollY;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Layout effect: point the scroll listener at the new entry before any scroll event from the new page fires.
  useLayoutEffect(() => {
    currentKey.current = location.key;
    onHome.current = location.pathname === "/";

    const restoreHome = (location.state as { restoreHome?: boolean } | null)?.restoreHome;

    // The first page load also counts as POP; with nothing saved yet it falls through (so /#projects still works).
    const saved = navType === "POP" ? positions.current.get(location.key) : undefined;

    if (saved !== undefined) {
      restoreScroll(saved);
    } else if (location.hash) {
      // Wait a frame so the target section has rendered.
      requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
    } else if (restoreHome && lastHomeY.current !== null) {
      restoreScroll(lastHomeY.current);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location, navType]);

  return null;
};

function App() {
  return (
    <Router>
      <ScrollManager />
      <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
