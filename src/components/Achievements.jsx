
import {
  FaTrophy,
  FaTachometerAlt,
  FaGlobe,
  FaBriefcase,
} from "react-icons/fa";

function Achievements() {
  const achievements = [
    {
      icon: FaTrophy,
      title: "Best Performer Award",
      organization: "Rifluxyss Software Pvt. Ltd.",
      description:
        "Recognized twice with the Best Performer Award for professional contributions and performance in September 2022 and June 2023.",
      highlight: "Sep 2022 & Jun 2023",
    },
    {
      icon: FaTachometerAlt,
      title: "Performance Optimization",
      organization: "PalmAgent",
      description:
        "Contributed to frontend optimization that reduced initial application load time by approximately 10%.",
      highlight: "~10% Load Time Reduction",
    },
    {
      icon: FaGlobe,
      title: "250+ Websites Supported",
      organization: "PalmAgent",
      description:
        "Contributed to the development and maintenance of a real-estate property management and marketing platform supporting more than 250 websites.",
      highlight: "250+ Websites",
    },
    {
      icon: FaBriefcase,
      title: "Professional Experience",
      organization: "Frontend Development",
      description:
        "Delivered production frontend applications across AI-powered retail and real-estate platforms using React.js, JavaScript, TypeScript and Redux.",
      highlight: "4.5+ Years",
    },
  ];

  return (
    <section id="achievements" className="section achievements-section">
      <div className="container">
        {/* Section Heading */}
        <div className="section-heading">
          <p className="section-label">ACHIEVEMENTS</p>

          <h2>Highlights from my professional journey</h2>

          <p>
            Key accomplishments, professional recognition and measurable
            milestones from my frontend development experience.
          </p>
        </div>

        {/* Achievement Cards */}
        <div className="achievements-grid">
          {achievements.map((achievement) => {
            const Icon = achievement.icon;

            return (
              <article
                className="achievement-card"
                key={achievement.title}
              >
              <div className="achievement-card-top">
                <span className="achievement-number">
                    <Icon aria-hidden="true" />
                </span>

                <span className="achievement-highlight">
                  {achievement.highlight}
                </span>
              </div>

              <h3>{achievement.title}</h3>

              <p className="achievement-organization">
                {achievement.organization}
              </p>

              <p className="achievement-description">
                {achievement.description}
              </p>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
