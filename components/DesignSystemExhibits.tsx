"use client";

import Image from "next/image";
import { useState } from "react";

export function ComponentCollage() {
  const [view, setView] = useState("List");
  const [tag, setTag] = useState(true);
  const [toast, setToast] = useState(false);
  return (
    <section className="ds-exhibit ds-exhibit-grid" aria-label="Interactive component specimens">
      <article>
        <h3>Colour foundations</h3>
        <div className="ds-swatches">
          {["#d44000", "#faf9f8", "#246c7b", "#147f41", "#f7b51e", "#a23434", "#f4f2eb"].map(color => <div key={color}><i style={{background: color}} /><code>{color}</code></div>)}
        </div>
      </article>
      <article>
        <h3>Actions & selection</h3>
        <div className="ds-specimen-row"><button className="ds-orange" onClick={() => setToast(true)}>Save</button><button onClick={() => {setToast(false); setView("List"); setTag(true);}}>Reset</button></div>
        <div className="ds-specimen-row" role="group" aria-label="View preference">{["List", "Grid"].map(item => <button key={item} aria-pressed={view === item} onClick={() => setView(item)}>{item} view</button>)}</div>
      </article>
      <article>
        <h3>Filters & tags</h3>
        <div className="ds-specimen-row"><label><input type="checkbox" defaultChecked /> Active</label><label><input type="checkbox" /> Archived</label></div>
        <div className="ds-specimen-row"><span className="ds-demo-tag">Finance</span><button className="ds-demo-tag" onClick={() => setTag(!tag)}>{tag ? "Legal ×" : "+ Add Legal"}</button></div>
      </article>
      <article>
        <h3>Status & feedback</h3>
        <div className="ds-specimen-row ds-demo-badges"><span>Information</span><span>Approved</span><span>Pending</span><span>Overdue</span></div>
        <div className="ds-demo-feedback">{toast ? <><span role="status">✓ Preferences saved · {view} view</span><button aria-label="Dismiss notification" onClick={() => setToast(false)}>×</button></> : <span>Try Save to preview a notification.</span>}</div>
      </article>
    </section>
  );
}

export function WorkflowSpecimens() {
  const [step, setStep] = useState(0);
  const steps = ["Documents", "Review", "Submit"];
  return (
    <section className="ds-exhibit ds-exhibit-grid" aria-label="Document and workflow specimens">
      <article>
        <h3>Document states</h3>
        {["Awaiting review", "Upload complete", "Needs attention", "Upload failed"].map((state, i) => <div key={state} className={`ds-demo-document ds-state-${i}`}><strong>{["Submission.pdf", "Schedule.pdf", "Referral.pdf", "Slip.pdf"][i]}</strong><span>{state}</span></div>)}
      </article>
      <article>
        <h3>Progress tracker</h3>
        <p>Choose a step to preview the tracker.</p>
        <ol className="ds-demo-steps">{steps.map((name, i) => <li key={name}><button aria-current={i === step ? "step" : undefined} data-complete={i < step} onClick={() => setStep(i)}><span aria-hidden="true">{i < step ? "✓" : i + 1}</span>{name}</button></li>)}</ol>
      </article>
    </section>
  );
}

const slides = [
  ["homePage.png", "Documentation homepage", "The library’s entry point for product teams."],
  ["alertBanner.png", "Alert banners", "Guidance and examples show when each variant is appropriate."],
  ["bagde.png", "Badge variants", "A reference for choosing status colours and levels of emphasis."],
  ["docUpload.png", "Document upload", "A composed workflow built from reusable parts."],
  ["progTracker.png", "Progress trackers", "Patterns for communicating steps and workflow states."],
  ["tableCode.png", "Table implementation", "Code examples sit alongside the component guidance."],
];

export function DocumentationGallery() {
  const [index, setIndex] = useState(0);
  const [file, title, description] = slides[index];
  const src = `/visuals/markel-design-system/${file}`;
  return (
    <section className="ds-exhibit ds-docs" aria-labelledby="ds-docs-title">
      <p className="ds-eyebrow">Documentation platform</p>
      <h2 id="ds-docs-title">From component guidance to working code.</h2>
      <p>Explore the original documentation site: usage guidance, live examples and implementation snippets in one place.</p>
      <figure>
        <a className="ds-doc-window" href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size ${title} screenshot`}>
          <Image src={src} alt={`Documentation screenshot: ${title}`} fill sizes="(max-width: 1120px) 90vw, 1000px" />
        </a>
        <figcaption aria-live="polite"><strong>{index + 1} / {slides.length} · {title}</strong><p>{description}</p></figcaption>
      </figure>
      <div className="ds-specimen-row">
        <button onClick={() => setIndex((index + slides.length - 1) % slides.length)}>← Previous</button>
        <button onClick={() => setIndex((index + 1) % slides.length)}>Next →</button>
      </div>
    </section>
  );
}
