import { useEffect, useState } from "react";

const navigationItems = [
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
    const sections = navigationItems
      .map((item) => document.getElementById(item.id))
      .filter(
        (section): section is HTMLElement =>
          section !== null
      );

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio -
              a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(
            visibleSections[0].target.id
          );
        }
      },
      {
        root: null,
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0, 0.15, 0.3, 0.5],
      }
    );

    sections.forEach((section) =>
      observer.observe(section)
    );

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);

    if (!section) return;

    setMenuOpen(false);

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <header className="site-navigation">
      <div className="navigation-inner">
        <button
          type="button"
          className="navigation-logo"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          aria-label="Back to top"
        >
          SC
        </button>

        <nav
          className={
            menuOpen
              ? "navigation-links open"
              : "navigation-links"
          }
          aria-label="Main navigation"
        >
          {navigationItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={
                activeSection === item.id
                  ? "navigation-link active"
                  : "navigation-link"
              }
              onClick={() =>
                scrollToSection(item.id)
              }
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className={
            menuOpen
              ? "navigation-toggle open"
              : "navigation-toggle"
          }
          onClick={() =>
            setMenuOpen((current) => !current)
          }
          aria-label={
            menuOpen
              ? "Close navigation"
              : "Open navigation"
          }
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}