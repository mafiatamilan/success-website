import { asset } from "../assets";
const SERVICES = [
  {
    id: "fabrication",
    tag: "CAPABILITY 01",
    title: "Sheet Metal Fabrication",
    desc: "Complete custom metal fabrication for stainless steel, mild steel, and aluminum. High-precision sheet handling with zero warping.",
    specs: ["Gauge Range: 0.8 mm – 16 mm", "Materials: SS 304/316, MS, Aluminum", "Edge finish: Deburred & bevelled"],
    img: asset("1.png"),
    hoverImg: asset("1_hover.png"),
  },
  {
    id: "cnc-bending",
    tag: "CAPABILITY 02",
    title: "CNC Press Brake & Metal Parts",
    desc: "Multi-axis CNC hydraulic bending with automatic crowning compensation for exacting angular repeatability across long sections.",
    specs: ["Tonnage: Up to 250 Ton", "Max Length: 3200 mm", "Angular Tolerance: ±0.2°"],
    img: asset("2.png"),
    hoverImg: asset("2_hover.png"),
  },
  {
    id: "assembly",
    tag: "CAPABILITY 03",
    title: "Welded Structures & Assembly",
    desc: "Certified MIG, TIG, and spot welding for structural enclosures, frames, and sub-assemblies tested for pressure and vibration integrity.",
    specs: ["WPS / PQR Qualified Welders", "Fixtured welding jigs", "Clean slag-free welds"],
    img: asset("3.png"),
    hoverImg: asset("3_hover.png"),
  },
  {
    id: "tooling-design",
    tag: "CAPABILITY 04",
    title: "Tooling, Fixtures & Die Design",
    desc: "In-house design and fabrication of custom stamping dies, inspection gauges, and assembly jigs for rapid prototype and serial production.",
    specs: ["CAD/CAM integration", "Hardened tool steel dies", "Rapid turnaround"],
    img: asset("4.png"),
    hoverImg: asset("4_hover.png"),
  },
  {
    id: "punching-tools",
    tag: "CAPABILITY 05",
    title: "Punching, Shearing & Machine Tools",
    desc: "High-speed mechanical shearing and CNC turret punching for perforations, louvers, notches, and complex geometry blanks.",
    specs: ["Clean cut edges", "Minimal sheet distortion", "Rapid nesting efficiency"],
    img: asset("5.png"),
    hoverImg: asset("5_hover.png"),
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
            Equipped to process flat sheet metal into finished, inspection-verified assemblies under one
            roof. Explore our core production domains:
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
