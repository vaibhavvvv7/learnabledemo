import React from "react";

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

function ArrowIcon() {
  return <span aria-hidden="true">→</span>;
}

export function Features() {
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
