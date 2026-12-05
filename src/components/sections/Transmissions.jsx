import { useEffect, useRef, useState } from "react";
import { transmissions } from "../../data/content";
import useDeck from "../../hooks/useDeck";
import SectionFrame from "../layout/SectionFrame";
import DeckNav from "../ui/DeckNav";

// LOG ENTRY · Incoming transmissions. Real comments people left on my Reddit
// posts (src/data/content.js), quoted word for word and linked to the comment.
// Each card is a received radio message: the text "decodes" out of static the
// first time it scrolls into view. Hidden if the list is empty.

const NOISE = "▚▞▖▗▘▝░▒#%&@*+=/<>";
const month = (d) => {
  const [y, m] = String(d || "").split("-").map(Number);
  return y && m ? new Date(y, m - 1).toLocaleDateString("en-US", { month: "short", year: "numeric" }) : "";
};

// Reveals `text` left to right out of random glyphs once the element is on screen.
// Screen readers get the real text straight away (the animated copy is aria-hidden).
function useDecode(text) {
  const ref = useRef(null);
  const [shown, setShown] = useState(() => text.replace(/\S/g, "·"));
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setShown(text);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = Math.min(1400, 350 + text.length * 6);
      const tick = (now) => {
        const done = Math.floor(((now - start) / dur) * text.length);
        let out = text.slice(0, done);
        for (let i = done; i < text.length; i++) out += /\s/.test(text[i]) ? text[i] : i < done + 6 ? NOISE[(Math.random() * NOISE.length) | 0] : "·";
        setShown(out);
        if (done < text.length) raf = requestAnimationFrame(tick);
        else setShown(text);
      };
      raf = requestAnimationFrame(tick);
    }, { rootMargin: "0px 0px -15% 0px" });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [text]);
  return [ref, shown];
}

function Bars({ n = 4 }) {
  return (
    <span aria-hidden="true" className="inline-flex items-end gap-[2px]">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className={`w-[3px] rounded-sm ${i < n ? "bg-blue" : "bg-line-strong"}`} style={{ height: 4 + i * 3 }} />
      ))}
    </span>
  );
}

function Transmission({ t, i }) {
  const [ref, shown] = useDecode(t.quote);
  const when = month(t.date);
  return (
    <li className={`deck-card flex flex-col ${i % 2 ? "tilt-r" : "tilt-l"}`}>
      <figure className="card lift flex h-full flex-col overflow-hidden">
        <figcaption className="flex items-center justify-between gap-3 border-b border-dashed border-line bg-card-2/60 px-4 py-2.5 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
          <span className="flex items-center gap-2">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-red" />
            RX {String(i + 1).padStart(2, "0")} <span className="text-line-strong">/</span> r/{t.subreddit}
          </span>
          <Bars />
        </figcaption>
        <blockquote ref={ref} cite={t.url} className="relative flex-1 px-5 pb-4 pt-6">
          <span aria-hidden="true" className="absolute left-3 top-0 font-serif text-5xl leading-none text-hl">“</span>
          <p className="sr-only">{t.quote}</p>
          <p aria-hidden="true" className={`relative whitespace-pre-line font-serif leading-snug text-ink ${t.quote.length < 45 ? "text-2xl" : "text-xl"}`}>{shown}</p>
        </blockquote>
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 px-5 pb-4 text-sm">
          <a href={t.url} target="_blank" rel="noopener noreferrer" className="squiggle font-medium text-blue" aria-label={`u/${t.author} on r/${t.subreddit}: view the comment on Reddit`}>
            u/{t.author} ↗
          </a>
          <span className="font-mono text-xs text-muted">{[when, t.about && `re: ${t.about}`].filter(Boolean).join(" · ")}</span>
        </div>
      </figure>
    </li>
  );
}

export default function Transmissions() {
  const { cur, goTo, deckProps } = useDeck();
  if (!transmissions.length) return null;
  return (
    <SectionFrame
      id="transmissions"
      title="Incoming transmissions"
      kicker="Unedited comments people left when I shared my work on Reddit. Tap a callsign to read the original."
      doodle="satellite"
    >
      <ul {...deckProps("Incoming transmissions")} className="deck grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {transmissions.map((t, i) => <Transmission key={t.url || i} t={t} i={i} />)}
      </ul>
      <DeckNav labels={transmissions.map((t, i) => `Transmission ${i + 1} from u/${t.author}`)} cur={cur} goTo={goTo} groupLabel="Go to transmission" />
    </SectionFrame>
  );
}
