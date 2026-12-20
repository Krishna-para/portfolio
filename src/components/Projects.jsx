import { useState } from "react";
import Section from "./Section.jsx";
import { projects } from "../data.js";
import useWake from "../useWake.js";

const SERVER = {
  waking: { cls: "led-amber", text: "Waking the free server, usually under a minute" },
  awake: { cls: "led-green", text: "Server awake, opens instantly" },
};

function Chip({ p, server }) {
  const [open, setOpen] = useState(false);
  const [shot, setShot] = useState(0);
  const imgs = p.images || [];
  const half = Math.ceil(p.stack.length / 2);
  const top = p.stack.slice(0, half);
  const bottom = p.stack.slice(half);
  const live = p.demo || p.live;
  const srv = SERVER[server];
  return (
    <article className={`chip ${open ? "is-open" : ""} ${p.featured ? "is-featured" : ""}`}>
      <ul className="pins pins-top" aria-hidden="true">
        {top.map((s) => <li key={s}><span>{s}</span></li>)}
      </ul>
      <div className="chip-body">
        <div className="chip-head">
          <span className="des">{p.id}</span>
          <span className="chip-status">
            <span className="led led-green" aria-hidden="true" />
            {p.status}
          </span>
        </div>
        <div className="chip-main">
          {imgs.length > 0 && (
            <figure className="chip-shot">
              <div className="shot-frame">
                {imgs.map((im, i) => (
                  <img
                    key={im.src}
                    src={im.src}
                    alt={`${p.name}: ${im.label}`}
                    loading={p.featured ? "eager" : "lazy"}
                    className={i === shot ? "is-shown" : ""}
                  />
                ))}
              </div>
              {imgs.length > 1 && (
                <figcaption className="shot-tabs" role="group" aria-label={`${p.name} screenshots`}>
                  {imgs.map((im, i) => (
                    <button
                      key={im.src}
                      className={`shot-tab ${i === shot ? "is-on" : ""}`}
                      aria-pressed={i === shot}
                      onClick={() => setShot(i)}
                    >
                      <span className="led" aria-hidden="true" />
                      {im.label}
                    </button>
                  ))}
                </figcaption>
              )}
            </figure>
          )}
          <div className="chip-text">
            <h3>{p.name}</h3>
            <p className="chip-tag">{p.tagline}</p>

            <div className="chip-detail" id={`detail-${p.id}`} hidden={!open}>
              <p>{p.problem}</p>
              <h4>What I built</h4>
              <ul className="built">
                {p.built.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <p className="stack-line">
                <span className="sr-only">Tech stack: </span>
                {p.stack.join(", ")}
              </p>
            </div>

            <div className="chip-actions">
              {live && (
                <a className="btn btn-small btn-pad" href={live} target="_blank" rel="noreferrer">
                  {p.demo ? "Try it live, no sign-up" : "Open live site"}
                </a>
              )}
              <button
                className="btn btn-small"
                aria-expanded={open}
                aria-controls={`detail-${p.id}`}
                onClick={() => setOpen((o) => !o)}
              >
                {open ? "Hide details" : "How I built it"}
              </button>
              <a className="btn btn-small" href={p.code} target="_blank" rel="noreferrer">
                View code
              </a>
            </div>
            {live && (
              <p className="server" aria-live="polite">
                {srv && (
                  <>
                    <span className={`led ${srv.cls}`} aria-hidden="true" />
                    {srv.text}
                  </>
                )}
              </p>
            )}
          </div>
        </div>
      </div>
      <ul className="pins pins-bottom" aria-hidden="true">
        {bottom.map((s) => <li key={s}><span>{s}</span></li>)}
      </ul>
    </article>
  );
}

export default function Projects() {
  const servers = useWake(projects);
  const first = projects[0]?.id;
  const last = projects[projects.length - 1]?.id;
  return (
    <Section id="projects" designator={first === last ? first : `${first}–${last}`} title="Things I've shipped">
      <p className="lede">
        Each chip's pins are the tech it runs on. The live demos sit on free servers that sleep when nobody's around,
        so this page starts waking them the moment you arrive.
      </p>
      <div className="chips">
        {projects.map((p) => <Chip key={p.id} p={p} server={servers[p.id]} />)}
      </div>
    </Section>
  );
}
