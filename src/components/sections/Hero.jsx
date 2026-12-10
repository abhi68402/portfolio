import { useEffect, useRef, useState } from "react";
import { m, useReducedMotion } from "motion/react";
import { profile } from "../../data/content";
import { scrollToSection } from "../../hooks/scrollTo";
import Highlight from "../notebook/Highlight";
import MarginNote from "../notebook/MarginNote";
import Sketch from "../notebook/Sketch";
import Button from "../ui/Button";
import Photo from "../ui/Photo";
import HeroTiles from "./HeroTiles";
import NowPanel from "./NowPanel";
import Stickers from "../alive/Stickers";
import { Letters, useProximityWeight } from "../alive/ProximityName";

// LOG ENTRY 01 · Mission brief. Everything a recruiter needs is on this first
// screen: name, roles, one-liner, resume, projects. Then three small toys.
export default function Hero() {
  const heroRef = useRef(null);
  const nameRef = useProximityWeight();
  return (
    <section ref={heroRef} id="hero" aria-labelledby="hero-title" className="relative">
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-8 pt-16 sm:px-6 sm:pt-20 lg:min-h-[calc(100svh-12rem)] lg:grid-cols-[1.3fr_1fr] lg:pt-16">
        <div>
          <Greeting />

          {/* Letters thicken near the cursor (alive/ProximityName.jsx); the label keeps the name whole for screen readers */}
          <h1 ref={nameRef} id="hero-title" aria-label={profile.name} className="mt-5 font-serif text-[clamp(3rem,8.5vw,6.2rem)] font-semibold leading-[0.98] tracking-tight">
            <span aria-hidden="true"><Letters text={profile.firstName} /></span>{" "}
            <Highlight><span aria-hidden="true"><Letters text={profile.lastName} start={profile.firstName.length} /></span></Highlight>
          </h1>

          <RoleLine />
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{profile.tagline}</p>

          {/* Phones: one row of three equal buttons with shorter labels. sm and up: the original layout. */}
          <div className="mt-8 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-4">
            <Button data-magnetic className="btn-hero" href={profile.resume} download target="_blank" rel="noopener noreferrer" icon="download">
              <span className="sm:hidden">Resume</span><span className="hidden sm:inline">Download resume</span>
            </Button>
            <Button data-magnetic className="btn-hero" variant="ghost" href="#projects" icon="arrow" onClick={(e) => { e.preventDefault(); scrollToSection("projects"); }}>
              <span className="sm:hidden">Projects</span><span className="hidden sm:inline">See projects</span>
            </Button>
            <Button data-magnetic className="btn-hero" variant="ghost" href="#contact" icon="mail" onClick={(e) => { e.preventDefault(); scrollToSection("contact"); }}>
              Say hi
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted">
            In a hurry?{" "}
            <button type="button" onClick={() => window.dispatchEvent(new Event("recruiter-mode"))} className="squiggle font-medium text-blue">
              Recruiter mode: everything on one screen →
            </button>
          </p>
        </div>

        <Polaroid constraints={heroRef} />
      </div>

      <HeroTiles />
      <NowPanel />
    </section>
  );
}

function Greeting() {
  const [h] = useState(() => new Date().getHours());
  const hello = h < 5 ? "Up late? Me too" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : h < 21 ? "Good evening" : "Hello, night owl";
  return (
    <p className="hud-label flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="flex items-center gap-1.5 text-blue"><span className="pulse-dot h-2 w-2 rounded-full bg-blue" /> Mission log · page 01</span>
      <span>{hello} 👋</span>
    </p>
  );
}

// Types out each role in a monospace "currently:" line
function RoleLine() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [text, setText] = useState(reduce ? profile.roles[0] : "");
  const [phase, setPhase] = useState("type");
  useEffect(() => {
    const word = profile.roles[i];
    if (reduce) {
      setText(word);
      const id = setTimeout(() => setI((i + 1) % profile.roles.length), 2600);
      return () => clearTimeout(id);
    }
    let id;
    if (phase === "type") {
      if (text.length < word.length) id = setTimeout(() => setText(word.slice(0, text.length + 1)), 55);
      else id = setTimeout(() => setPhase("erase"), 1800);
    } else {
      if (text.length > 0) id = setTimeout(() => setText(text.slice(0, -1)), 28);
      else { setPhase("type"); setI((i + 1) % profile.roles.length); }
    }
    return () => clearTimeout(id);
  }, [text, phase, i, reduce]);
  return (
    <p className="mt-6 font-mono text-base sm:text-lg">
      <span className="text-muted">currently: </span>
      <span className="sr-only">{profile.roles.join(", ")}</span>
      <span aria-hidden="true" className="font-semibold text-blue">
        {text}
        <span className="caret">▍</span>
      </span>
    </p>
  );
}

// The photo as a taped polaroid, with space doodles and a margin note around it
function Polaroid({ constraints }) {
  return (
    <div className="ht-hover relative mx-auto w-full max-w-[380px]">
      <span aria-hidden="true" className="halftone halftone--plate is-yellow" />
      <span aria-hidden="true" className="halftone halftone--plate is-blue" />
      <Sketch kind="planet" className="drift-rev absolute -right-2 -top-10 h-24 w-24 text-blue/70" />
      <Sketch kind="star" className="drift absolute -left-8 top-10 h-8 w-8 text-red/70" />
      <Sketch kind="orbit" className="drift absolute -bottom-10 -left-12 hidden h-24 w-32 text-blue/50 sm:block" />
      <m.figure
        initial={{ opacity: 0, y: 24, rotate: 4 }}
        animate={{ opacity: 1, y: 0, rotate: 2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ rotate: 0, y: -4 }}
        className="card tape relative bg-card p-3 pb-4"
      >
        <div className="aspect-[4/5] overflow-hidden rounded-md">
          <Photo name="hero" priority alt="Harshit Abhinav in a white shirt, standing under trees" sizes="(min-width: 1024px) 380px, 85vw" />
        </div>
        <figcaption className="mt-3 text-center font-hand text-2xl text-ink">class of 2026 · ready for what's next</figcaption>
      </m.figure>
      <MarginNote arrow="left" className="absolute -bottom-12 right-2 text-2xl">that's me!</MarginNote>
      <Stickers constraints={constraints} />
    </div>
  );
}
