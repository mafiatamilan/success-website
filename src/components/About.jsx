export default function About() {
  return (
    <section className="about-section" id="aboutus">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">WHO WE ARE</span>
          <h2 className="section-title">
            Over 20 Years in Kakkalur Industrial Corridor. <br />
            With Engineering Experience That Runs Deep.
          </h2>
          <p className="about-lead">
            Established in 2005, Success Engineering Enterprises has operated as an owner-managed
            contract manufacturing facility serving OEM leaders and engineering pioneers across India and
            global markets. We produce compact precision parts for automotive sub-assemblies as well as
            heavy structural weldments for power, infrastructure, and heavy transport.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-card highlight">
            <span className="about-card-tag">PHILOSOPHY</span>
            <h3 className="about-card-title">An Extension of Your Production Line</h3>
            <p className="about-card-text">
              We operate not as an external supplier, but as a direct manufacturing extension. With
              dedicated engineering contacts, quick tooling turnaround, and straightforward advisory, we
              support your component lifecycle from rapid prototype stage through certified serial batch
              runs.
            </p>
          </div>

          <div className="about-card">
            <span className="about-card-tag">CAPACITY</span>
            <h3 className="about-card-title">Single-Source Industrial Infrastructure</h3>
            <p className="about-card-text">
              Under one coordinated facility in SIDCO Estate: CNC press brakes, shearing machines,
              multi-process MIG/TIG welding cells, precision punching, and dedicated inspection bays.
              Zero subcontractor dependencies; total schedule ownership.
            </p>
          </div>
        </div>

        <div className="about-metrics-row">
          <div className="metric-box">
            <span className="metric-val">2005</span>
            <span className="metric-desc">Founded in Tamil Nadu</span>
          </div>
          <div className="metric-box">
            <span className="metric-val">40+</span>
            <span className="metric-desc">Tier-1 Corporate Clients</span>
          </div>
          <div className="metric-box">
            <span className="metric-val">500k+</span>
            <span className="metric-desc">Components Shipped Annually</span>
          </div>
          <div className="metric-box">
            <span className="metric-val">0</span>
            <span className="metric-desc">Subcontractor Delays</span>
          </div>
        </div>
      </div>
    </section>
  );
}
