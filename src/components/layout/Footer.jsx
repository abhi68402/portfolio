import { profile } from "../../data/content";
import WriteOn from "../alive/WriteOn";

// Bottom of the notebook: a handwritten sign-off, a version label that links
// to the site's earlier versions on GitHub, and the tiny
// ">_" button that is the hidden way into the terminal.
const VERSION = "v6 · notebook, now alive";

// `curl -sL abhinavdev.site` prints a business card (vercel.json sends terminals to /card.txt).
const CURL = "curl -sL abhinavdev.site";
async function copyCurl() {
  try {
    await navigator.clipboard.writeText(CURL);
    window.dispatchEvent(new CustomEvent("toast", { detail: { icon: "⌨️", text: "Copied. Paste it into any terminal." } }));
  } catch { /* clipboard blocked: the command is right there to select */ }
}

export default function Footer({ onTerminal }) {
  return (
    <footer className="border-t border-dashed border-line-strong">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <WriteOn
          className="font-hand text-2xl leading-snug text-ink sm:text-3xl"
          parts={[{ text: "Make it fast. Make it honest." }, { text: "Make it ship.", className: "text-blue" }]}
        />
        <WriteOn className="mt-1 font-hand text-xl text-muted" start={2.2} parts={[{ text: `— ${profile.firstName}` }]} />

        <div className="mt-5 flex flex-col items-start sm:mt-8 justify-between gap-4 sm:flex-row sm:items-center">
          <p className="hud-label flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <a
              href={`${profile.links.github}/portfolio/commits/main`}
              target="_blank"
              rel="noopener noreferrer"
              title="See how this site changed over time"
              className="rounded border border-line-strong px-1.5 py-0.5 transition hover:border-blue hover:text-blue"
            >
              {VERSION}
            </a>
            <span className="bg-credit">
              Background:{" "}
              <a href="https://x.com/alimdesigner_" target="_blank" rel="noopener noreferrer" className="underline decoration-dotted underline-offset-2 hover:text-blue">
                @alimdesigner_
              </a>
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <p className="hud-label flex items-center gap-2">
              <span>
                psst… press <kbd className="rounded border border-line-strong px-1.5 py-0.5 text-accent">`</kbd> for the secret terminal
              </span>
              <button
                type="button"
                onClick={onTerminal}
                aria-label="Open terminal mode"
                className="rounded border border-transparent px-1.5 py-0.5 text-muted opacity-60 transition hover:border-line-strong hover:text-accent hover:opacity-100"
              >
                &gt;_
              </button>
            </p>
            <p className="hud-label">
              or from your own terminal:{" "}
              <button
                type="button"
                onClick={copyCurl}
                title="Copy, then paste into a terminal"
                className="rounded border border-line-strong px-1.5 py-0.5 normal-case tracking-normal text-accent transition hover:border-blue hover:text-blue"
              >
                {CURL}
              </button>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
