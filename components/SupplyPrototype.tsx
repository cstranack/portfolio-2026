"use client";

import { useState } from "react";
import Image from "next/image";

const path = "/proto/ohQJYlwTicpEzi1OApbdWi/Portfolio-Content";
const flow = "node-id=102-97202&starting-point-node-id=102%3A97147&page-id=102%3A18069";
const shareUrl = `https://www.figma.com${path}?${flow}&scaling=min-zoom&content-scaling=fixed`;
const embedUrl = `https://embed.figma.com${path}?${flow}&embed-host=clairestranack&scaling=contain&footer=false`;

export default function SupplyPrototype() {
  const [loaded, setLoaded] = useState(false);

  return (
    <section className="supply-prototype" aria-labelledby="supply-prototype-title">
      <p className="supply-eyebrow">Interactive prototype</p>
      <h2 id="supply-prototype-title">Explore the redesigned scheduling tool.</h2>
      <div className="supply-prototype-frame">
        <div className="supply-prototype-bar">
          <span>Delivery scheduling</span>
          <a href={shareUrl} target="_blank" rel="noopener noreferrer">Open in Figma ↗</a>
        </div>
        <div className="supply-prototype-stage">
          {loaded ? (
            <iframe src={embedUrl} title="Interactive supermarket delivery scheduling prototype" allowFullScreen />
          ) : (
            <>
              <Image src="/visuals/legacy-supply-chain/before-after.png" alt="Before and after views of the delivery scheduling interface" fill sizes="(max-width: 1120px) 100vw, 1072px" />
              <button type="button" onClick={() => setLoaded(true)}>Load interactive prototype</button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
