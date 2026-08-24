import { useState } from "react";

const achievements = [
  {
    number: "01",
    category: "ACADEMIC",
    title: "MBA · FINANCE",
    description:
      "Continuing academic development in finance and business through postgraduate study.",
  },
  {
    number: "02",
    category: "EDUCATION",
    title: "TEACHING EXPERIENCE",
    description:
      "Practical experience explaining accounting and business concepts to students.",
  },
  {
    number: "03",
    category: "RESEARCH",
    title: "RESEARCH & PROJECTS",
    description:
      "Academic and practical research work developed through commerce, business, and finance-focused study.",
  },
  {
    number: "04",
    category: "PRACTICE",
    title: "OPERATIONS",
    description:
      "Hands-on experience involving inventory verification, accuracy, process discipline, and operational work.",
  },
];

export default function Achievements() {
  const [active, setActive] = useState(0);

  const item = achievements[active];

  return (
    <section
      id="achievements"
      className="achievements-section"
      aria-labelledby="achievements-title"
    >
      <div className="achievements-inner">
        <div className="section-kicker">
          <span>06</span>
          <span>ACHIEVEMENTS</span>
        </div>

        <div className="achievements-heading">
          <div>
            <p className="achievements-eyebrow">
              MILESTONES & PROOF OF WORK
            </p>

            <h2 id="achievements-title">
              What has
              <br />
              <em>moved me forward.</em>
            </h2>
          </div>

          <p>
            Milestones are not only awards. They are
            also the experiences, responsibilities,
            and decisions that have contributed to
            the person I am becoming.
          </p>
        </div>

        <div className="achievements-layout">
          <div className="achievements-list">
            {achievements.map((achievement, index) => (
              <button
                key={achievement.number}
                type="button"
                className={
                  active === index
                    ? "achievement-row active"
                    : "achievement-row"
                }
                onClick={() => setActive(index)}
              >
                <span>{achievement.number}</span>

                <div>
                  <small>{achievement.category}</small>
                  <strong>{achievement.title}</strong>
                </div>

                <b>↗</b>
              </button>
            ))}
          </div>

          <div className="achievement-display">
            <div className="achievement-display-number">
              {item.number} /{" "}
              {String(achievements.length).padStart(2, "0")}
            </div>

            <div className="achievement-display-ring">
              <span />
              <span />
              <span />
            </div>

            <div className="achievement-display-content">
              <small>{item.category}</small>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}