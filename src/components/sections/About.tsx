import { personal } from "../../data/personal";

export default function About() {
  return (
    <section
      id="about"
      className="about-section"
      aria-labelledby="about-title"
    >
      <div className="about-inner">
        <div className="section-kicker">
          <span>01</span>
          <span>ABOUT</span>
        </div>

        <div className="about-grid">
          <div className="about-heading">
            <p className="about-eyebrow">
              A PRACTICAL JOURNEY
            </p>

            <h2 id="about-title">
              Learning by
              <br />
              <em>doing.</em>
            </h2>
          </div>

          <div className="about-copy">
            <p className="about-lead">
              I am an MBA Finance candidate with a
              B.Com in Foreign Trade and practical
              experience across education, inventory
              auditing, customer service, and business
              operations.
            </p>

            <p>
              My professional journey has taken me
              through very different working
              environments. Each one has taught me
              something different about accuracy,
              communication, responsibility, and
              problem-solving.
            </p>

            <p>
              From verifying hundreds of inventory
              locations in a day to explaining
              accounting concepts to senior-secondary
              students, I have learned to work with
              both data and people.
            </p>

            <div className="about-facts">
              <div>
                <span>EDUCATION</span>
                <strong>
                  MBA · Finance
                </strong>
              </div>

              <div>
                <span>DEGREE</span>
                <strong>
                  B.Com · Foreign Trade
                </strong>
              </div>

              <div>
                <span>BASED IN</span>
                <strong>
                  Dewas, Madhya Pradesh
                </strong>
              </div>
            </div>

            <a
              className="text-link"
              href={`mailto:${personal.email}`}
            >
              <span>LET'S CONNECT</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="about-story">
          <div className="about-story-label">
            <span>THE STORY</span>
          </div>

          <div className="about-story-content">
            <p className="story-large">
              Curiosity came before the career plan.
            </p>

            <p>
              Long before finance became the direction
              of my education, I was interested in
              understanding how things worked. During
              school I experimented with small
              electrical projects, including building
              an improvised heater and working with
              friends on an electric bell.
            </p>

            <p>
              That curiosity gradually became a habit:
              when I do not know something, I try to
              understand it. That approach followed me
              into commerce, research projects,
              professional work, teaching, and now
              finance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}