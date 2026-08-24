const contactLinks = [
  {
    number: "01",
    label: "EMAIL",
    value: "souravchouhan.in@gmail.com",
    href: "mailto:souravchouhan.in@gmail.com",
  },
  {
    number: "02",
    label: "GITHUB",
    value: "the-souravchouhan",
    href: "https://github.com/the-souravchouhan",
  },
  {
    number: "03",
    label: "LINKEDIN",
    value: "Sourav Chouhan",
    href: "#",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="contact-inner">
        <div className="section-kicker">
          <span>09</span>
          <span>CONTACT</span>
        </div>

        <div className="contact-main">
          <div className="contact-heading">
            <p className="contact-eyebrow">
              HAVE AN IDEA?
            </p>

            <h2 id="contact-title">
              Let's make
              <br />
              something
              <br />
              <em>meaningful.</em>
            </h2>
          </div>

          <div className="contact-copy">
            <p>
              Whether you want to discuss an opportunity,
              collaborate on a project, or simply start a
              conversation, my inbox is open.
            </p>

            <a
              href="mailto:souravchouhan.in@gmail.com"
              className="contact-primary"
            >
              <span>
                SOURAVCHOUHAN.IN@GMAIL.COM
              </span>

              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="contact-links">
          {contactLinks.map((link) => (
            <a
              key={link.number}
              href={link.href}
              target={
                link.href.startsWith("http")
                  ? "_blank"
                  : undefined
              }
              rel={
                link.href.startsWith("http")
                  ? "noreferrer"
                  : undefined
              }
              className="contact-link"
            >
              <span>{link.number}</span>

              <div>
                <small>{link.label}</small>
                <strong>{link.value}</strong>
              </div>

              <b aria-hidden="true">↗</b>
            </a>
          ))}
        </div>

        <footer className="site-footer">
          <span>
            © {new Date().getFullYear()} SOURAV CHOUHAN
          </span>

          <span>
            BUILT WITH CURIOSITY
          </span>

          <button
            type="button"
            className="back-to-top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
          >
            BACK TO TOP ↑
          </button>
        </footer>
      </div>
    </section>
  );
}