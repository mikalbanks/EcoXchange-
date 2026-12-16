export function HomePage() {
  return <div className="desert">
    <section className="horizon" aria-labelledby="mission">
      <div className="land" aria-hidden="true"></div>
      <img className="unit" src="/assets/m250.webp" alt="Concept rendering of the EcoXchange M250 enclosure" width="1536" height="1024" fetchPriority="high" />
      <div className="mission-copy">
        <p className="marker">Modular power systems</p>
        <h1 id="mission">Expand where<br />you can build.</h1>
        <p className="intro">We’re developing modular power systems for data centers that can’t wait for grid upgrades.</p>
        <a className="explore" href="#system">Explore the system <span aria-hidden="true">↓</span></a>
      </div>
      <small>M250 &nbsp; / &nbsp; Concept render</small>
    </section>
    <section className="chapter" id="system">
      <div>
        <p className="marker">Technology</p>
        <h2>Start with the first phase.</h2>
        <p>A campus may need power for its first data hall years before it reaches full capacity. We’re designing a modular microgrid that can grow with the site.</p>
        <p>The design brings on-site generation, battery storage and controls together. Our engineering goal is to add capacity while critical loads stay online.</p>
        <a href="/platform">Explore the M250 ↗</a>
      </div>
      <figure>
        <img src="/assets/ecoxchange-switchgear-hero.webp" loading="lazy" width="1672" height="941" alt="Electrical switchgear with copper busbars" />
        <figcaption>Switchgear &nbsp; / &nbsp; Illustrative detail</figcaption>
      </figure>
    </section>
    <section className="chapter uses" id="applications">
      <div>
        <p className="marker">Applications</p>
        <h2>Where power sets the schedule.</h2>
        <a href="/applications">Estimate your power gap ↗</a>
      </div>
      <div className="sectors">
        <h3>Data centers</h3>
        <p>Our first focus is developers whose initial compute loads need power before a utility upgrade is ready.</p>
        <a href="/data-centers">Data center projects ↗</a>
        <h3>Manufacturing</h3>
        <p>We’re exploring how a plant could bring a new production line online while it waits for additional utility capacity.</p>
        <h3>Defense installations</h3>
        <p>Another potential use is supplying remote facilities as their power needs change.</p>
      </div>
    </section>
    <section className="chapter scout">
      <div><p className="marker">Site Scout</p><h2>Take another look at the land.</h2></div>
      <div>
        <p>A long connection to the grid can put a promising parcel out of reach. Screen the location, then compare the power you need on day one with the capacity the utility can deliver.</p>
        <a href="/site-scout">Open Site Scout ↗</a>
      </div>
    </section>
  </div>;
}
