
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt,
  FaReact,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        {/* Footer Information */}
        <div className="footer-info">
          <a href="#home" className="footer-brand">
            <span className="footer-logo">AK</span>

            <span>
              <strong>Ajeeth Kumar S</strong>
              <small>React.js / Frontend Developer</small>
            </span>
          </a>

          <p>
            Building responsive, scalable and high-performance web
            applications with React.js and modern frontend technologies.
          </p>
        </div>

        {/* Social Links */}
        <div className="footer-links">
          <a
            href="https://github.com/ak-ajeeth2"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub aria-hidden="true" />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/ajeeth-kumar-968492196/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin aria-hidden="true" />
            LinkedIn
          </a>

          <a href="mailto:ajeethkumar15ee002@gmail.com">
            <FaEnvelope aria-hidden="true" />
            Email
          </a>

          <a href="tel:+917200695913">
            <FaPhoneAlt aria-hidden="true" />
            Phone
          </a>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container footer-bottom-container">
          <p>
            © {new Date().getFullYear()} Ajeeth Kumar S.
            All rights reserved.
          </p>

          <span className="footer-built">
            <FaReact aria-hidden="true" />
            Built with React.js
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
