export function HomePage() {
  return <div className="desert">
    <section className="horizon" aria-labelledby="mission">
      <div className="land" aria-hidden="true"></div>
      <div className="mission-copy">
        <p className="marker">Modular power systems</p>
        <h1 id="mission">Expand where<br />you can build.</h1>
        <p className="intro">We’re developing modular on-site power for data centers facing grid delays.</p>
        <a className="explore" href="#system">Explore the system <span aria-hidden="true">↓</span></a>
      </div>
      <small>New Mexico &nbsp; / &nbsp; Concept render</small>
    </section>
    <section className="chapter module" id="system" aria-labelledby="module-name">
      <div>
        <p className="marker">01 &nbsp; / &nbsp; Modular power</p>
        <h2 id="module-name">The M250</h2>
        <p className="module-intro">Power for the first data hall, with room to grow.</p>
      </div>
      <figure className="equipment">
        <img src="/assets/m250.webp" alt="EcoXchange M250 enclosure with three service doors and rooftop cooling" width="1536" height="1024" />
        <figcaption>M250 &nbsp; / &nbsp; Concept render</figcaption>
      </figure>
      <div className="module-detail">
        <p>Our first module brings battery storage, power conversion and controls into one enclosure.</p>
        <a href="#applications">Explore applications ↓</a>
      </div>
    </section>
    <dl className="targets" aria-label="M250 design targets">
      <div><dt>Design status</dt><dd>Pre-prototype</dd></div>
      <div><dt>Power target</dt><dd>250 kW</dd></div>
      <div><dt>Nominal storage target</dt><dd>320 kWh</dd></div>
    </dl>
    <section className="chapter uses" id="applications">
      <div><p className="marker">02 &nbsp; / &nbsp; Applications</p>
        <h2>The first data hall sets the pace.</h2>
        <p>Start with the power needed on opening day. Compare that with the supply the utility can commit to by then.</p>
        <a href="/applications#estimate">Estimate your power gap ↗</a><br />
        <a href="/site-scout">Explore the grid in Site Scout ↗</a>
      </div>
      <div className="sectors">
        <h3>Data centers</h3><p>Our first focus is developers bringing compute online in stages while they wait for grid upgrades.</p>
        <h3>Manufacturing</h3><p>We’re exploring how a plant could commission a new line before its service upgrade arrives.</p>
        <h3>Remote facilities</h3><p>We’re studying sites where extending a power line could change the economics of the entire project.</p>
      </div>
    </section>
    <section className="chapter scout company" id="company">
      <div><p className="marker">03 &nbsp; / &nbsp; EcoXchange</p>
        <h2>Where do you want to build?</h2>
        <p>We’re a Georgia company developing modular power infrastructure. Tell us where your project is, how much power you need and when.</p>
        <a href="mailto:contact@ecoxchange.net?subject=Site%20discussion">contact@ecoxchange.net ↗</a>
      </div>
      <svg viewBox="0 0 48 48" aria-hidden="true" fill="currentColor"><path d="M0 48 35 0H48L13 48Z M1 5H15L22 15 15 24Z M26 33 33 24 48 44H34Z"/></svg>
      <a className="back" href="#top">Back to top ↑</a>
    </section>
  </div>;
}
