import { journey } from "../../data/journey";
import { useReveal } from "../../hooks/useReveal";

const fallbackJourney = [
  {
    year: "01",
    title: "EARLY CURIOSITY",
    description:
      "An early curiosity about how things work led to experimentation, small electrical projects, and a habit of learning by doing.",
  },
  {
    year: "02",
    title: "COMMERCE",
    description:
      "A B.Com in Foreign Trade built a foundation in commerce, accounting, business, and practical commercial thinking.",
  },
  {
    year: "03",
    title: "PRACTICAL EXPERIENCE",
    description:
      "Professional environments developed practical skills in accuracy, responsibility, communication, customer service, and operations.",
  },
  {
    year: "04",
    title: "TEACHING",
    description:
      "Teaching accounting concepts strengthened the ability to break down complex ideas and communicate them clearly to students.",
  },
  {
    year: "05",
    title: "OPERATIONS",
    description:
      "Inventory verification and auditing work developed discipline in data accuracy, systematic checking, and large-scale operational tasks.",
  },
  {
    year: "06",
    title: "FINANCE",
    description:
      "The journey is now moving deeper into finance through an MBA focused on the field, building on the experience gained along the way.",
  },
];

export default function Journey() {
  const entries =
    journey.length > 0 ? journey : fallbackJourney;

  return (
    <section
      id="journey"
      className="journey-section"
      aria-labelledby="journey-title"
    >
      <div className="journey-inner">
        <div className="section-kicker">
          <span>02</span>
          <span>JOURNEY</span>
        </div>

        <div className="journey-intro">
          <div>
            <p className="journey-eyebrow">
              THE PATH
            </p>

            <h2 id="journey-title">
              A career built
              <br />
              <em>step by step.</em>
            </h2>
          </div>

          <p>
            Different experiences have contributed
            different skills. The journey is less a
            straight line and more a collection of
            lessons that continue to shape the work.
          </p>
        </div>

        <div className="journey-timeline">
          <div
            className="journey-line"
            aria-hidden="true"
          />

          {entries.map((entry, index) => (
            <JourneyItem
              key={`${entry.year}-${entry.title}`}
              entry={entry}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function JourneyItem({
  entry,
  index,
}: {
  entry: {
    year: string;
    title: string;
    description: string;
  };
  index: number;
}) {
  const { ref, visible } =
    useReveal<HTMLElement>();

  return (
    <article
      ref={ref}
      className={
        visible
          ? "journey-item journey-item-visible"
          : "journey-item"
      }
      style={{
        transitionDelay: `${index * 100}ms`,
      }}
    >
      <div className="journey-marker">
        <span>
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="journey-year">
        {entry.year}
      </div>

      <div className="journey-content">
        <h3>{entry.title}</h3>

        <p>{entry.description}</p>
      </div>
    </article>
  );
}