import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../components/sections/Hero";
import Experience from "../components/sections/Experience";
import About from "../components/sections/About";
import Skills from "../components/sections/Skills";
import Projects from "../components/sections/Projects";
import Resume from "../components/sections/Resume";
import Contact from "../components/sections/Contact";

const Home = () => (
  <>
    <a href="#main" className="btn btn-primary btn-sm absolute left-4 top-2 z-50 -translate-y-20 focus:translate-y-0">
      Skip to content
    </a>
    <Navbar />
    <main id="main">
      <Hero />
      <Experience />
      <About />
      <Skills />
      <Projects />
      <Resume />
      <Contact />
    </main>
    <Footer />
  </>
);

export default Home;
