import { asset } from "../assets";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const NAV_LINKS = [
  { id: "aboutus", label: "About" },
  { id: "services", label: "Capabilities" },
  { id: "why-us", label: "Why Choose Us" },
  { id: "quality", label: "Quality Assurance" },
  { id: "insights", label: "Insights" },
  { id: "contact", label: "Contact" },
];

export default function Header({ onOpenQuote }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const headerHeight = headerRef.current?.offsetHeight || 80;
      setScrolled(window.scrollY > 16);

      let current = "";
      NAV_LINKS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && window.scrollY + headerHeight + 50 >= el.offsetTop) {
          current = id;
        }
      });
      setActive(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    closeMenu();
    const el = document.getElementById(id);
    if (!el) return;
    const headerHeight = headerRef.current?.offsetHeight || 80;
    const top = el.getBoundingClientRect().top + window.scrollY - headerHeight + 10;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const openQuote = () => {
    closeMenu();
    onOpenQuote();
  };

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`} ref={headerRef}>
      <div className="navbar-pill-container">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <img
            src={asset("success_logo.png")}
            alt="Success Engineering Enterprises Logo"
            className="navbar-brand-logo"
          />
          <div className="navbar-brand-text-group">
            <span className="navbar-brand-title">Success Engineering Enterprises</span>
            <span className="navbar-brand-sub">Press & Precision · ISO 9001:2015</span>
          </div>
        </Link>

        <nav className={`nav-menu${menuOpen ? " open" : ""}`} aria-label="Main navigation">
          <ul className="nav-list">
            {NAV_LINKS.map((link) => (
              <li key={link.id} className="nav-item">
                <a
                  href={`#${link.id}`}
                  className={`nav-link${active === link.id ? " active" : ""}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar-actions">
          <div className="nav-badge-lang" title="Standard language">
            <span>EN</span>
          </div>
          <button
            type="button"
            className="btn btn-primary nav-cta-pill"
            onClick={openQuote}
          >
            Request a Quote
          </button>
          <button
            type="button"
            className="menu-toggle-btn"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            <span className="menu-icon-bar" />
            <span className="menu-icon-bar" />
          </button>
        </div>
      </div>
    </header>
  );
}
