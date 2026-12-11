"use client";

import { useState } from "react";

const path = "/proto/ohQJYlwTicpEzi1OApbdWi/Portfolio-Content?page-id=106%3A102124&node-id=108-30745&starting-point-node-id=108%3A30745";

export default function WorkflowDesignEmbed() {
  const [loaded, setLoaded] = useState(false);

  return (
    <section className="supply-prototype" aria-labelledby="workflow-design-title">
      <p className="workflow-eyebrow">Interactive prototype</p>
      <h2 id="workflow-design-title">Explore the One Workflow designs.</h2>
      <div className="supply-prototype-frame">
        <div className="supply-prototype-bar">
          <span>One Workflow</span>
          <a href={`https://www.figma.com${path}&scaling=min-zoom&content-scaling=fixed`} target="_blank" rel="noopener noreferrer">Open in Figma ↗</a>
        </div>
        {loaded ? (
          <div className="supply-prototype-stage">
            <iframe
              src={`https://embed.figma.com${path}&embed-host=clairestranack&scaling=contain&footer=false`}
              title="Interactive One Workflow prototype"
              allowFullScreen
            />
          </div>
        ) : (
          <div style={{ padding: "1rem" }}>
            <button className="workflow-design-load" type="button" onClick={() => setLoaded(true)}>Load interactive prototype</button>
          </div>
        )}
      </div>
    </section>
  );
}
