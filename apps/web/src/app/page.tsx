
import Link from "next/link";

function HealthMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
        <path
          d="M12 3v18M3 12h18"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const audiences = [
  {
    icon: "♡",
    title: "Your health, in one place",
    description:
      "Keep your medical records, reports, medications and health history connected in one organised personal health space.",
    link: "Explore your health space",
  },
  {
    icon: "✳",
    title: "Care that connects family",
    description:
      "Coordinate care for the people who matter. Manage family health profiles with clear, controlled access and permissions.",
    link: "Discover family care",
  },
  {
    icon: "⌘",
    title: "A workspace for doctors",
    description:
      "Give healthcare professionals a clearer view of patient history, records and consultations in one clinical workspace.",
    link: "Explore the clinical workspace",
  },
];

const platformFeatures = [
  {
    icon: "▤",
    title: "A connected health timeline",
    description:
      "Bring important health events and records together across different stages of life.",
  },
  {
    icon: "⌁",
    title: "Medical documents, organised",
    description:
      "Keep reports and documents accessible, with extracted information subject to review.",
  },
  {
    icon: "✧",
    title: "AI-assisted understanding",
    description:
      "Make health information easier to understand with assistance grounded in available records.",
  },
  {
    icon: "♧",
    title: "Access with your permission",
    description:
      "Build healthcare relationships around clear permissions, privacy and accountability.",
  },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="container navbar">
          <Link href="/" className="brand" aria-label="Health home">
            <HealthMark />
            Health
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            <a href="#platform">Platform</a>
            <a href="#people">For everyone</a>
            <a href="#about">Our approach</a>
          </nav>

          <div className="nav-actions">
            <Link href="/auth/login" className="button button-secondary">
              Log in
            </Link>
            <Link href="/auth/register" className="button button-primary">
              Get started <ArrowIcon />
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                A more connected approach to healthcare
              </div>

              <h1>
                Your health.
                <br />
                Your people.
                <br />
                <span>One connected place.</span>
              </h1>

              <p className="hero-description">
                Your health journey deserves more than scattered reports and
                disconnected records. Health brings your medical history,
                family care and healthcare experience together.
              </p>

              <div className="hero-actions">
                <Link href="/auth/register" className="button button-primary">
                  Get started <ArrowIcon />
                </Link>
                <a href="#platform" className="button button-secondary">
                  Discover Health
                </a>
              </div>

              <p className="hero-note">
                Built around connected records, informed care and your privacy.
              </p>
            </div>

            <div className="hero-visual" aria-label="Illustrative Health dashboard">
              <div className="dashboard-preview">
                <div className="preview-top">
                  <div>
                    <div className="preview-greeting">
                      Your health overview
                    </div>
                    <div className="preview-subtitle">
                      A connected view of your health journey
                    </div>
                  </div>
                  <div className="preview-avatar">Y</div>
                </div>

                <div className="preview-section-title">
                  Your health space
                </div>

                <div className="preview-cards">
                  <div className="preview-card">
                    <div className="preview-card-label">Health records</div>
                    <div className="preview-card-value">Connected</div>
                    <div className="preview-card-detail">
                      Your personal history
                    </div>
                  </div>

                  <div className="preview-card">
                    <div className="preview-card-label">Medical documents</div>
                    <div className="preview-card-value">Organised</div>
                    <div className="preview-card-detail">
                      Reports in one place
                    </div>
                  </div>
                </div>

                <div className="preview-section-title">
                  Your health journey
                </div>

                <div className="preview-timeline">
                  <div className="preview-event">
                    <div className="event-icon">▤</div>
                    <div>
                      <div className="event-title">Medical report</div>
                      <div className="event-detail">
                        A document in your health record
                      </div>
                    </div>
                    <span className="preview-status">Recorded</span>
                  </div>

                  <div className="preview-event">
                    <div className="event-icon">♡</div>
                    <div>
                      <div className="event-title">Health history</div>
                      <div className="event-detail">
                        Your information, organised
                      </div>
                    </div>
                    <span className="preview-status">Available</span>
                  </div>

                  <div className="preview-event">
                    <div className="event-icon">✧</div>
                    <div>
                      <div className="event-title">AI assistance</div>
                      <div className="event-detail">
                        Understand your health information
                      </div>
                    </div>
                    <span className="preview-status">Assisted</span>
                  </div>
                </div>
              </div>

              <div className="floating-note">
                <div className="floating-note-icon">✓</div>
                <div>
                  <strong>Your health. Your control.</strong>
                  <span>Privacy-conscious by design</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Platform principles">
          <div className="container trust-inner">
            <div className="trust-item">
              <span>✳</span> Connected health records
            </div>
            <div className="trust-item">
              <span>♡</span> Family-centred care
            </div>
            <div className="trust-item">
              <span>⌘</span> Doctor-focused workflows
            </div>
            <div className="trust-item">
              <span>⌁</span> AI-assisted understanding
            </div>
          </div>
        </section>

        <section className="section" id="people">
          <div className="container">
            <div className="section-heading">
              <div className="section-kicker">One platform, connected experiences</div>
              <h2>
                Healthcare works better
                <br />
                when everything connects.
              </h2>
              <p>
                Health brings individuals, families and healthcare
                professionals into one connected ecosystem, with experiences
                designed around what each person actually needs.
              </p>
            </div>

            <div className="audience-grid">
              {audiences.map((audience) => (
                <article className="audience-card" key={audience.title}>
                  <div className="audience-icon" aria-hidden="true">
                    {audience.icon}
                  </div>
                  <h3>{audience.title}</h3>
                  <p>{audience.description}</p>
                  <span className="audience-link">
                    {audience.link} <ArrowIcon />
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="platform-section" id="platform">
          <div className="container platform-grid">
            <div className="platform-copy">
              <div className="section-kicker">Designed around your journey</div>
              <h2>
                Not just a place for reports.
                A place for your health story.
              </h2>
              <p>
                Health is being built around the bigger picture: your health
                information over time, the people involved in your care and
                the context that helps make information meaningful.
              </p>

              <div className="platform-list">
                {platformFeatures.map((feature) => (
                  <div className="platform-list-item" key={feature.title}>
                    <div className="check-icon">✓</div>
                    <div>
                      <strong>{feature.title}</strong>
                      <span>{feature.description}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="platform-panel">
              <div className="panel-label">The connected Health experience</div>

              {platformFeatures.map((feature, index) => (
                <div className="panel-row" key={feature.title}>
                  <div className="panel-row-icon">{feature.icon}</div>
                  <div>
                    <strong>{feature.title}</strong>
                    <span>
                      {[
                        "Your health information over time",
                        "Documents and extracted information",
                        "Assistance grounded in your records",
                        "Clear and controlled access",
                      ][index]}
                    </span>
                  </div>
                  <span className="panel-row-tag">Core</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="cta-section" id="about">
          <div className="container">
            <div className="cta-panel">
              <h2>
                A clearer picture of health starts with everything connected.
              </h2>
              <p>
                Build a more organised health journey for yourself, your
                family and the people involved in your care.
              </p>
              <Link href="/auth/register" className="button">
                Begin your journey <ArrowIcon />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <Link href="/" className="brand">
              <HealthMark />
              Health
            </Link>
            <p className="footer-copy" suppressHydrationWarning>
              Your health, connected. © {new Date().getFullYear()} Health.
            </p>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            <Link href="/public/about">About</Link>
            <Link href="/public/contact">Contact</Link>
            <Link href="/auth/login">Log in</Link>
            <Link href="/auth/register">Get started</Link>
          </nav>
        </div>
      </footer>
    </>
  );
}
