import { asset } from "../assets";
export default function Quality({ onOpenQuote }) {
  return (
    <section className="quality-section" id="quality">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">QUALITY ASSURANCE & STANDARDS</span>
          <h2 className="section-title">
            ISO 9001:2015 Certified Manufacturing. <br />
            Certified by UCAS India Pvt. Ltd.
          </h2>
          <p className="section-lead">
            Precision in custom metal fabrication is only as good as the measurement system backing it.
            Our facility operates under audited quality management protocols ensuring full material
            traceability and batch-to-batch consistency.
          </p>
        </div>

        <div className="quality-feature-split">
          <div className="quality-visual-block">
            <div className="quality-image-card">
              <img
                src={asset("Metalplates.png")}
                alt="Precision machined and calibrated metal plates inspection"
                className="quality-photo"
                loading="lazy"
              />
              <div className="quality-iso-badge-overlay">
                <img
                  src={asset("ISO%20LOGO.png")}
                  alt="ISO 9001:2015 Certification Seal"
                  className="quality-iso-img"
                />
                <div>
                  <strong>UCAS Certified</strong>
                  <span>Audit Standard 9001:2015</span>
                </div>
              </div>
            </div>
          </div>

          <div className="quality-details-block">
            <h3 className="quality-detail-headline">
              What ISO 9001:2015 Certification Means for Your Supply Chain
            </h3>
            <p className="quality-detail-text">
              Working with an ISO-certified contract manufacturer eliminates production risk.
              Every batch produced at Success Engineering follows documented inspection procedures,
              calibrated digital measuring instruments, and verified raw material origin.
            </p>

            <div className="quality-stages-list">
              <div className="quality-stage-item">
                <div className="stage-num">01</div>
                <div>
                  <h4 className="stage-title">Raw Material Verification</h4>
                  <p className="stage-desc">
                    Mill test certificates verified for tensile strength, chemical composition, and
                    dimensional thickness before laser cutting or shear.
                  </p>
                </div>
              </div>

              <div className="quality-stage-item">
                <div className="stage-num">02</div>
                <div>
                  <h4 className="stage-title">First-Piece & In-Process Checks</h4>
                  <p className="stage-desc">
                    Digital height gauges, verniers, and angular bevel protractors verify critical bend
                    angles and hole pitch before batch production is released.
                  </p>
                </div>
              </div>

              <div className="quality-stage-item">
                <div className="stage-num">03</div>
                <div>
                  <h4 className="stage-title">Final Dimensional & Weld Sign-Off</h4>
                  <p className="stage-desc">
                    Visual dye-penetrant checks for structural welds, thread gauge testing, and final
                    dimensional sign-off against engineering drawings.
                  </p>
                </div>
              </div>
            </div>

            <div className="quality-action-row">
              <button
                type="button"
                className="btn btn-primary"
                onClick={onOpenQuote}
              >
                Request Quality Manual & Certificate
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
