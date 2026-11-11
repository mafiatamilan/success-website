import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function QuotePopup({ open, onClose }) {
  const navigate = useNavigate();
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    window.setTimeout(() => {
      setStatus("sent");
      navigate("/thankyou");
    }, 800);
  };

  return (
    <div
      className="popup-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      <div className="popup-container" onClick={(e) => e.stopPropagation()}>
        <button
          className="popup-close"
          onClick={onClose}
          aria-label="Close dialog"
        >
          ×
        </button>

        <div className="popup-header">
          <span className="popup-badge">FAST ENGINEERING REVIEW</span>
          <h2 className="popup-title" id="quote-modal-title">
            Request Part & Project Quotation
          </h2>
          <p className="popup-subtitle">
            Provide your component specifications or batch quantities. Our manufacturing team
            will review your technical requirements and contact you within 24 hours.
          </p>
        </div>

        <form className="popup-form" onSubmit={handleSubmit}>
          <div className="popup-field-group">
            <label htmlFor="quote-name" className="popup-label">
              Full Name or Company <span className="req">*</span>
            </label>
            <input
              id="quote-name"
              type="text"
              name="name"
              placeholder="e.g. Anand Kumar (Sundaram Fasteners)"
              className="popup-input"
              required
            />
          </div>

          <div className="popup-row-2">
            <div className="popup-field-group">
              <label htmlFor="quote-email" className="popup-label">
                Official Email Address <span className="req">*</span>
              </label>
              <input
                id="quote-email"
                type="email"
                name="email"
                placeholder="name@company.com"
                className="popup-input"
                required
              />
            </div>

            <div className="popup-field-group">
              <label htmlFor="quote-mobile" className="popup-label">
                Phone / WhatsApp <span className="req">*</span>
              </label>
              <input
                id="quote-mobile"
                type="tel"
                name="mobile"
                placeholder="+91 98765 43210"
                className="popup-input"
                required
              />
            </div>
          </div>

          <div className="popup-field-group">
            <label htmlFor="quote-service" className="popup-label">
              Primary Capability Required
            </label>
            <select id="quote-service" name="service" className="popup-select">
              <option value="fabrication">Custom Sheet Metal Fabrication</option>
              <option value="cnc-bending">CNC Press Brake & Bending</option>
              <option value="welding">Welded Structural Assemblies</option>
              <option value="tooling">Tooling & Stamping Die Design</option>
              <option value="punching">Punching, Shearing & Machine Tools</option>
              <option value="other">Complete Contract Manufacturing</option>
            </select>
          </div>

          <div className="popup-field-group">
            <label htmlFor="quote-details" className="popup-label">
              Scope, Material & Estimated Quantity
            </label>
            <textarea
              id="quote-details"
              name="details"
              rows={3}
              placeholder="e.g. 500 units SS 304 bracket, 3mm thickness, CAD drawing available."
              className="popup-textarea"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary popup-submit-btn"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Submitting Specification…" : "Submit Quotation Request"}
          </button>

          <div className="popup-footer-note">
            <span>Or contact our engineering desk directly at </span>
            <a href="tel:+917871642053" className="popup-phone-link">
              +91 7871642053
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
