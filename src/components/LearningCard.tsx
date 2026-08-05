import React from "react";

export function LearningCard() {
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
