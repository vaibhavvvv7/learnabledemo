import React from "react";
import { Logo } from "./Logo";

export function Navigation() {
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Logo />
        <nav aria-label="Main navigation">
          <a href="#features">Why LearnAble</a>
          <a href="#about">Our approach</a>
          <a className="nav-cta" href="#get-started">
            Get started
          </a>
        </nav>
      </div>
    </header>
  );
}
