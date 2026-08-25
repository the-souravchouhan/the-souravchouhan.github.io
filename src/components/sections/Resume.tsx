export default function Resume() {
  return (
    <section
      id="resume"
      className="resume-section"
      aria-labelledby="resume-title"
    >
      <div className="resume-inner">
        <div className="section-kicker">
          <span>08</span>
          <span>RESUME</span>
        </div>

        <div className="resume-layout">
          <div className="resume-heading">
            <p className="resume-eyebrow">
              PROFESSIONAL PROFILE
            </p>

            <h2 id="resume-title">
              The work,
              <br />
              <em>on paper.</em>
            </h2>
          </div>

          <div className="resume-copy">
            <p>
              A concise overview of my education,
              experience, skills, projects, and
              professional development.
            </p>

            <div className="resume-actions">
              <a
                href={`${import.meta.env.BASE_URL}documents/resume.pdf`}
                target="_self"
                className="resume-button primary"
              >
                <span>VIEW RESUME</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href={`${import.meta.env.BASE_URL}documents/resume.pdf`}
                download
                className="resume-button"
              >
                <span>DOWNLOAD PDF</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>

        <div className="resume-document">
          <div className="resume-document-header">
            <span>DOCUMENT</span>

            <span>
              SOURAV CHOUHAN · RESUME
            </span>

            <span>PDF</span>
          </div>

          <div className="resume-document-body">
            <div className="resume-document-mark">
              SC
            </div>

            <div>
              <span className="resume-document-label">
                CURRICULUM VITAE
              </span>

              <h3>
                Sourav
                <br />
                Chouhan
              </h3>

              <p>
                Education · Finance · Business ·
                Research
              </p>
            </div>

            <a
              href="/documents/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="resume-open"
            >
              OPEN PDF
              <span>↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}