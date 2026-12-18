import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        {/* Left Content */}
        <div className="hero-content">
          <p className="hero-greeting">Hello, I'm</p>

          <h1>
            Ajeeth Kumar <span>S</span>
          </h1>

          <h2>React.js / Frontend Developer</h2>

          <p className="hero-role">
            Senior Software Engineer <span>•</span> 4.5+ Years Experience
          </p>

          <p className="hero-description">
            I specialize in building scalable, responsive and
            high-performance web applications using React.js,
            JavaScript, TypeScript and Redux, with experience
            in frontend architecture, REST API integration and
            performance optimization.
          </p>

          {/* Availability and Location */}
          <div className="hero-availability">
            <span className="hero-availability-status">
              Immediate Joiner
            </span>

            <span className="hero-locations">
              <FaMapMarkerAlt aria-hidden="true" />
              Chennai · Coimbatore · Bangalore · Remote
            </span>
          </div>

          {/* Buttons */}
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Projects →
            </a>

            <a
              href={`${import.meta.env.BASE_URL}Ajeethkumar_ReactJS.pdf`}
              className="btn btn-secondary"
              download
            >
              Download Resume ↓
            </a>
          </div>

          {/* Social Links */}
          <div className="hero-socials">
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
          </div>
        </div>

        {/* Right Profile */}
        <div className="hero-profile">
          <div className="hero-profile-glow"></div>

          <div className="hero-profile-ring">
            <img
              src={`${import.meta.env.BASE_URL}ajeeth_Noborder.png`}
              alt="Ajeeth Kumar S - React.js Frontend Developer"
              className="hero-profile-image"
            />
          </div>

          <div className="hero-profile-badge">
            <span className="hero-profile-status"></span>
            Open to Opportunities
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
