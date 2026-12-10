import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { AnimatePresence, LazyMotion, MotionConfig } from "motion/react";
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
import TapeMarquee from "./components/alive/TapeMarquee";
import MarginPen from "./components/alive/MarginPen";
import RecruiterView from "./components/sections/RecruiterView";
import { useRecruiter } from "./hooks/useRecruiter";

const loadFeatures = () => import("./motion-features.js").then((mod) => mod.default);

// The terminal loads only when opened, so it never slows down the content a
// recruiter came for.
const Terminal = lazy(() => import("./components/terminal/Terminal"));

export default function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [terminalInput, setTerminalInput] = useState("");
  const [recruiter, setRecruiter] = useRecruiter();
  useVisitorReactions();

  const openTerminal = useCallback(() => { setTerminalInput(""); setTerminalOpen(true); }, []);
  const openAsk = useCallback(() => { setTerminalInput("ask "); setTerminalOpen(true); }, []);
  const closeTerminal = useCallback(() => setTerminalOpen(false), []);

  // Backtick (`) toggles the secret terminal, unless you're typing in a form field.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "`") return;
      const el = e.target;
      const typing = el.closest?.("input, textarea, select, [contenteditable='true']");
      if (typing && !el.dataset.terminalInput) return;
      e.preventDefault();
      setTerminalInput("");
      setTerminalOpen((o) => !o);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    // reducedMotion="user": every Motion animation calms down when the OS asks for reduced motion
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadFeatures} strict>
        <Starfield />
        <Navbar onAsk={openAsk} recruiter={recruiter} onRecruiter={setRecruiter} />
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
              <TapeMarquee />
              <Projects />
              <Transmissions />
              <Experience />
              <Certifications />
              <Contact />
            </main>
            <Footer onTerminal={openTerminal} />
            <Rocket />
          </>
        )}

        <Toasts />
        <InkBurst />
        <Suspense fallback={null}>
          <AnimatePresence>
            {terminalOpen && <Terminal key="term" initial={terminalInput} onClose={closeTerminal} onGame={() => {}} />}
          </AnimatePresence>
        </Suspense>
      </LazyMotion>
    </MotionConfig>
  );
}
