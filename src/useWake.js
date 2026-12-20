import { useEffect, useState } from "react";

/**
 * The live demos run on free Render servers that sleep after 15 minutes.
 * As soon as the page loads, quietly call each one so it is awake (or nearly)
 * by the time a visitor clicks. Returns { [projectId]: "waking" | "awake" }.
 * "waking" only shows if a server takes more than a moment, so awake ones never flicker.
 */
export default function useWake(projects) {
  const [state, setState] = useState({});

  useEffect(() => {
    let alive = true;
    const set = (id, v) => alive && setState((s) => ({ ...s, [id]: v }));
    const timers = [];

    projects.forEach((p) => {
      if (!p.wake?.length) return;
      let done = false;
      timers.push(setTimeout(() => !done && set(p.id, "waking"), 1500));
      const signal = typeof AbortSignal.timeout === "function" ? AbortSignal.timeout(120000) : undefined;
      // no-cors: we only need the server to answer, not to read what it says
      Promise.all(p.wake.map((url) => fetch(url, { mode: "no-cors", cache: "no-store", signal })))
        .then(() => { done = true; set(p.id, "awake"); })
        .catch(() => { done = true; set(p.id, undefined); });
    });

    return () => { alive = false; timers.forEach(clearTimeout); };
  }, [projects]);

  return state;
}
