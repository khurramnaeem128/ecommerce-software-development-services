
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'

import { services } from '../data/services'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-top">

          {/* BRAND */}
          <div className="footer-brand">
            <Link to="/" className="brand">
              <span className="brand-icon">C</span>
              <span>
                Commerce<span className="brand-highlight">Craft</span>
              </span>
            </Link>

            <p>
              We create practical e-commerce solutions that help
              businesses build better digital experiences and grow
              with confidence.
            </p>

            <div className="footer-socials">
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 18V9.5H5.5V18h2.84ZM6.92 8.34a1.65 1.65 0 1 0 0-3.3 1.65 1.65 0 0 0 0 3.3ZM18.5 18v-4.66c0-2.5-1.33-3.67-3.1-3.67a2.68 2.68 0 0 0-2.4 1.32V9.5h-2.83V18H13v-4.2c0-1.1.2-2.17 1.58-2.17 1.36 0 1.38 1.27 1.38 2.24V18h2.54Z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
                  <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.7 2.05 3.17 1.56.1-.72.4-1.21.72-1.49-2.5-.28-5.13-1.25-5.13-5.55 0-1.23.44-2.17 1.16-2.98-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.13-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.31-2.64 5.26-5.15 5.54.41.36.77 1.04.77 2.1v3.11c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* EXPLORE */}
          <div className="footer-column">
            <h3>Explore</h3>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/projects">Case Studies</Link>
            <Link to="/technologies">Technologies</Link>
            <Link to="/courses">Our Courses</Link>
            <Link to="/contact">Contact</Link>
          </div>

          {/* SERVICES */}
          <div className="footer-column">
            <h3>Our Services</h3>

            {services.map((service) => (
              <Link to={service.path} key={service.id}>
                {service.title}
              </Link>
            ))}
          </div>

          {/* CONTACT */}
          <div className="footer-column footer-contact">
            <h3>Get in Touch</h3>

            <p>
              <Mail size={17} />
              hello@commercecraft.com
            </p>

            <p>
              <Phone size={17} />
              +44 0000 000000
            </p>

            <p>
              <MapPin size={17} />
              United Kingdom & Worldwide
            </p>

            <Link to="/contact" className="footer-contact-link">
              Start a Project <ArrowUpRight size={17} />
            </Link>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} CommerceCraft. All rights reserved.
          </p>

          <div>
            <Link to="/contact">Privacy Policy</Link>
            <Link to="/contact">Terms & Conditions</Link>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer
