import { Fragment } from "react";
import { useInViewOnce } from "../notebook/useInViewOnce";

// Inspired by the handwriting / "text reveal" effects in Aceternity and Magic UI:
// a line in Caveat that writes itself in, word by word, left to right, the
// first time it scrolls into view. Each word is uncovered by a clip-path sweep
// timed to its length, so short words go quickly, like a real pen.
//   <WriteOn parts={[{ text: "Make it fast." }, { text: "Make it ship.", className: "text-blue" }]} />
export default function WriteOn({ parts, className = "", start = 0 }) {
  const [ref, seen] = useInViewOnce("-40px");
  const full = parts.map((p) => p.text).join(" ");
  let t = start;
  return (
    <p ref={ref} className={`write-on ${seen ? "on" : ""} ${className}`}>
      <span className="sr-only">{full}</span>
      <span aria-hidden="true">
        {parts.map((p, pi) => (
          <span key={pi} className={p.className}>
            {p.text.split(" ").map((w, i, arr) => {
              const d = 0.1 + w.length * 0.06;
              const style = { "--d": `${d.toFixed(2)}s`, "--t": `${t.toFixed(2)}s` };
              t += d + 0.05;
              const last = pi === parts.length - 1 && i === arr.length - 1;
              return <Fragment key={i}><span className="write-word" style={style}>{w}</span>{last ? "" : " "}</Fragment>;
            })}
          </span>
        ))}
      </span>
    </p>
  );
}
