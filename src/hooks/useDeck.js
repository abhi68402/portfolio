import { useCallback, useEffect, useRef, useState } from "react";

// Phone "deck": below 768px a list of similar cards becomes a sideways scroller
// that snaps card by card (CSS: .deck / .deck-card in index.css). This hook
// tracks the snapped card for the "2 / 6" counter and dots, and gives the deck
// element its ref, scroll handler and (on phones only) keyboard/ARIA props.
const PHONE = "(max-width: 767.98px)";

export default function useDeck(resetKey) {
  const ref = useRef(null);
  const [cur, setCur] = useState(0);
  const [isDeck, setIsDeck] = useState(() => window.matchMedia(PHONE).matches);

  useEffect(() => {
    const mq = window.matchMedia(PHONE);
    const on = () => setIsDeck(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const onScroll = useCallback(() => {
    const el = ref.current;
    if (!el || !el.children.length) return;
    const last = el.children.length - 1;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    const step = el.children[1] ? el.children[1].offsetLeft - el.children[0].offsetLeft : el.clientWidth;
    setCur(atEnd ? last : Math.min(last, Math.round(el.scrollLeft / step)));
  }, []);

  // Start from the first card again when the list changes (e.g. a project filter).
  useEffect(() => {
    ref.current?.scrollTo({ left: 0 });
    setCur(0);
  }, [resetKey]);

  const goTo = useCallback((i) => {
    const el = ref.current;
    if (!el?.children[i]) return;
    const left = el.children[i].offsetLeft - el.children[0].offsetLeft;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return el.scrollTo({ left, behavior: "auto" });
    // A long smooth scroll can be cut short by mandatory snapping part-way, so
    // pause snapping while we glide, then hand it back once we've landed.
    el.style.scrollSnapType = "none";
    let done = false;
    const restore = () => { if (done) return; done = true; el.style.scrollSnapType = ""; el.removeEventListener("scrollend", restore); };
    el.addEventListener("scrollend", restore);
    setTimeout(restore, 900);
    el.scrollTo({ left, behavior: "smooth" });
  }, []);

  // Spread onto the scrolling element; `label` names it for screen readers.
  const deckProps = (label) => ({
    ref,
    onScroll,
    ...(isDeck ? { tabIndex: 0, role: "group", "aria-label": `${label}. Swipe or use the arrow keys to browse.` } : {}),
  });

  return { ref, cur, goTo, isDeck, deckProps };
}
