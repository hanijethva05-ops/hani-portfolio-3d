import { useCallback, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";

import { useSmoothScroll } from "./hooks/useSmoothScroll";

import Footer from "./components/layout/Footer";
import Loader from "./components/layout/Loader";
import Navbar from "./components/layout/Navbar";
import ScrollProgress from "./components/layout/ScrollProgress";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import Education from "./components/sections/Education";
import Hero from "./components/sections/Hero";
import Internships from "./components/sections/Internships";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import Workshop from "./components/sections/Workshop";

export default function App() {
  const [loading, setLoading] = useState(true);
  const handleLoaded = useCallback(() => setLoading(false), []);

  useSmoothScroll();

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && <Loader key="loader" onDone={handleLoaded} />}
      </AnimatePresence>

      <ScrollProgress />
      <Navbar />

      <main>
        <Hero ready={!loading} />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Internships />
        <Workshop />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  );
}