
import { useState, useEffect, useRef } from "react";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaBars,
  FaTimes,
} from "react-icons/fa";

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "achievements", label: "Achievements" },
    { id: "contact", label: "Contact" },
  ];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [activeSection, setActiveSection] = useState(
    window.location.hash.slice(1) || "home"
  );

  const targetSection = useRef(null);
  const scrollTimer = useRef(null);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleNavClick = (sectionId) => {
    targetSection.current = sectionId;

    setActiveSection(sectionId);
    closeMenu();

    clearTimeout(scrollTimer.current);

    scrollTimer.current = setTimeout(() => {
      targetSection.current = null;
    }, 200);
  };

  useEffect(() => {
    const updateActiveSection = () => {
      const navbar = document.querySelector(".navbar");
      const offset = (navbar?.offsetHeight || 72) + 30;

      let currentSection = "home";

      navLinks.forEach(({ id }) => {
        const section = document.getElementById(id);

        if (
          section &&
          section.getBoundingClientRect().top <= offset
        ) {
          currentSection = id;
        }
      });

      const isBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5;

      if (isBottom && window.scrollY > 0) {
        currentSection = "contact";
      }

      setActiveSection(currentSection);
    };

    const handleScroll = () => {
      if (targetSection.current) {
        clearTimeout(scrollTimer.current);

        scrollTimer.current = setTimeout(() => {
          targetSection.current = null;
          updateActiveSection();
        }, 200);

        return;
      }

      updateActiveSection();
    };

    const handleManualScroll = () => {
      targetSection.current = null;
      clearTimeout(scrollTimer.current);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    window.addEventListener("wheel", handleManualScroll, {
      passive: true,
    });

    window.addEventListener("touchstart", handleManualScroll, {
      passive: true,
    });

    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("wheel", handleManualScroll);
      window.removeEventListener(
        "touchstart",
        handleManualScroll
      );

      clearTimeout(scrollTimer.current);
    };
  }, []);

  return (
    <header className="navbar">
      <div className="container navbar-container">
        {/* Logo / Brand */}
        <a
          href="#home"
          className="navbar-brand"
          onClick={() => handleNavClick("home")}
        >
          <span className="logo">AK</span>

          <span className="brand-info">
            <span className="brand-name">
              Ajeeth Kumar S
            </span>

            <span className="brand-role">
              React.js / Frontend Developer
            </span>
          </span>
        </a>

        {/* Navigation */}
        <nav
          id="main-navigation"
          className={`nav-menu ${isMenuOpen ? "active" : ""}`}
          aria-label="Main navigation"
        >
          {navLinks.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? "active" : ""}
              aria-current={
                activeSection === id ? "location" : undefined
              }
              onClick={() => handleNavClick(id)}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Social Links */}
        <div className="nav-socials">
          <a
            href="https://github.com/ak-ajeeth2"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <FaGithub aria-hidden="true" />
          </a>

          <a
            href="https://www.linkedin.com/in/ajeeth-kumar-968492196/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <FaLinkedin aria-hidden="true" />
          </a>

          <a
            href="mailto:ajeethkumar15ee002@gmail.com"
            aria-label="Email"
            title="Email"
          >
            <FaEnvelope aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={
            isMenuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
        >
          {isMenuOpen ? (
            <FaTimes aria-hidden="true" />
          ) : (
            <FaBars aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
