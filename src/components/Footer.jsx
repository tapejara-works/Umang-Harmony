import { Link } from "react-router-dom";
import Logo from "./Logo";
import "./Footer.css";

export default function Footer({ siteInfo }) {
  const footer = siteInfo?.footer ?? {};

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p className="footer-name">Umang Harmony Welfare Society</p>
          <p className="footer-tagline">Strengthening women, transforming futures</p>
        </div>
        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/leadership">Leadership</Link>
          <Link to="/impact-stories">Impact Stories</Link>
          <Link to="/highlights">Highlights</Link>
          <Link to="/get-involved">Get Involved</Link>
        </div>
        <div className="footer-contact">
          <h3>Contact</h3>
          {footer.address && <p>{footer.address}</p>}
          {footer.email && (
            <a href={`mailto:${footer.email}`}>{footer.email}</a>
          )}
          {footer.phone && (
            <a href={`tel:${footer.phone.replace(/[^\d+]/g, "")}`}>
              {footer.phone}
            </a>
          )}
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>
            &copy; {new Date().getFullYear()} Umang Harmony Welfare Society. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
