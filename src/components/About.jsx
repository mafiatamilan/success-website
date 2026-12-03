export default function About() {
  return (
    <section className="about-section" id="aboutus">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">WHO WE ARE</span>
          <h2 className="section-title">
            Over 20 Years in the Industrial Corridor. <br />
            With Engineering Experience That Runs Deep.
          </h2>
          <p className="about-lead">
            Success Engineering Enterprises produces precision sheet metal parts, automobile parts, and
            industrial weldments. Its work also includes precision tool and fixture development, fine
            blanking, machine building, and export supply of oilfield industrial parts.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-card highlight">
            <span className="about-card-tag">TOOLING</span>
            <h3 className="about-card-title">Precision Tools & Fixtures</h3>
            <p className="about-card-text">
              Precision tool development, fixture design, fine blanking, and machine building are part of
              the company’s manufacturing experience.
            </p>
          </div>

          <div className="about-card">
            <span className="about-card-tag">MANUFACTURING</span>
            <h3 className="about-card-title">Parts, Fabrication & Export Supply</h3>
            <p className="about-card-text">
              Current services include precision sheet metal parts, sheet metal fabrication, automobile
              parts production, industrial welding and fabrication, and oilfield parts supplied for export.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
