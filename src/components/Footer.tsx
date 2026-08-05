import React from "react";
import { Logo } from "./Logo";

export function Footer() {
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
