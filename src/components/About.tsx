import React from "react";

export function About() {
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
