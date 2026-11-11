export default function CtaSection({ onOpenQuote }) {
  return (
    <section className="cta-banner-section" aria-label="Project consultation">
      <div className="container">
        <div className="cta-banner-card">
          <div className="cta-banner-content">
            <span className="cta-badge">FAST ENGINEERING REVIEW</span>
            <h2 className="cta-banner-title">
              Tell us about your upcoming production specifications.
            </h2>
            <p className="cta-banner-desc">
              Whether you need prototype fabrication, high-volume CNC bending, or complete
              contract manufacturing: share your drawings (DXF, STEP, or PDF). Our engineering team
              delivers a feasibility assessment and quotation within 24 hours.
            </p>
            <div className="cta-banner-actions">
              <button
                type="button"
                className="btn btn-primary-light"
                onClick={onOpenQuote}
              >
                Request a Project Quote
              </button>
              <a
                href="tel:+917871642053"
                className="btn btn-outline-light"
              >
                Call +91 7871642053
              </a>
            </div>
          </div>
          <div className="cta-banner-specs">
            <div className="cta-spec-item">
              <span className="cta-spec-val">24h</span>
              <span className="cta-spec-lbl">Quote Turnaround</span>
            </div>
            <div className="cta-spec-item">
              <span className="cta-spec-val">±0.05mm</span>
              <span className="cta-spec-lbl">Precision Tolerance</span>
            </div>
            <div className="cta-spec-item">
              <span className="cta-spec-val">100%</span>
              <span className="cta-spec-lbl">Quality Inspected</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
