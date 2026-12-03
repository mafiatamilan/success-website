import { asset } from "../assets";
export default function Hero({ onOpenQuote }) {
  const exploreServices = () => {
    const el = document.getElementById("services");
    if (el) {
      const headerHeight = 84;
      const top = el.getBoundingClientRect().top + window.scrollY - headerHeight + 8;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="hero-badge-row">
          <span className="hero-eyebrow-pill">
            PRECISION FABRICATION & MACHINING · EST. 2005
          </span>
          <span className="hero-iso-chip">
            <span className="chip-dot" /> ISO 9001:2015 Certified
          </span>
        </div>

        <h1 className="hero-headline">
          Industrial Metal Fabrication. <br />
          <span>Press and Precision.</span>
        </h1>

        <p className="hero-intro">
          We are Success Engineering Enterprises — a specialized contract manufacturing partner based in
          SIDCO Industrial Estate, Kakkalur. We design, fabricate, and assemble precision sheet metal
          components, heavy welded structures, and press-brake assemblies for automotive, energy, and
          industrial leaders worldwide.
        </p>

        <div className="hero-action-row">
          <button
            type="button"
            className="btn btn-primary hero-btn"
            onClick={onOpenQuote}
          >
            Request a Quote
          </button>
          <button
            type="button"
            className="btn btn-outline hero-btn"
            onClick={exploreServices}
          >
            Explore Capabilities
          </button>
        </div>

        <div className="hero-visual-card">
          <div className="hero-img-frame">
            <img
              src={asset("Homepage%20img.jpg")}
              alt="Industrial precision welding and fabrication shopfloor"
              className="hero-main-img"
            />
            <div className="hero-img-overlay" />
          </div>

          <div className="hero-floating-badge">
            <img
              src={asset("ISO%20LOGO.png")}
              alt="ISO 9001:2015 Certified by UCAS India"
              className="hero-badge-img"
            />
            <div className="hero-badge-copy">
              <strong>ISO 9001:2015</strong>
              <span>Certified Quality Assurance</span>
            </div>
          </div>

          <div className="hero-stats-bar">
            <div className="hero-stat-cell">
              <span className="hero-stat-num">20+</span>
              <span className="hero-stat-label">Years Shopfloor Mastery</span>
            </div>
            <div className="hero-stat-cell">
              <span className="hero-stat-num">±0.05 mm</span>
              <span className="hero-stat-label">Bending & CNC Tolerances</span>
            </div>
            <div className="hero-stat-cell">
              <span className="hero-stat-num">100%</span>
              <span className="hero-stat-label">Single-Source In-House</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
