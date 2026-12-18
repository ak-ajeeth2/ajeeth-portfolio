
import {
  FaGithub,
  FaExternalLinkAlt,
  FaLock,
} from "react-icons/fa";

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      {/* Header */}
      <div className="project-card-header">
        <span className="project-category">
          {project.category}
        </span>

        {project.scale && (
          <span className="project-scale">
            {project.scale}
          </span>
        )}
      </div>

      {/* Project Title */}
      <h3>{project.title}</h3>

      <p className="project-company">
        {project.company}
      </p>

      {/* Description */}
      <p className="project-description">
        {project.description}
      </p>

      {/* Contributions */}
      <div className="project-contributions">
        <h4>
          {project.isPersonal
            ? "Key Features"
            : "Key Contributions"}
        </h4>

        <ul>
          {project.contributions.map((contribution) => (
            <li key={contribution}>
              <span className="project-check">✓</span>
              <span>{contribution}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Technologies */}
      <div className="project-technologies">
        <h4>Technologies</h4>

        <div className="project-tech-list">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="project-tech"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>

      {/* Project Footer */}
      {project.isPersonal ? (
        <div className="project-actions">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              <FaGithub aria-hidden="true" />
              GitHub
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link project-link-primary"
            >
              Live Demo
              <FaExternalLinkAlt aria-hidden="true" />
            </a>
          )}
        </div>
      ) : (
        <div className="project-private">
          <span>Professional Project</span>

          <span className="project-private-status">
            <FaLock aria-hidden="true" />
            Source code is private
          </span>
        </div>
      )}
    </article>
  );
}

function Projects() {
  const professionalProjects = [
    {
      title: "Vue.ai Platform",
      category: "Professional Project",
      company: "Mobius Knowledge Services Pvt. Ltd.",
      description:
        "AI-powered retail platform focused on product discovery, personalization and visual merchandising. Contributed to frontend development, reusable component architecture, state management and application performance.",
      contributions: [
        "Developed responsive and reusable React.js components.",
        "Implemented Redux-based state management and REST API integrations.",
        "Worked on code splitting, lazy loading and frontend performance optimization.",
        "Implemented Subresource Integrity (SRI) for third-party CSS and JavaScript resources.",
      ],
      technologies: [
        "React.js",
        "Redux",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Bootstrap",
        "REST APIs",
        "Webpack",
        "Docker",
      ],
    },
    {
      title: "PalmAgent",
      category: "Professional Project",
      company: "Rifluxyss Software Pvt. Ltd.",
      scale: "250+ Real-Estate Websites",
      description:
        "Real-estate property management and marketing platform supporting 250+ websites. Contributed to responsive UI development, reusable components, API integrations, maps, notifications and frontend performance.",
      contributions: [
        "Developed responsive and reusable components using React.js, TypeScript and Redux.",
        "Integrated Google Maps API for location-based functionality.",
        "Implemented Safari support and Firebase Cloud Messaging notifications.",
        "Developed a lead-generation calculator mobile application.",
        "Reduced initial application load time by approximately 10%.",
      ],
      technologies: [
        "React.js",
        "TypeScript",
        "Redux",
        "Redux Forms",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Google Maps API",
      ],
    },
  ];

  const personalProjects = [
    {
      title: "Employee Task Management",
      category: "Personal Project",
      company: "MERN Stack Application",
      isPersonal: true,
      description:
        "A full-stack task management application designed to manage employee tasks, track progress and provide role-based access.",
      contributions: [
        "Implemented JWT-based user authentication.",
        "Created protected routes and role-based access.",
        "Developed task creation, updating and deletion functionality.",
        "Integrated REST APIs and dashboard metrics.",
      ],
      technologies: [
        "React.js",
        "JavaScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
        "REST APIs",
      ],
      github: null,
      demo: null,
    },
    {
      title: "Personal Developer Portfolio",
      category: "Personal Project",
      company: "Frontend Application",
      isPersonal: true,
      description:
        "A responsive professional portfolio showcasing my frontend development experience, technical skills, projects and achievements.",
      contributions: [
        "Developed reusable React.js components.",
        "Implemented responsive layouts for desktop and mobile.",
        "Built smooth scrolling and active section navigation.",
        "Deployed the application using GitHub Pages.",
      ],
      technologies: [
        "React.js",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Vite",
        "React Icons",
        "GitHub Actions",
      ],
      github: "https://github.com/ak-ajeeth2/ajeeth-portfolio",
      demo: "https://ak-ajeeth2.github.io/ajeeth-portfolio/",
    },
  ];

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        {/* Professional Projects Heading */}
        <div className="section-heading">
          <p className="section-label">PROJECTS</p>

          <h2>Professional work</h2>

          <p>
            Selected professional projects that demonstrate my experience in
            React.js development, frontend architecture, API integration and
            performance optimization.
          </p>
        </div>

        {/* Professional Projects */}
        <div className="projects-grid">
          {professionalProjects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
            />
          ))}
              </div>

        {/* Personal Projects */}
        <div className="personal-projects">
          <div className="personal-projects-heading">
            <h3>Personal Projects</h3>

            <p>
              Independent projects demonstrating my practical development
              skills and knowledge of modern web technologies.
            </p>
              </div>

          <div className="projects-grid">
            {personalProjects.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
              />
                  ))}
                </div>
              </div>
      </div>
    </section>
  );
}

export default Projects;
