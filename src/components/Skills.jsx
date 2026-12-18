
import {
  FaCode,
  FaLayerGroup,
  FaPlug,
  FaBug,
  FaRocket,
  FaTools,
} from "react-icons/fa";

function Skills() {
  const skillGroups = [
    {
      title: "Frontend Development",
      icon: FaCode,
      description:
        "Core technologies for building modern and responsive web applications.",
      skills: [
        "React.js",
        "JavaScript (ES6+)",
        "TypeScript",
        "HTML5",
        "CSS3",
        "Bootstrap",
        "React Hooks",
        "React Router",
        "Responsive Design",
      ],
    },
    {
      title: "State Management",
      icon: FaLayerGroup,
      description:
        "Predictable state management and scalable frontend architecture.",
      skills: [
        "Redux",
        "Redux Toolkit",
        "Redux Forms",
        "Context API",
      ],
    },
    {
      title: "API & Integration",
      icon: FaPlug,
      description:
        "Integrating backend services and third-party APIs into web applications.",
      skills: [
        "REST APIs",
        "Google Maps API",
        "Firebase Cloud Messaging",
        "Postman",
      ],
    },
    {
      title: "Testing & Debugging",
      icon: FaBug,
      description:
        "Ensuring application reliability, functionality and compatibility.",
      skills: [
        "Jest",
        "React Testing Library",
        "Browser DevTools",
        "Cross-Browser Compatibility",
      ],
    },
    {
      title: "Build & Performance",
      icon: FaRocket,
      description:
        "Build tools and techniques for optimized frontend applications.",
      skills: [
        "Vite",
        "Webpack",
        "Babel",
        "Gulp",
        "Code Splitting",
        "Lazy Loading",
        "Memoization",
        "Performance Optimization",
      ],
    },
    {
      title: "Tools & Engineering Practices",
      icon: FaTools,
      description:
        "Development tools and practices for scalable and maintainable applications.",
      skills: [
        "Git",
        "GitHub",
        "GitLab",
        "Docker",
        "VS Code",
        "Jira",
        "Agile / Scrum",
        "Code Reviews",
        "Reusable Components",
        "Component-Based Architecture",
        "Agile / Scrum",
        "Jira",
        "Code Reviews",
        "Production Deployment",
      ],
    },
  ];

  const coreSkills = [
    "React.js",
    "JavaScript",
    "TypeScript",
    "Redux",
    "React Hooks",
    "REST APIs",
  ];

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        {/* Section Heading */}
        <div className="section-heading">
          <p className="section-label">SKILLS</p>

          <h2>Technologies I work with</h2>

          <p>
            A combination of frontend technologies, development tools and
            engineering practices I use to build scalable and reliable web
            applications.
          </p>
        </div>

        {/* Core Skills */}
        <div className="core-skills">
          <p className="core-skills-label">CORE EXPERTISE</p>

          <div className="core-skills-list">
            {coreSkills.map((skill) => (
              <span key={skill} className="core-skill">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Skill Groups */}
        <div className="skills-grid">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
            <article className="skill-card" key={group.title}>
              <div className="skill-card-header">
                <div className="skill-card-number">
                    <Icon aria-hidden="true" />
                </div>

                <h3>{group.title}</h3>
              </div>

              <p className="skill-card-description">
                {group.description}
              </p>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
