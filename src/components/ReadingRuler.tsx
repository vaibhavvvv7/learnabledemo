"use client";

import React, { useEffect, useState } from "react";
import { useAccessibility } from "../context/AccessibilityContext";

export function ReadingRuler() {
  const { readingRuler } = useAccessibility();
  const [mouseY, setMouseY] = useState<number>(300);

  useEffect(() => {
    if (!readingRuler) return;

    const handleMouseMove = (e: MouseEvent) => {
      setMouseY(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [readingRuler]);

  if (!readingRuler) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 z-50 transition-all duration-75"
      style={{
        top: `${mouseY - 24}px`,
        height: "50px",
        background: "rgba(255, 243, 176, 0.35)",
        boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.3)",
        borderTop: "2px solid #eab308",
        borderBottom: "2px solid #eab308",
      }}
    >
      <div className="absolute right-4 top-1 bg-amber-500 text-black px-2 py-0.5 rounded text-xs font-bold shadow">
        Reading Guide Active
      </div>
    </div>
  );
}
