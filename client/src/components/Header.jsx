import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import "./Header.css";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About Us" },
  { to: "/impact-stories", label: "Impact Stories" },
  { to: "/highlights", label: "Highlights" },
  { to: "/get-involved", label: "Get Involved" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();

  // Close the menu when path changes
  useEffect(() => {
    setIsMenuOpen(false);
    setIsDropdownOpen(false);
  }, [location]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="header-logo" aria-label="Umang Harmony Home">
          <Logo />
          <span className="logo-text">UMANG HARMONY</span>
        </Link>
        
        <div className={`header-nav-container ${isMenuOpen ? "is-open" : ""}`}>
          <nav className="header-nav" aria-label="Main navigation">
            {navItems.map(({ to, label, end }) => {
              if (to === "/about") {
                return (
                  <div
                    key={to}
                    className="nav-item-dropdown"
                    onMouseEnter={() => setIsDropdownOpen(true)}
                    onMouseLeave={() => setIsDropdownOpen(false)}
                  >
                    <NavLink
                      to={to}
                      end={end}
                      className={({ isActive }) =>
                        isActive ? "nav-link nav-link--active dropdown-toggle" : "nav-link dropdown-toggle"
                      }
                      onClick={(e) => {
                        if (window.innerWidth <= 900) {
                          e.preventDefault();
                          setIsDropdownOpen(!isDropdownOpen);
                        }
                      }}
                    >
                      {label}
                      <svg viewBox="0 0 24 24" className="dropdown-arrow" aria-hidden="true">
                        <path d="M7 10l5 5 5-5" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                      </svg>
                    </NavLink>
                    <div className={`dropdown-menu ${isDropdownOpen ? "is-open" : ""}`}>
                      <Link to="/about" className="dropdown-item" onClick={() => setIsDropdownOpen(false)}>
                        Overview
                      </Link>
                      <Link to="/about#leadership" className="dropdown-item" onClick={() => setIsDropdownOpen(false)}>
                        Leadership
                      </Link>
                    </div>
                  </div>
                );
              }
              return (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    isActive ? "nav-link nav-link--active" : "nav-link"
                  }
                >
                  {label}
                </NavLink>
              );
            })}
          </nav>
          <Link to="/get-involved#partner" className="btn-partner-mobile">
            Partner With Us
          </Link>
        </div>

        <Link to="/get-involved#partner" className="btn-partner">
          Partner With Us
        </Link>

        <button
          type="button"
          className={`menu-toggle ${isMenuOpen ? "is-active" : ""}`}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      {isMenuOpen && (
        <div 
          className="menu-backdrop" 
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  );
}

