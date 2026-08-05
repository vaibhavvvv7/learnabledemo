import React from "react";
import { LearningCard } from "./LearningCard";

function ArrowIcon() {
  return <span aria-hidden="true">→</span>;
}

export function Hero() {
  return (
    <section className="hero container" id="top">
      <div className="hero-copy">
        <p className="kicker"><span aria-hidden="true">✦</span> Learning that sees the whole child</p>
        <h1>Every child deserves to learn <em>their way.</em></h1>
        <p className="hero-lede">
          LearnAble is an inclusive, AI-powered homeschooling platform designed to help children of all abilities feel confident, capable, and excited to learn.
        </p>
        <div className="hero-actions" id="get-started">
          <a className="button button-primary" href="mailto:hello@learnable.education?subject=Join%20the%20LearnAble%20early%20access%20list">
            Get started <ArrowIcon />
          </a>
          <a className="button button-secondary" href="#features">Learn more</a>
        </div>
        <p className="trust-line"><span aria-hidden="true">✓</span> Thoughtfully designed for visual, hearing, cognitive, developmental, and physical accessibility.</p>
      </div>
      <LearningCard />
    </section>
  );
}
