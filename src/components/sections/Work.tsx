import { useState } from "react";
import { projects } from "../../data/projects";

type WorkItem = {
  number: string;
  title: string;
  category: string;
  description: string;
};

const workItems: WorkItem[] = projects.map(
  (project, index) => ({
    number: String(index + 1).padStart(2, "0"),
    title: project.title,
    category: project.technologies.join(" · "),
    description: project.description,
  }),
);

export default function Work() {
  const [active, setActive] = useState(0);

  const item = workItems[active];

  return (
    <section
      id="work"
      className="work-section"
      aria-labelledby="work-title"
    >
      <div className="work-inner">
        <div className="section-kicker">
          <span>05</span>
          <span>WORK</span>
        </div>

        <div className="work-heading">
          <div>
            <p className="work-eyebrow">
              SELECTED WORK
            </p>

            <h2 id="work-title">
              Things I've
              <br />
              <em>built &amp; explored.</em>
            </h2>
          </div>

          <p>
            Projects, research, and practical work
            that show how I approach problems and
            turn ideas into something useful.
          </p>
        </div>

        <div className="work-stage">
          <div className="work-project-list">
            {workItems.map((workItem, index) => (
              <button
                key={workItem.number}
                type="button"
                className={
                  active === index
                    ? "work-project active"
                    : "work-project"
                }
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
              >
                <span className="work-project-number">
                  {workItem.number}
                </span>

                <span className="work-project-info">
                  <strong>{workItem.title}</strong>
                  <small>{workItem.category}</small>
                </span>

                <span
                  className="work-project-arrow"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </button>
            ))}
          </div>

          <div className="work-preview">
            <div className="work-preview-grid" />

            <div className="work-preview-orbit">
              <span />
              <span />
              <span />
            </div>

            <div className="work-preview-content">
              <span>
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(workItems.length).padStart(2, "0")}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <small>{item.category}</small>
            </div>

            <div className="work-preview-corner">
              SELECTED
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}