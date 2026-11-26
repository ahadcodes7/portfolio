import { useEffect, type ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import SkipLink from "./SkipLink";

/** Navbar + main + footer for standalone pages (blog). Sets the document title. */
const PageShell = ({ title, children }: { title: string; children: ReactNode }) => {
  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <>
      <SkipLink />
      <Navbar />
      <main id="main" className="mx-auto min-h-[70vh] max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        {children}
      </main>
      <Footer />
    </>
  );
};

export default PageShell;
