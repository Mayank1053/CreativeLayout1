/**
 * Footer — site-wide footer.
 */
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand column */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <img
                src="/logo.png"
                alt="Creative Layout"
                className="footer__logo-img"
              />
              <span className="footer__logo-text">Creative Layout</span>
            </Link>
            <p className="footer__tagline">
              Crafting timeless spaces through thoughtful design and meticulous
              construction.
            </p>
            <p className="footer__director">
              <span className="footer__director-label">Head Architect</span>
              Ar. Prashant Ambilkar
            </p>
          </div>

          {/* Navigation */}
          <div className="footer__col">
            <h4 className="footer__heading">Navigate</h4>
            <Link to="/" className="footer__link">
              Home
            </Link>
            <Link to="/projects" className="footer__link">
              Projects
            </Link>
            <Link to="/process" className="footer__link">
              Our Process
            </Link>
            <Link to="/contact" className="footer__link">
              Contact
            </Link>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__heading">Contact</h4>
            <p className="footer__text">
              <a href="mailto:ar.prashant01@gmail.com">
                ar.prashant01@gmail.com
              </a>
            </p>
            <p className="footer__text">
              <a href="tel:+919479131777">+91 94791 31777</a>
            </p>
            <p className="footer__text">
              Shop No. Gb-08, Shopping Center
              <br />
              Indraprastha Phase-2, Raipura
              <br />
              Raipur, Chhattisgarh
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {year} Creative Layout. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
