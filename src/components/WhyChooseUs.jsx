const PILLARS = [
  {
    num: "01",
    tag: "Experience",
    title: "Tool Room Expertise",
    desc: "Founder M. Mohamed Madhar served at TI Diamond Chain for 22 years, including 10 years as Tool Room Head.",
  },
  {
    num: "02",
    tag: "Tooling",
    title: "Fine Blanking & Machine Building",
    desc: "The company profile describes experience in precision tool development, fine blanking, and machine building.",
  },
  {
    num: "03",
    tag: "Manufacturing",
    title: "Parts & Fabrication",
    desc: "Current work includes precision sheet metal parts, sheet metal fabrication, automobile parts production, and industrial welding.",
  },
  {
    num: "04",
    tag: "Supply",
    title: "Oilfield Parts for Export",
    desc: "The company profile lists the supply of oilfield industrial parts for export.",
  },
  {
    num: "05",
    tag: "Quality System",
    title: "ISO 9001:2015 Certified",
    desc: "The quality management system is certified by UCAS India Private Limited.",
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
