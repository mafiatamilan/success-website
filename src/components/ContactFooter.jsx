import { asset } from "../assets";
export default function ContactFooter({ onOpenQuote }) {
  const scrollTo = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="footer-main-grid">
          {/* Column 1: Brand & Address */}
          <div className="footer-col brand-col">
            <div className="footer-logo-row">
              <img
                src={asset("success_logo.png")}
                alt=""
                className="footer-logo-img"
              />
              <span className="footer-brand-title">Success Engineering Enterprises</span>
            </div>

            <address className="footer-address">
              DP-S-67, SIDCO Industrial Estate <br />
              Kakkalur, Tiruvallur - 602 003 <br />
              Tamil Nadu, India
            </address>

            <div className="footer-accreditation-badges">
              <div className="footer-badge-pill">
                <span className="badge-dot" />
                <span>ISO 9001:2015 UCAS India</span>
              </div>
              <div className="footer-rating-pill">
                <span className="rating-stars">★★★★★</span>
                <span>5.0 / 5.0 Client Rating</span>
              </div>
            </div>
          </div>

          {/* Column 2: Capabilities */}
          <div className="footer-col">
            <h4 className="footer-col-title">Capabilities</h4>
            <ul className="footer-link-list">
              <li>
                <a href="#services" onClick={scrollTo("services")}>
                  Precision Sheet Metal Parts & Fabrication
                </a>
              </li>
              <li>
                <a href="#services" onClick={scrollTo("services")}>
                  CNC Turn Mill Operation
                </a>
              </li>
              <li>
                <a href="#services" onClick={scrollTo("services")}>
                  Automobile Parts Production
                </a>
              </li>
              <li>
                <a href="#services" onClick={scrollTo("services")}>
                  Precision Tool Development & Fixtures
                </a>
              </li>
              <li>
                <a href="#services" onClick={scrollTo("services")}>
                  Industrial Welding & Fabrication
                </a>
              </li>
              <li>
                <a href="#services" onClick={scrollTo("services")}>
                  Oilfield Parts Supply for Export
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="footer-col">
            <h4 className="footer-col-title">Company</h4>
            <ul className="footer-link-list">
              <li>
                <a href="#aboutus" onClick={scrollTo("aboutus")}>
                  About Our Facility
                </a>
              </li>
              <li>
                <a href="#why-us" onClick={scrollTo("why-us")}>
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#quality" onClick={scrollTo("quality")}>
                  Quality Assurance Standards
                </a>
              </li>
              <li>
                <a href="#insights" onClick={scrollTo("insights")}>
                  Technical Insights
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={onOpenQuote}
                >
                  Request Fast Quotation
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Operations */}
          <div className="footer-col contact-col">
            <h4 className="footer-col-title">Direct Contact</h4>
            <ul className="footer-contact-list">
              <li>
                <span className="contact-label">Mobile & WhatsApp:</span>
                <a href="tel:+917871642053" className="contact-val">
                  +91 - 7871642053
                </a>
              </li>
              <li>
                <span className="contact-label">Local Enquiry:</span>
                <a
                  href="mailto:success.engineering@hotmail.com"
                  className="contact-val"
                >
                  success.engineering@hotmail.com
                </a>
              </li>
              <li>
                <span className="contact-label">Solutions Desk:</span>
                <a
                  href="mailto:solutions@successengineering.in"
                  className="contact-val"
                >
                  solutions@successengineering.in
                </a>
              </li>
              <li>
                <span className="contact-label">Facility Hours:</span>
                <span className="contact-val muted">
                  Mon – Sat: 8:00 AM – 6:30 PM IST
                </span>
              </li>
            </ul>

            <div className="footer-map-action">
              <a
                href="https://www.google.com/maps/place/SUCCESS+ENGINEERING+ENTERPRISES/@13.1268074,79.9387015,17z/data=!3m1!4b1!4m6!3m5!1s0x3a529027f3c24e8b:0x30514fe056f4b783!8m2!3d13.1268074!4d79.9412764!16s%2Fg%2F11vjy56789?entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noreferrer"
                className="footer-map-link"
              >
                <span>Locate Factory on Google Maps</span>
                <span aria-hidden="true"> ↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="footer-bottom-bar">
          <p className="footer-copy">
            © 2026 Success Engineering Enterprises. All rights reserved.
          </p>

          <ul className="footer-legal-links">
            <li>
              <a href="#quality" onClick={scrollTo("quality")}>
                Quality Policy
              </a>
            </li>
            <li>
              <a href="#aboutus" onClick={scrollTo("aboutus")}>
                Compliance
              </a>
            </li>
            <li>
              <a href="#contact" onClick={scrollTo("contact")}>
                Legal Notice & Impressum
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
