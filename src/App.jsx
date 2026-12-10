import { LazyMotion, MotionConfig } from "motion/react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Transmissions from "./components/sections/Transmissions";
import Experience from "./components/sections/Experience";
import Certifications from "./components/sections/Certifications";
import Contact from "./components/sections/Contact";
import Toasts from "./components/fun/Toasts";
import Starfield from "./components/notebook/Starfield";
import Lamp from "./components/fun/Lamp";
import Rocket from "./components/fun/Rocket";
import { useVisitorReactions } from "./components/fun/useVisitorReactions";
import InkBurst from "./components/alive/InkBurst";
import MarginPen from "./components/alive/MarginPen";
import RecruiterView from "./components/sections/RecruiterView";
import { useRecruiter } from "./hooks/useRecruiter";

const loadFeatures = () => import("./motion-features.js").then((mod) => mod.default);

export default function App() {
  const [recruiter, setRecruiter] = useRecruiter();
  useVisitorReactions();

  return (
    // reducedMotion="user": every Motion animation calms down when the OS asks for reduced motion
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadFeatures} strict>
        <Starfield />
        <Navbar recruiter={recruiter} onRecruiter={setRecruiter} />
        {recruiter ? (
          <RecruiterView onExit={() => setRecruiter(false)} />
        ) : (
          <>
            <Lamp />
            <MarginPen />
            <main id="main">
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Transmissions />
              <Experience />
              <Certifications />
              <Contact />
            </main>
            <Footer />
            <Rocket />
          </>
        )}

        <Toasts />
        <InkBurst />
      </LazyMotion>
    </MotionConfig>
  );
}
