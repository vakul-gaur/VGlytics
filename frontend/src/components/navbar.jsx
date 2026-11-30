
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX, FiArrowRight } from "react-icons/fi";

import "./Navbar.css";

const navLinks = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#features", label: "Features" },
  { href: "#data-sources", label: "Data Sources" },
  { href: "#before-after", label: "Why VGlytics" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15);

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => {
    setOpen(false);
  };

  return (
    <header className={`v-nav-root ${scrolled ? "v-nav-scrolled" : ""}`}>
      <div className="v-nav-container">
        <Link
          to="/"
          className="v-nav-brand"
          onClick={handleLinkClick}
        >
          <img
            src="/Logo.png"
            alt="VGlytics"
            className="v-brand-logo"
          />
        </Link>

        <nav className="v-nav-links">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={`/${link.href}`}
              className="v-nav-item"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="v-nav-actions">
          <Link to="/demo" className="v-nav-cta">
            <span>Try Demo</span>
            <FiArrowRight size={14} />
          </Link>
        </div>

        <button
          className="v-nav-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>

      {open && (
        <div className="v-nav-mobile">
          <div className="v-nav-mobile-links">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={`/${link.href}`}
                className="v-mobile-item"
                onClick={handleLinkClick}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="v-nav-mobile-footer">
            <Link
              to="/demo"
              className="v-nav-cta v-mobile-cta"
              onClick={handleLinkClick}
            >
              <span>Try Demo</span>
              <FiArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;