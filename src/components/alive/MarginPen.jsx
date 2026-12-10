// Inspired by Aceternity's "Tracing Beam": on wide screens the notebook's red
// margin line gets inked in blue as you read down the page, with a little pen
// nib riding the tip. Pure CSS (a scroll-driven animation), so it costs no JS;
// browsers without scroll timelines simply don't show it.
export default function MarginPen() {
  return (
    <div aria-hidden="true" className="margin-pen">
      <span className="margin-pen-ink" />
      <span className="margin-pen-track"><span className="margin-pen-nib">
        <svg viewBox="0 0 20 40" width="14" height="28">
          <path d="M3 2h14v12l-7 24-7-24z" fill="var(--card)" stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M10 14v14" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="10" cy="13" r="1.8" fill="var(--ink)" />
        </svg>
      </span></span>
    </div>
  );
}
