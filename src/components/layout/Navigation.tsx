import { useEffect, useState } from "react";

const sections = [
  { id: "about", label: "ABOUT" },
  { id: "journey", label: "JOURNEY" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "skills", label: "SKILLS" },
  { id: "work", label: "WORK" },
  { id: "achievements", label: "ACHIEVEMENTS" },
  { id: "gallery", label: "GALLERY" },
  { id: "resume", label: "RESUME" },
  { id: "contact", label: "CONTACT" },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const elements = sections
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio,
          );

        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: [0.05, 0.2, 0.4, 0.6],
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setMenuOpen(false);
  };

  return (
    <>
      <header className="navigation">
        <a
          className="brand"
          href="#top"
          aria-label="Back to top"
        >
          SC
        </a>

        <nav
          className="desktop-navigation"
          aria-label="Primary navigation"
        >
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              className={
                activeSection === section.id
                  ? "nav-link active"
                  : "nav-link"
              }
              onClick={() =>
                scrollToSection(section.id)
              }
            >
              {section.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className={
            menuOpen
              ? "mobile-menu-button open"
              : "mobile-menu-button"
          }
          aria-label={
            menuOpen
              ? "Close navigation"
              : "Open navigation"
          }
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </header>

      <div
        className={
          menuOpen
            ? "mobile-navigation open"
            : "mobile-navigation"
        }
      >
        <div className="mobile-navigation-inner">
          <p>SECTIONS</p>

          {sections.map((section, index) => (
            <button
              key={section.id}
              type="button"
              className={
                activeSection === section.id
                  ? "mobile-nav-link active"
                  : "mobile-nav-link"
              }
              onClick={() =>
                scrollToSection(section.id)
              }
            >
              <span>
                {String(index + 1).padStart(2, "0")}
              </span>

              {section.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}