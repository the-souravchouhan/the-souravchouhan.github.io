import { useState } from "react";

const skillGroups = [
  {
    number: "01",
    title: "FINANCE",
    description:
      "A growing finance-focused toolkit developed through commerce education and MBA studies.",
    skills: [
      "Financial Accounting",
      "Financial Management",
      "Cost Accounting",
      "Management Accounting",
      "Business Finance",
    ],
  },
  {
    number: "02",
    title: "ANALYSIS",
    description:
      "Working with information, checking accuracy, identifying patterns, and turning details into useful conclusions.",
    skills: [
      "Data Verification",
      "Research",
      "Inventory Analysis",
      "Problem Solving",
      "Analytical Thinking",
    ],
  },
  {
    number: "03",
    title: "BUSINESS",
    description:
      "A practical understanding of commerce, operations, customers, and business processes.",
    skills: [
      "Business Operations",
      "Inventory Management",
      "Customer Support",
      "Foreign Trade",
      "Process Understanding",
    ],
  },
  {
    number: "04",
    title: "EDUCATION",
    description:
      "The ability to break down complex concepts and communicate them clearly.",
    skills: [
      "Teaching",
      "Accounting Education",
      "Concept Simplification",
      "Communication",
      "Presentation",
    ],
  },
  {
  number: "05",
  title: "DIGITAL",
  description:
    "Digital capabilities developed through research, online work, content, and hands-on technology projects.",
  skills: [
    "Digital Research",
    "Content",
    "Online Tools",
    "Web Development",
    "AI-Assisted Work",
  ],
},
];

export default function Skills() {
  const [active, setActive] = useState(0);

  const group = skillGroups[active];

  return (
    <section
      id="skills"
      className="skills-section"
      aria-labelledby="skills-title"
    >
      <div className="skills-inner">
        <div className="section-kicker">
          <span>04</span>
          <span>SKILLS</span>
        </div>

        <div className="skills-heading">
          <div>
            <p className="skills-eyebrow">
              CAPABILITIES
            </p>

            <h2 id="skills-title">
              More than
              <br />
              <em>a skill list.</em>
            </h2>
          </div>

          <p>
            A combination of analytical thinking,
            business understanding, communication,
            and continuous learning.
          </p>
        </div>

        <div className="skills-interface">
          <nav
            className="skills-nav"
            aria-label="Skill categories"
          >
            {skillGroups.map((item, index) => (
              <button
                key={item.number}
                type="button"
                className={
                  active === index
                    ? "skills-nav-item active"
                    : "skills-nav-item"
                }
                onClick={() => setActive(index)}
              >
                <span>{item.number}</span>

                <strong>{item.title}</strong>

                <span className="skills-arrow">
                  ↗
                </span>
              </button>
            ))}
          </nav>

          <div className="skills-detail">
            <div className="skills-detail-number">
              {group.number} / 05
            </div>

            <h3>{group.title}</h3>

            <p>{group.description}</p>

            <div className="skills-list">
              {group.skills.map((skill, index) => (
                <div
                  className="skill-item"
                  key={skill}
                >
                  <span>
                    {String(index + 1).padStart(
                      2,
                      "0",
                    )}
                  </span>

                  <strong>{skill}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}