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
              Ask about precision sheet metal and automobile parts, tooling and fixtures, industrial
              welding and fabrication, or oilfield parts supplied for export.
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
              <span className="cta-spec-val">2002</span>
              <span className="cta-spec-lbl">Founded in May</span>
            </div>
            <div className="cta-spec-item">
              <span className="cta-spec-val">ISO</span>
              <span className="cta-spec-lbl">9001:2015 Certified</span>
            </div>
            <div className="cta-spec-item">
              <span className="cta-spec-val">Export</span>
              <span className="cta-spec-lbl">Oilfield Parts Supply</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
