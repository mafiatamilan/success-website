import { asset } from "../assets";
const SERVICES = [
  {
    id: "sheet-metal",
    tag: "CAPABILITY 01",
    title: "Precision Sheet Metal Parts & Fabrication",
    desc: "Precision sheet metal parts and fabrication for automotive and engineering applications.",
    specs: ["Precision sheet metal parts", "Sheet metal fabrication"],
    img: asset("1.png"),
    hoverImg: asset("1_hover.png"),
  },
  {
    id: "cnc-turn-mill",
    tag: "CAPABILITY 02",
    title: "CNC Turn Mill Operation",
    desc: "Turning and milling work alongside the company’s experience in machine building and tooling.",
    specs: ["Lathe machining", "Vertical milling", "Machine building"],
    img: asset("2.png"),
    hoverImg: asset("2_hover.png"),
  },
  {
    id: "automobile-parts",
    tag: "CAPABILITY 03",
    title: "Automobile Parts Production",
    desc: "Production of precision parts for automobile applications.",
    specs: ["Automobile parts", "Precision components"],
    img: asset("5.png"),
    hoverImg: asset("5_hover.png"),
  },
  {
    id: "tooling-design",
    tag: "CAPABILITY 04",
    title: "Precision Tool Development & Fixtures",
    desc: "Design and development of precision tools and fixtures, supported by experience in fine blanking and machine building.",
    specs: ["Precision tool development", "Fixture design", "Fine blanking"],
    img: asset("4.png"),
    hoverImg: asset("4_hover.png"),
  },
  {
    id: "welding-fabrication",
    tag: "CAPABILITY 05",
    title: "Industrial Welding & Fabrication",
    desc: "Industrial welding and fabrication for automotive and engineering work.",
    specs: ["Arc welding", "MIG welding", "Industrial fabrication"],
    img: asset("3.png"),
    hoverImg: asset("3_hover.png"),
  },
];

export default function Services({ onOpenQuote }) {
  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-head-split">
          <div>
            <span className="eyebrow">WHAT WE DELIVER</span>
            <h2 className="section-title">Core Manufacturing Capabilities.</h2>
          </div>
          <p className="services-head-desc">
            Alongside these capabilities, the company supplies oilfield industrial parts for export.
            Explore its current manufacturing and tooling services:
          </p>
        </div>

        <div className="services-bento-grid">
          {SERVICES.map((s) => (
            <article className="service-card" key={s.id}>
              <div className="service-media-frame">
                <img src={s.img} alt={s.title} className="service-img base" loading="lazy" />
                <img
                  src={s.hoverImg}
                  alt={`${s.title} detail`}
                  className="service-img hover-active"
                  loading="lazy"
                />
                <span className="service-tag-chip">{s.tag}</span>
              </div>

              <div className="service-card-body">
                <h3 className="service-card-title">{s.title}</h3>
                <p className="service-card-desc">{s.desc}</p>

                <ul className="service-spec-list">
                  {s.specs.map((spec, i) => (
                    <li key={i} className="service-spec-item">
                      <span className="spec-bullet" aria-hidden="true" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="service-card-action"
                  onClick={onOpenQuote}
                >
                  <span>Request Part Quotation</span>
                  <span className="action-arrow" aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
