import { experience } from "../../data/experience";
import { useState } from "react";

export default function Experience() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="experience"
      className="experience-section"
      aria-labelledby="experience-title"
    >
      <div className="experience-inner">
        <div className="section-kicker">
          <span>03</span>
          <span>EXPERIENCE</span>
        </div>

        <div className="experience-heading">
          <div>
            <p className="experience-eyebrow">
              PROFESSIONAL PRACTICE
            </p>

            <h2 id="experience-title">
              Work that
              <br />
              <em>shaped me.</em>
            </h2>
          </div>

          <p>
            A record of the environments, responsibilities,
            and practical problems that have shaped the way
            I work.
          </p>
        </div>

        {experience.length === 0 ? (
          <div className="experience-empty">
            <span>03 / EXPERIENCE</span>

            <h3>
              The work history is being
              <br />
              prepared.
            </h3>

            <p>
              Verified roles, organizations, dates, and
              responsibilities will appear here once the
              source information is connected to the
              portfolio.
            </p>
          </div>
        ) : (
          <div className="experience-layout">
            <div className="experience-index">
              {experience.map((item, index) => (
                <button
                  key={`${item.organization}-${item.role}`}
                  type="button"
                  className={
                    activeIndex === index
                      ? "experience-index-item active"
                      : "experience-index-item"
                  }
                  onClick={() => setActiveIndex(index)}
                >
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <strong>{item.organization}</strong>
                </button>
              ))}
            </div>

            <div className="experience-detail">
              <div className="experience-detail-top">
                <span>
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>

                <span>
                  {experience[activeIndex].period}
                </span>
              </div>

              <h3>
                {experience[activeIndex].role}
              </h3>

              <p className="experience-organization">
                {experience[activeIndex].organization}
              </p>

              <p className="experience-description">
                {experience[activeIndex].description}
              </p>

              {experience[activeIndex].highlights &&
                experience[activeIndex].highlights!
                  .length > 0 && (
                  <ul className="experience-highlights">
                    {experience[
                      activeIndex
                    ].highlights!.map((highlight) => (
                      <li key={highlight}>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}