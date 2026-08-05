import Link from "next/link";

const features = [
  {
    icon: "✦",
    title: "Adapts to every learner",
    description:
      "Flexible lessons meet children where they are, with thoughtful support for different strengths, needs, and learning rhythms.",
    tone: "lavender",
  },
  {
    icon: "◉",
    title: "Accessible by design",
    description:
      "Clear layouts, readable content, keyboard-friendly navigation, and multiple ways to engage make learning feel more comfortable.",
    tone: "mint",
  },
  {
    icon: "♥",
    title: "Built for the whole team",
    description:
      "Parents and educators get a welcoming foundation for creating consistent, encouraging learning experiences at home.",
    tone: "peach",
  },
];

function Logo() {
  return (
    <Link className="logo" href="/" aria-label="LearnAble home">
      <span className="logo-mark" aria-hidden="true">
        <span />
        <span />
      </span>
      <span>LearnAble</span>
    </Link>
  );
}

function ArrowIcon() {
  return <span aria-hidden="true">→</span>;
}

function Navigation() {
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Logo />
        <nav aria-label="Main navigation">
          <a href="#features">Why LearnAble</a>
          <a href="#about">Our approach</a>
          <Link href="/login">Log in</Link>
          <Link className="nav-cta" href="/register">
            Get started
          </Link>
        </nav>
      </div>
    </header>
  );
}

function LearningCard() {
  return (
    <div className="hero-visual" aria-label="A welcoming preview of personalized learning">
      <div className="orbit orbit-one" aria-hidden="true" />
      <div className="orbit orbit-two" aria-hidden="true" />
      <div className="learning-card">
        <div className="card-topline">
          <span className="mini-mark" aria-hidden="true">L</span>
          <span>Today&apos;s learning path</span>
          <span className="status-dot">Ready</span>
        </div>
        <div className="lesson-art" aria-hidden="true">
          <span className="sun" />
          <span className="hill hill-back" />
          <span className="hill hill-front" />
          <span className="flower flower-one">✦</span>
          <span className="flower flower-two">✦</span>
        </div>
        <div className="lesson-copy">
          <div>
            <span className="eyebrow">Nature &amp; science</span>
            <strong>How does a seed grow?</strong>
          </div>
          <button type="button" aria-label="Play lesson preview">▶</button>
        </div>
        <div className="progress-row" aria-label="Learning path progress: 3 of 5 activities">
          <span className="complete" />
          <span className="complete" />
          <span className="complete" />
          <span />
          <span />
        </div>
      </div>
      <div className="support-badge badge-a">
        <span aria-hidden="true">Aa</span>
        Clear &amp; readable
      </div>
      <div className="support-badge badge-b">
        <span aria-hidden="true">♫</span>
        Learn by listening
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero container" id="top">
      <div className="hero-copy">
        <p className="kicker"><span aria-hidden="true">✦</span> Learning that sees the whole child</p>
        <h1>Every child deserves to learn <em>their way.</em></h1>
        <p className="hero-lede">
          LearnAble is an inclusive, AI-powered homeschooling platform designed to help children of all abilities feel confident, capable, and excited to learn.
        </p>
        <div className="hero-actions" id="get-started">
          <Link className="button button-primary" href="/register">
            Get started <ArrowIcon />
          </Link>
          <Link className="button button-secondary" href="/login">
            Log in
          </Link>
        </div>
        <p className="trust-line"><span aria-hidden="true">✓</span> Thoughtfully designed for visual, hearing, cognitive, developmental, and physical accessibility.</p>
      </div>
      <LearningCard />
    </section>
  );
}

function Features() {
  return (
    <section className="features" id="features" aria-labelledby="features-title">
      <div className="container">
        <div className="section-heading">
          <p className="kicker">A more human way to learn</p>
          <h2 id="features-title">Made to unlock possibility</h2>
          <p>When learning feels personal, accessible, and encouraging, every child has more room to flourish.</p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <span className={`feature-icon ${feature.tone}`} aria-hidden="true">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <a href="#about">Explore our approach <ArrowIcon /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about container" id="about" aria-labelledby="about-title">
      <div className="about-note"><span aria-hidden="true">♥</span> Different is wonderful.</div>
      <div>
        <p className="kicker">Empowering families</p>
        <h2 id="about-title">A learning space where children belong</h2>
        <p>LearnAble is being built around a simple belief: accessibility should be part of every learning experience from the very beginning. Our foundation is calm, flexible, and made to grow with each child.</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container footer-wrap">
        <div>
          <Logo />
          <p>Empowering Every Child to Learn Their Way.</p>
        </div>
        <p>© {new Date().getFullYear()} LearnAble. Learning belongs to everyone.</p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Navigation />
      <main id="main-content">
        <Hero />
        <Features />
        <About />
      </main>
      <Footer />
    </>
  );
}
