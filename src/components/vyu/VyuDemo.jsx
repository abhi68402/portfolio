import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Modal, { CloseButton } from "../ui/Modal";
import { THEATRES } from "./data.js";
import { getLayout, heatColor, insightFor, labelTone, neighbour } from "./layout.js";
import { Hall } from "./scene.js";

// "Try Vyu here": three real halls from Vyu with its own seat scores. Pick a seat on the
// map (or a quick pick) and the 3D view glides to that seat's eye line. Loaded only when
// opened, so three.js never weighs on the rest of the page.
const VYU_URL = "https://www.cinevyu.site/";
const ROW_H = 0.72, SEC_GAP = 1.1;

const halls = THEATRES.map((t) => {
  const L = getLayout(t, 0);
  return { t, L, name: t.short, blurb: blurbOf(t, L) };
});

function blurbOf(t, L) {
  const ft = Math.round(L.screen.w * 3.281);
  return `${t.area} · ${ft} ft screen · ${L.seats.length.toLocaleString("en-IN")} seats${L.balconies.length ? ` · ${L.balconies.length > 1 ? "two balconies" : "a balcony"}` : ""}`;
}

// Quick picks: the seats that show what Vyu's score is about.
function picks(L) {
  const front = L.rows[0].seats.reduce((a, s) => (Math.abs(s.x) < Math.abs(a.x) ? s : a));
  const worst = L.seats.reduce((a, s) => (s.m.raw < a.m.raw ? s : a));
  const out = [
    { id: "director", label: "Director's seat", seat: L.director },
    { id: "front", label: "Front row", seat: front },
  ];
  const under = L.seats.filter((s) => s.m.overhangCut > 0.08).sort((a, b) => Math.abs(a.x) - Math.abs(b.x) || b.m.overhangCut - a.m.overhangCut)[0];
  if (under) out.push({ id: "under", label: "Under the balcony", seat: under });
  else if (L.balconies.length) {
    const top = L.rows.at(-1).seats.reduce((a, s) => (Math.abs(s.x) < Math.abs(a.x) ? s : a));
    out.push({ id: "top", label: "Top balcony", seat: top });
  }
  out.push({ id: "worst", label: "Lowest score", seat: worst });
  return out;
}

// Seat map coordinates: x in metres as in the hall, rows stacked BookMyShow-style with a gap per section.
function mapOf(L) {
  const pos = new Map();
  let y = 2.1, prevSec = 0;
  L.rows.forEach((r) => {
    if (r.section !== prevSec) { y += SEC_GAP; prevSec = r.section; }
    r.seats.forEach((s) => pos.set(s.id, { x: s.x, y }));
    r.mapY = y;
    y += ROW_H;
  });
  const half = Math.max(L.maxHalf, L.screen.w / 2) + 0.6;
  return { pos, half, height: y + 0.4 };
}

export default function VyuDemo({ onClose }) {
  const [hi, setHi] = useState(0);
  const { t, L } = halls[hi];
  const map = useMemo(() => mapOf(L), [L]);
  const quick = useMemo(() => picks(L), [L]);
  const [seat, setSeat] = useState(() => halls[0].L.director);
  const [glError, setGlError] = useState(false);
  const canvasRef = useRef(null);
  const hallRef = useRef(null);
  const reduce = useRef(typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches);

  // set up the renderer once
  useEffect(() => {
    let hall;
    try { hall = new Hall(canvasRef.current); } catch { setGlError(true); return; }
    hallRef.current = hall;
    const ro = new ResizeObserver(() => hall.resize());
    ro.observe(canvasRef.current);
    return () => { ro.disconnect(); hall.dispose(); hallRef.current = null; };
  }, []);

  // a new hall: rebuild the room and drop into its director's seat
  useEffect(() => {
    const hall = hallRef.current;
    if (!hall) return;
    hall.load(L);
    hall.sit(L.director, true);
    setSeat(L.director);
  }, [L]);

  const choose = useCallback((s) => {
    if (!s) return;
    setSeat(s);
    hallRef.current?.sit(s, reduce.current);
  }, []);

  // drag to look around
  const drag = useRef(null);
  const onDown = (e) => { drag.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture?.(e.pointerId); };
  const onMove = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x, dy = e.pointerType === "touch" ? 0 : e.clientY - drag.current.y;
    drag.current = { x: e.clientX, y: e.clientY };
    hallRef.current?.drag(dx, dy);
  };
  const onUp = () => { drag.current = null; };

  const m = seat.m;
  const tone = labelTone(m.label);
  const insights = insightFor(seat).slice(0, 2);
  const vyuLink = `${VYU_URL}#/t/${encodeURIComponent(t.id)}/${t.vyuHall}/seat/${encodeURIComponent(seat.id)}`;

  return (
    <Modal onClose={onClose} labelledBy="vyu-demo-title" className="max-w-6xl">
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-card/95 px-4 py-3 backdrop-blur sm:px-5">
        <div className="min-w-0">
          <p className="hud-label">Flight simulator · Vyu</p>
          <h3 id="vyu-demo-title" className="font-serif text-xl font-semibold leading-tight sm:text-2xl">Sit in any seat before you book it</h3>
        </div>
        <CloseButton onClick={onClose} />
      </div>

      <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        {/* 3D view + what Vyu says about this seat */}
        <div className="min-w-0 lg:order-2">
          <div className="relative overflow-hidden rounded-lg border border-line-strong bg-[#07080d]">
            <canvas
              ref={canvasRef}
              className="block aspect-[16/10] w-full cursor-grab touch-pan-y active:cursor-grabbing"
              aria-label={`3D view from seat ${seat.id} in ${t.name}. Drag to look around.`}
              role="img"
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
            />
            {glError && (
              <p className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-white/80">
                3D isn't available in this browser. The seat scores below still work, and the full app is at cinevyu.site.
              </p>
            )}
            <p aria-hidden="true" className="pointer-events-none absolute left-3 top-2 font-mono text-[0.7rem] uppercase tracking-widest text-white/70">
              seat {seat.id} · drag to look around
            </p>
          </div>

          <div className="mt-3 rounded-lg border border-line bg-card-2 p-4" aria-live="polite">
            <div className="flex items-start gap-4">
              <div className="shrink-0 text-center">
                <span className="block font-serif text-4xl font-semibold leading-none tabular" style={{ color: heatColor(m.score) }}>{m.score}</span>
                <span className="hud-label">/ 100</span>
              </div>
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{t.short} · {seat.id}</span>
                  <span className={`rounded border-2 px-1.5 py-0.5 font-mono text-[0.65rem] font-semibold tracking-wider ${tone === "good" ? "border-[#2f9e44] text-[#237a35] dark-good" : tone === "ok" ? "border-[#b7791f] text-[#8a5a10] dark-ok" : "border-red text-red"}`}>
                    {m.label}
                  </span>
                </p>
                <ul className="mt-1.5 space-y-1 text-sm leading-snug text-muted">
                  {insights.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a href={vyuLink} target="_blank" rel="noreferrer" className="btn btn-primary !px-3 !py-1.5 text-sm">Open this seat in Vyu ↗</a>
              <span className="font-mono text-xs text-muted">Score = position 32% · screen size 22% · sightline 18% · angle 14% · neck 14%</span>
            </div>
          </div>
        </div>

        {/* halls, quick picks and the seat map */}
        <div className="min-w-0 lg:order-1">
          <div role="tablist" aria-label="Hall" className="flex flex-wrap gap-2">
            {halls.map((h, i) => (
              <button
                key={h.t.id}
                role="tab"
                type="button"
                aria-selected={i === hi}
                onClick={() => setHi(i)}
                className={`rounded-lg border-2 px-3 py-1.5 text-left text-sm font-semibold transition ${i === hi ? "border-ink bg-hl text-ink" : "border-line-strong text-muted hover:border-ink hover:text-ink"}`}
              >
                {h.name}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm text-muted">{halls[hi].blurb}{t.source === "bms" ? " · layout matched to BookMyShow" : ""}</p>

          <div className="mt-3 flex flex-wrap gap-1.5" aria-label="Quick picks">
            {quick.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => choose(q.seat)}
                aria-pressed={seat === q.seat}
                className={`rounded-full border px-2.5 py-1 text-xs font-medium transition ${seat === q.seat ? "border-blue bg-blue/10 text-blue" : "border-line-strong text-muted hover:border-blue hover:text-blue"}`}
              >
                {q.label} <span className="tabular">· {q.seat.m.score}</span>
              </button>
            ))}
          </div>

          <SeatMap L={L} map={map} seat={seat} onPick={choose} />
          <p className="mt-2 flex items-center gap-2 text-xs text-muted">
            <span aria-hidden="true" className="inline-block h-2 w-16 rounded-full" style={{ background: `linear-gradient(90deg, ${heatColor(45)}, ${heatColor(70)}, ${heatColor(95)})` }} />
            seat colour = Vyu score · ★ director's seat · arrow keys move between seats
          </p>
        </div>
      </div>
    </Modal>
  );
}

function SeatMap({ L, map, seat, onPick }) {
  const svgRef = useRef(null);
  const { pos, half, height } = map;
  const here = pos.get(seat.id);
  const dir = pos.get(L.director.id);

  // tap anywhere: the nearest seat wins, so tiny seats are easy to hit on a phone
  const onClick = (e) => {
    const svg = svgRef.current;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    let best = null, bd = Infinity;
    for (const s of L.seats) {
      const q = pos.get(s.id);
      const d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2;
      if (d < bd) { bd = d; best = s; }
    }
    if (best && bd < 4) onPick(best);
  };
  const onKey = (e) => {
    const dirs = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down" };
    if (!dirs[e.key]) return;
    e.preventDefault();
    onPick(neighbour(L, seat, dirs[e.key]));
  };

  return (
    <div className="mt-3 rounded-lg border border-line bg-card p-2">
      <svg
        ref={svgRef}
        viewBox={`${-half} 0 ${half * 2} ${height}`}
        className="block max-h-[52vh] w-full cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-blue"
        role="application"
        aria-label={`Seat map of ${L.theatre.name}, ${L.seats.length} seats. Selected: ${seat.id}, score ${seat.m.score}. Use the arrow keys to move.`}
        tabIndex={0}
        onClick={onClick}
        onKeyDown={onKey}
      >
        <path d={`M${-L.screen.w / 2} 0.9 Q0 0.35 ${L.screen.w / 2} 0.9`} fill="none" stroke="var(--blue)" strokeWidth="0.16" strokeLinecap="round" />
        <text x="0" y="1.35" textAnchor="middle" fontSize="0.42" fill="var(--muted)" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.1em" }}>SCREEN</text>
        {L.seats.map((s) => {
          const q = pos.get(s.id);
          const w = Math.min(s.sw, 0.5) * 0.84;
          return <rect key={s.id} x={q.x - w / 2} y={q.y - 0.24} width={w} height={0.48} rx="0.1" fill={heatColor(s.m.score)} />;
        })}
        {dir && <text x={dir.x} y={dir.y + 0.2} textAnchor="middle" fontSize="0.6" fill="#fff" stroke="#000" strokeWidth="0.06" paintOrder="stroke">★</text>}
        {here && <circle cx={here.x} cy={here.y} r="0.62" fill="none" stroke="var(--ink)" strokeWidth="0.16" />}
      </svg>
    </div>
  );
}
