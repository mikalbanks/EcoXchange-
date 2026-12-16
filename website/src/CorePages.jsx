import { useState } from "react";

export function powerGap(required, available) {
  const demand = Number(required), supply = Number(available);
  if (!required.trim() || !available.trim() || !Number.isFinite(demand) ||
      !Number.isFinite(supply) || demand <= 0 || supply < 0) return null;
  return Math.max(0, demand - supply);
}

function GapCalculator() {
  const [load, setLoad] = useState("5");
  const [supply, setSupply] = useState("3");
  const gap = powerGap(load, supply);
  const result = gap === null ? "Enter a positive load and zero or more MW of supply."
    : gap === 0 ? "No shortfall at this load."
    : gap < 0.001 ? "Less than 0.001 MW shortfall"
    : gap.toLocaleString("en-US", { maximumFractionDigits: 3 }) + " MW shortfall";
  return <section className="chapter uses" id="estimate">
    <div><p className="marker">Site planning</p><h2>How much power is missing?</h2>
      <p>Use the same date for both numbers. Count only supply you can rely on by that date. Change the example values to try your own project.</p></div>
    <div className="gap-inputs">
      <label>First-phase load (MW)<input type="number" min="0" step="any" value={load} onChange={e => setLoad(e.target.value)} /></label>
      <label>Firm supply available (MW)<input type="number" min="0" step="any" value={supply} onChange={e => setSupply(e.target.value)} /></label>
      <output aria-live="polite">{result}</output>
      <p>This estimate measures power only. Duration, redundancy and recharge options determine what equipment could work. These inputs stay in your browser.</p>
      <a href="/assessment">Start a site assessment ↗</a>
    </div>
  </section>;
}

function Lead({label, title, copy, image, caption, href, action}) {
  return <section className="portrait">
    <img alt="" src={"/assets/" + image + ".webp"} fetchPriority="high" />
    <div><p className="marker">{label}</p><h1>{title}</h1><p>{copy}</p>
      <a className="explore" href={href}>{action} <span aria-hidden="true">↓</span></a>
    </div><small>{caption}</small>
  </section>;
}

export function Technology() {
  return <div className="desert">
    <Lead label="Technology" title="The M250" copy="A modular power system for sites that need to grow in stages. The design combines battery storage, power conversion, protection and controls." image="ecoxchange-switchgear-hero" caption="Illustrative switchgear" href="#module" action="See design targets" />
    <section className="chapter" id="module">
      <div><p className="marker">Pre-prototype</p><h2>Inside one module.</h2>
        <dl className="ratings"><div><dt>Power target</dt><dd>250 kW</dd></div><div><dt>Nominal storage target</dt><dd>320 kWh</dd></div></dl>
        <p>These are engineering targets. We haven’t demonstrated output or runtime. Sustained operation requires an external energy source to recharge the battery.</p>
      </div>
      <figure className="equipment"><img src="/assets/m250.webp" alt="M250 enclosure concept with three service doors and a rooftop cooling unit" width="1536" height="1024" /><figcaption>EcoXchange M250 / Concept render</figcaption></figure>
    </section>
    <section className="chapter uses"><div><p className="marker">Validation plan</p><h2>Can we add a module while the first one stays online?</h2></div>
      <div className="sectors"><h3>Establish a baseline</h3><p>Run a representative load and record voltage, frequency and power quality.</p>
      <h3>Test an expansion</h3><p>Measure what the load experiences as a second module connects and begins sharing power.</p>
      <h3>Document the limits</h3><p>Compare the measurements with the site’s acceptance criteria and report any interruption.</p><a href="/partners">Work with us on validation ↗</a></div>
    </section>
  </div>;
}

export function Applications({dataCenter = false}) {
  return <div className="desert">
    <Lead label={dataCenter ? "Data centers" : "Applications"} title={dataCenter ? "Power the first data hall." : "When the grid arrives late."}
      copy="Your first racks may be ready months before a utility upgrade. Start with the load you need on opening day and the capacity already available."
      image="ecoxchange-campus-aerial" caption="Illustrative campus" href="#estimate" action="Estimate the gap" />
    <GapCalculator />
    <section className="chapter"><div><p className="marker">Data centers</p><h2>Stay on site or move?</h2>
      <p>Compare the cost of waiting with the cost of temporary supply, a phased build or a different site. Include fuel, permits, equipment lead times and the cost of moving tenants.</p>
      <a href="/site-scout">Compare locations in Site Scout ↗</a></div>
      <div className="sectors"><h3>First data hall</h3><p>Separate the IT load from cooling and other facility loads. Confirm which systems must stay online during expansion.</p>
      <h3>Campus expansion</h3><p>Map each tenant’s start date against the utility schedule. A short peak and a continuous shortfall need different solutions.</p><a href="/platform">Explore the M250 ↗</a></div>
    </section>
    {!dataCenter && <section className="chapter scout"><div><p className="marker">Beyond data centers</p><h2>Other uses we’re exploring.</h2></div>
      <div className="sectors"><h3>Manufacturing</h3><p>Could a factory commission a new production line before its service upgrade arrives?</p>
      <h3>Defense installations</h3><p>Could a remote facility add capacity as its electricity needs grow?</p><a href="/contact">Discuss a use case ↗</a></div></section>}
  </div>;
}

export function Company() {
  return <div className="desert">
    <Lead label="Company" title="Where can we build?" copy="EcoXchange is a Georgia company developing modular energy infrastructure. We want more sites to be viable for the people building on them." image="desert" caption="Concept landscape" href="#origin" action="Our story" />
    <section className="chapter" id="origin"><div><p className="marker">The starting point</p><h2>The cost of reaching power.</h2></div>
      <div><p>While designing systems for public-land proposals, founder Mikal Banks kept running into the same constraint. A promising location could lose its economic advantage once the team priced the distance to three-phase power.</p>
      <p>That experience shaped the question behind EcoXchange. How much of a project could start with power available on site while the grid catches up?</p></div>
    </section>
    <section className="chapter uses"><div><p className="marker">Today</p><h2>Building toward a first demonstration.</h2></div>
      <div className="sectors"><h3>Hardware development</h3><p>Our first design is the M250. We’re working toward a test of staged expansion under load.</p><a href="/platform">See the validation plan ↗</a>
      <h3>Industry partners</h3><p>We want to hear from developers facing a power delay and engineering teams with experience integrating storage and controls.</p><a href="/contact">Contact EcoXchange ↗</a></div>
    </section>
  </div>;
}
