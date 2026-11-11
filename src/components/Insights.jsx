const INSIGHTS = [
  {
    category: "CNC Machining",
    date: "November 2026",
    readTime: "3 min read",
    title: "Achieving ±0.05 mm Tolerances in CNC Press Brake Forming",
    summary:
      "How calibrated mechanical crowning and grain-direction analysis prevent angular distortion across high-strength structural plates.",
  },
  {
    category: "Welding Standards",
    date: "October 2026",
    readTime: "4 min read",
    title: "TIG vs. MIG for Industrial Enclosures: Strength vs. Production Velocity",
    summary:
      "A practical comparison of seam aesthetic, heat-affected zone distortion, and pressure test integrity for electrical and oilfield housings.",
  },
  {
    category: "Quality Compliance",
    date: "September 2026",
    readTime: "2 min read",
    title: "ISO 9001:2015 Traceability: From Mill Test Certificates to Final CMM Sign-off",
    summary:
      "Understanding the quality documentation package essential for automotive, defense, and power infrastructure audits.",
  },
];

export default function Insights() {
  return (
    <section className="insights-section" id="insights">
      <div className="container">
        <div className="section-head-split">
          <div>
            <span className="eyebrow">TECHNICAL PERSPECTIVES</span>
            <h2 className="section-title">What Drives Our Shopfloor Excellence.</h2>
          </div>
          <span className="insights-note">
            Practical engineering notes from our master fabricators and inspection team.
          </span>
        </div>

        <div className="insights-grid">
          {INSIGHTS.map((item, idx) => (
            <article className="insight-card" key={idx}>
              <div className="insight-meta">
                <span className="insight-badge">{item.category}</span>
                <span className="insight-date">
                  {item.date} · {item.readTime}
                </span>
              </div>
              <h3 className="insight-title">{item.title}</h3>
              <p className="insight-summary">{item.summary}</p>
              <div className="insight-link">
                <span>Read technical note</span>
                <span className="insight-arrow" aria-hidden="true">
                  →
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
