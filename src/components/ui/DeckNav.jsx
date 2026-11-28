// Phones only: "2 / 6" counter plus one dot per card under a sideways deck.
// `labels` are the accessible names of the dots, one per card.
export default function DeckNav({ labels, cur, goTo, groupLabel = "Go to card", className = "mt-2" }) {
  if (labels.length < 2) return null;
  const at = Math.min(cur, labels.length - 1);
  return (
    <div className={`flex items-center justify-center gap-3 md:hidden ${className}`}>
      <span className="hud-label tabular" aria-live="polite">{at + 1} / {labels.length}</span>
      <div className="flex" role="group" aria-label={groupLabel}>
        {labels.map((label, i) => (
          <button key={label} type="button" onClick={() => goTo(i)} aria-label={label} aria-current={i === at ? "true" : undefined} className="deck-dot group grid size-11 place-items-center">
            <span className={`block h-2 rounded-full transition-all ${i === at ? "w-5 bg-blue" : "w-2 bg-line-strong group-hover:bg-muted"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
