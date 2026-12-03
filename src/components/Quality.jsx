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
            The certificate covers the manufacture and supply of pressed and precision machined
            components for automotive and engineering applications.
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
              Current Certificate Details
            </h3>
            <p className="quality-detail-text">
              Success Engineering Enterprises was initially certified on 25 January 2019. The supplied
              certificate is valid from 25 January 2026 through 24 January 2027.
            </p>

            <div className="quality-stages-list">
              <div className="quality-stage-item">
                <div className="stage-num">01</div>
                <div>
                  <h4 className="stage-title">Certified Standard</h4>
                  <p className="stage-desc">
                    ISO 9001:2015 quality management system, certified by UCAS India Private Limited.
                  </p>
                </div>
              </div>

              <div className="quality-stage-item">
                <div className="stage-num">02</div>
                <div>
                  <h4 className="stage-title">Certified Scope</h4>
                  <p className="stage-desc">
                    Manufacture and supply of pressed and precision machined components for automotive
                    and engineering applications.
                  </p>
                </div>
              </div>

              <div className="quality-stage-item">
                <div className="stage-num">03</div>
                <div>
                  <h4 className="stage-title">Certificate Validity</h4>
                  <p className="stage-desc">
                    The supplied certificate is valid until 24 January 2027, subject to periodic audits.
                  </p>
                </div>
              </div>
            </div>

            <div className="quality-action-row">
              <a
                className="btn btn-primary"
                href={`${import.meta.env.BASE_URL}Documents/ISO-9001-2015-Certificate.pdf`}
                download="Success-Engineering-ISO-9001-2015-Certificate.pdf"
              >
                Download ISO 9001:2015 Certificate
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
