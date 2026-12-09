
import { lazy, Suspense, useEffect, useState } from "react";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Services from "./sections/services";
import Projects from "./sections/Projects";
import Certificates from "./sections/Certificates";
import Contact from "./sections/contact";
import "./styles/global.css";

const ParticleBackground = lazy(
  () => import("./components/ParticleBackground")
);

function App() {
  const [showParticles, setShowParticles] = useState(false);

  useEffect(() => {
    setShowParticles(true);
  }, []);

  return (
    <>
      {showParticles && (
        <Suspense fallback={null}>
          <ParticleBackground />
        </Suspense>
      )}

      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Certificates />
        <Contact />
      </main>
    </>
  );
}

export default App;
