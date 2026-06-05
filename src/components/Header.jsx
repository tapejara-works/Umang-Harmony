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

  // Theme Toggle state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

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
                      className={
                        location.pathname === "/about" || location.pathname === "/leadership"
                          ? "nav-link nav-link--active dropdown-toggle"
                          : "nav-link dropdown-toggle"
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
                      <Link to="/leadership" className="dropdown-item" onClick={() => setIsDropdownOpen(false)}>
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
          {/* Mobile Theme Toggle Button */}
          <button 
            type="button" 
            className="btn-theme-mobile" 
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
          >
            {theme === "light" ? "🌙 Dark Theme" : "☀️ Light Theme"}
          </button>
        </div>

        <div className="header-actions-group">
          {/* Desktop Theme Toggle Button */}
          <button 
            type="button" 
            className="theme-toggle-btn" 
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
          >
            {theme === "light" ? (
              <svg viewBox="0 0 24 24" className="theme-toggle-icon" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="theme-toggle-icon" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            )}
          </button>

          <Link to="/get-involved#partner" className="btn-partner">
            Partner With Us
          </Link>
        </div>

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

