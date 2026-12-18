
import {
  FaPhoneAlt,
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaArrowRight,
  FaExternalLinkAlt,
  FaCheckCircle,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        {/* Section Heading */}
        <div className="section-heading contact-heading">
          <p className="section-label">CONTACT</p>

          <h2>Let's connect</h2>

          <p>
            Open to React.js and frontend development opportunities,
            professional collaborations and new challenges.
          </p>
        </div>

        {/* Contact Content */}
        <div className="contact-content">
          <div className="contact-card">
            {/* Card Header */}
            <div className="contact-card-header">
              <div>
                <span className="contact-status">
                  <span></span>
                  Open to Opportunities
                </span>

                <h3>Get in touch</h3>
              </div>

              <div className="contact-card-mark">AK</div>
            </div>

            <p className="contact-intro">
              I'm actively looking for React.js and Senior Frontend
              Developer opportunities. Feel free to contact me to
              discuss suitable roles or professional collaborations.
            </p>

            {/* Contact Links */}
            <div className="contact-links">
              {/* Phone */}
              <a href="tel:+917200695913" className="contact-link">
                <span className="contact-icon">
                  <FaPhoneAlt aria-hidden="true" />
                </span>

                <span className="contact-link-content">
                  <strong>Phone</strong>
                  <small>+91 72006 95913</small>
                </span>

                <span className="contact-arrow">
                  <FaArrowRight aria-hidden="true" />
                </span>
              </a>

              {/* Email */}
              <a
                href="mailto:ajeethkumar15ee002@gmail.com"
                className="contact-link"
              >
                <span className="contact-icon">
                  <FaEnvelope aria-hidden="true" />
                </span>

                <span className="contact-link-content">
                  <strong>Email</strong>
                  <small>ajeethkumar15ee002@gmail.com</small>
                </span>

                <span className="contact-arrow">
                  <FaArrowRight aria-hidden="true" />
                </span>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/ajeeth-kumar-968492196/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <span className="contact-icon">
                  <FaLinkedin aria-hidden="true" />
                </span>

                <span className="contact-link-content">
                  <strong>LinkedIn</strong>
                  <small>Connect with me on LinkedIn</small>
                </span>

                <span className="contact-arrow">
                  <FaExternalLinkAlt aria-hidden="true" />
                </span>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/ak-ajeeth2"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <span className="contact-icon">
                  <FaGithub aria-hidden="true" />
                </span>

                <span className="contact-link-content">
                  <strong>GitHub</strong>
                  <small>View my GitHub profile</small>
                </span>

                <span className="contact-arrow">
                  <FaExternalLinkAlt aria-hidden="true" />
                </span>
              </a>
            </div>

            {/* Availability */}
            <div className="contact-availability">
              <div className="availability-icon">
                <FaCheckCircle aria-hidden="true" />
              </div>

              <div>
                <strong>Immediate Joiner</strong>

                <span>
                  Available for React.js and Senior Frontend Developer roles
                </span>
              </div>
            </div>

            {/* Preferred Locations */}
            <div className="contact-location">
              <div className="contact-location-icon">
                <FaMapMarkerAlt aria-hidden="true" />
              </div>

              <div className="contact-location-info">
                <strong>Preferred Locations</strong>

                <span>
                  Chennai · Coimbatore · Bangalore · Remote
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
