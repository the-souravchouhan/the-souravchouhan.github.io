import { useEffect, useState } from "react";

const sections = [
  "about",
  "journey",
  "experience",
  "skills",
  "work",
  "achievements",
  "gallery",
  "resume",
  "contact",
];

export default function SectionIndicator() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const elements = sections
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio,
          );

        const current = visible[0];

        if (!current) return;

        const index = sections.indexOf(
          current.target.id,
        );

        if (index !== -1) {
          setActive(index);
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: [0.1, 0.3, 0.5],
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="section-indicator">
      <span>
        {String(active + 1).padStart(2, "0")}
      </span>

      <span className="section-indicator-divider">
        /
      </span>

      <span>
        {String(sections.length).padStart(2, "0")}
      </span>
    </div>
  );
}