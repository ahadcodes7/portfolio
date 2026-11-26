import { useEffect } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import SkipLink from "../components/layout/SkipLink";
import Hero from "../components/sections/Hero";
import Experience from "../components/sections/Experience";
import About from "../components/sections/About";
import Skills from "../components/sections/Skills";
import Projects from "../components/sections/Projects";
import Resume from "../components/sections/Resume";
import Contact from "../components/sections/Contact";
import Writing from "../components/sections/Writing";

const HOME_TITLE = "Abdul Ahad | Software Engineer";

const Home = () => {
  // Blog pages change the title; restore it when coming back.
  useEffect(() => {
    document.title = HOME_TITLE;
  }, []);

  return (
  <>
    <SkipLink />
    <Navbar />
    <main id="main">
      <Hero />
      <Experience />
      <About />
      <Skills />
      <Projects />
      <Writing />
      <Resume />
      <Contact />
    </main>
    <Footer />
  </>
  );
};

export default Home;
