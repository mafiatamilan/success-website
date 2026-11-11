const PILLARS = [
  {
    num: "01",
    tag: "Direct Responsibility",
    title: "Dedicated Technical Lead",
    desc: "From first engineering drawing review to delivery sign-off, you work directly with a senior production engineer. No intermediate sales layers, no translation errors.",
  },
  {
    num: "02",
    tag: "Delivery Precision",
    title: "Tight Production Scheduling",
    desc: "Structured milestone tracking for prototypes and serial batches alike. Every stage — laser cut, press brake, weld, inspection — runs on synchronized lead times.",
  },
  {
    num: "03",
    tag: "Agility",
    title: "Direct In-House Workflow",
    desc: "Under one industrial roof in SIDCO Estate, Kakkalur: shearing, bending, welding, tooling, and quality control. Fast decisions, immediate adjustments, zero transit delay.",
  },
  {
    num: "04",
    tag: "Predictability",
    title: "Transparent Costing & BOMs",
    desc: "Detailed Bill of Materials and clear unit cost breakdowns. You receive accurate lead-time estimates and material scrap optimization with zero hidden charges.",
  },
  {
    num: "05",
    tag: "Standards",
    title: "ISO 9001:2015 Process Control",
    desc: "Certified by UCAS India Pvt. Ltd. Every component follows calibrated gauge inspections, heat-number traceability, and rigorous dimensional tolerance verifications.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why-section" id="why-us">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">OUR ADVANTAGE</span>
          <h2 className="section-title">Why Industry Leaders Rely on Our Engineering.</h2>
          <p className="section-lead">
            Precision metal fabrication requires absolute accountability. Here is how our single-source
            facility delivers consistency across every production run.
          </p>
        </div>

        <div className="why-grid">
          {PILLARS.map((p) => (
            <article className="why-card" key={p.num}>
              <div className="why-card-top">
                <span className="why-number">{p.num}</span>
                <span className="why-tag">{p.tag}</span>
              </div>
              <h3 className="why-card-title">{p.title}</h3>
              <p className="why-card-desc">{p.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
