"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type ThemeMode = "standard" | "high-contrast" | "dark" | "pastel-warm";
export type FontMode = "standard" | "dyslexic" | "sans";

interface AccessibilityContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  fontFamily: FontMode;
  setFontFamily: (font: FontMode) => void;
  fontSize: number; // percentage 100 to 160
  setFontSize: React.Dispatch<React.SetStateAction<number>>;
  speechRate: number; // 0.75, 1, 1.25, 1.5
  setSpeechRate: (rate: number) => void;
  reducedMotion: boolean;
  setReducedMotion: React.Dispatch<React.SetStateAction<boolean>>;
  readingRuler: boolean;
  setReadingRuler: React.Dispatch<React.SetStateAction<boolean>>;
  speakingId: string | null;
  speakText: (text: string, id?: string) => void;
  stopSpeech: () => void;
  isSpeaking: boolean;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("standard");
  const [fontFamily, setFontFamily] = useState<FontMode>("standard");
  const [fontSize, setFontSize] = useState<number>(100);
  const [speechRate, setSpeechRate] = useState<number>(1);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [readingRuler, setReadingRuler] = useState<boolean>(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // Handle Speech Synthesis
  const speakText = (text: string, id?: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      alert("Text-to-speech is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel(); // stop previous speech

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = speechRate;
    utterance.pitch = 1.0;

    utterance.onstart = () => {
      setIsSpeaking(true);
      if (id) setSpeakingId(id);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setSpeakingId(null);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setSpeakingId(null);
    };

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeech = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setSpeakingId(null);
    }
  };

  // Sync state attributes to body HTML for CSS selectors
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.setAttribute("data-font", fontFamily);
    root.style.fontSize = `${fontSize}%`;
    
    if (reducedMotion) {
      root.classList.add("reduce-motion");
    } else {
      root.classList.remove("reduce-motion");
    }
  }, [theme, fontFamily, fontSize, reducedMotion]);

  return (
    <AccessibilityContext.Provider
      value={{
        theme,
        setTheme,
        fontFamily,
        setFontFamily,
        fontSize,
        setFontSize,
        speechRate,
        setSpeechRate,
        reducedMotion,
        setReducedMotion,
        readingRuler,
        setReadingRuler,
        speakingId,
        speakText,
        stopSpeech,
        isSpeaking,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error("useAccessibility must be used within an AccessibilityProvider");
  }
  return context;
}
