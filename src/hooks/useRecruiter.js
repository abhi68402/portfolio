import { useCallback, useEffect, useState } from "react";
import { safeGet, safeSet } from "./storage";

// Recruiter mode: the whole site collapsed into one fast résumé screen.
// On with ?recruiter in the address (so the link can be shared) or the last
// choice this browser made. Toggling keeps the address bar in step.
const KEY = "recruiter";

function initial() {
  const q = new URLSearchParams(location.search);
  if (q.has("recruiter")) return q.get("recruiter") !== "0";
  // a link to a project or post means "show me that", so start on the full site
  if (/^\/(projects|log)\//.test(location.pathname)) return false;
  return safeGet(KEY) === "1";
}

export function useRecruiter() {
  const [on, setOn] = useState(initial);
  useEffect(() => {
    document.documentElement.dataset.recruiter = on ? "on" : "off";
  }, [on]);
  const set = useCallback((next) => {
    setOn(next);
    safeSet(KEY, next ? "1" : "0");
    const url = new URL(location.href);
    if (next) url.searchParams.set("recruiter", "");
    else url.searchParams.delete("recruiter");
    history.replaceState(null, "", url.pathname + url.search.replace("recruiter=", "recruiter") + (next ? "" : url.hash));
    window.scrollTo({ top: 0 });
  }, []);
  // the hero's "In a hurry?" link asks for it with an event
  useEffect(() => {
    const go = () => set(true);
    window.addEventListener("recruiter-mode", go);
    return () => window.removeEventListener("recruiter-mode", go);
  }, [set]);
  return [on, set];
}
