"use client";

import React, { useState } from "react";
import { useAccessibility } from "../context/AccessibilityContext";
import { 
  Volume2, 
  VolumeX, 
  Eye, 
  Type, 
  ZoomIn, 
  Sparkles, 
  Sliders, 
  Check, 
  ChevronUp, 
  ChevronDown,
  Gauge
} from "lucide-react";

export function AccessibilityToolbar() {
  const {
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
    isSpeaking,
    stopSpeech,
    speakText,
  } = useAccessibility();

  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside 
      className="fixed bottom-4 right-4 z-40"
      aria-label="Accessibility & Comfort Settings"
    >
      {/* Floating Toggle Button */}
      <div className="flex items-center gap-2">
        {isSpeaking && (
          <button
            onClick={stopSpeech}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2.5 rounded-full shadow-lg transition-transform active:scale-95 animate-pulse"
            aria-label="Stop text-to-speech audio"
          >
            <VolumeX className="w-5 h-5" />
            <span>Stop Reading</span>
          </button>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-3 rounded-full shadow-xl border-2 border-indigo-400 transition-all active:scale-95"
          aria-expanded={isOpen}
          aria-controls="accessibility-drawer"
        >
          <Sliders className="w-5 h-5" />
          <span className="hidden sm:inline">Accessibility Comfort</span>
          {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </button>
      </div>

      {/* Expanded Accessibility Panel */}
      {isOpen && (
        <div
          id="accessibility-drawer"
          className="absolute bottom-16 right-0 w-80 sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xl space-y-5 backdrop-blur-lg transition-all"
        >
          <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
            <h2 className="font-bold text-lg text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-500" />
              Accessibility Tools
            </h2>
            <button
              onClick={() => {
                speakText("Accessibility options: You can adjust themes, font sizes, reading speed, and high contrast.");
              }}
              className="text-xs bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 px-2.5 py-1 rounded-lg font-medium flex items-center gap-1 hover:underline"
            >
              <Volume2 className="w-3.5 h-3.5" /> Read Options
            </button>
          </div>

          {/* Theme Modes */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Eye className="w-4 h-4" /> Color Contrast & Theme
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setTheme("standard")}
                className={`px-3 py-2 text-xs rounded-xl border text-left font-medium flex items-center justify-between ${
                  theme === "standard"
                    ? "border-indigo-600 bg-indigo-50 text-indigo-900 font-bold"
                    : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                }`}
              >
                <span>☀️ Daylight (Standard)</span>
                {theme === "standard" && <Check className="w-3.5 h-3.5 text-indigo-600" />}
              </button>

              <button
                onClick={() => setTheme("pastel-warm")}
                className={`px-3 py-2 text-xs rounded-xl border text-left font-medium flex items-center justify-between ${
                  theme === "pastel-warm"
                    ? "border-amber-600 bg-amber-50 text-amber-950 font-bold"
                    : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                }`}
              >
                <span>🌾 Warm Pastel (Calm)</span>
                {theme === "pastel-warm" && <Check className="w-3.5 h-3.5 text-amber-600" />}
              </button>

              <button
                onClick={() => setTheme("dark")}
                className={`px-3 py-2 text-xs rounded-xl border text-left font-medium flex items-center justify-between ${
                  theme === "dark"
                    ? "border-purple-500 bg-slate-800 text-white font-bold"
                    : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                }`}
              >
                <span>🌙 Night Dark</span>
                {theme === "dark" && <Check className="w-3.5 h-3.5 text-purple-400" />}
              </button>

              <button
                onClick={() => setTheme("high-contrast")}
                className={`px-3 py-2 text-xs rounded-xl border text-left font-medium flex items-center justify-between ${
                  theme === "high-contrast"
                    ? "border-yellow-400 bg-black text-yellow-300 font-bold"
                    : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                }`}
              >
                <span>⚡ High Contrast</span>
                {theme === "high-contrast" && <Check className="w-3.5 h-3.5 text-yellow-300" />}
              </button>
            </div>
          </div>

          {/* Typography & Dyslexia Support */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Type className="w-4 h-4" /> Font Style
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setFontFamily("standard")}
                className={`flex-1 py-1.5 px-3 text-xs rounded-lg border font-medium ${
                  fontFamily === "standard"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                }`}
              >
                Standard
              </button>
              <button
                onClick={() => setFontFamily("dyslexic")}
                className={`flex-1 py-1.5 px-3 text-xs rounded-lg border font-semibold tracking-wide ${
                  fontFamily === "dyslexic"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                }`}
              >
                Dyslexia Friendly
              </button>
            </div>
          </div>

          {/* Text Size Controls */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <ZoomIn className="w-4 h-4" /> Text Size
              </label>
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                {fontSize}%
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFontSize(prev => Math.max(90, prev - 10))}
                className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-700"
                aria-label="Decrease font size"
              >
                A-
              </button>
              <input
                type="range"
                min="90"
                max="160"
                step="10"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
                aria-label="Text size scale slider"
              />
              <button
                onClick={() => setFontSize(prev => Math.min(160, prev + 10))}
                className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-700"
                aria-label="Increase font size"
              >
                A+
              </button>
            </div>
          </div>

          {/* Audio Read Speed */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Gauge className="w-4 h-4" /> Voice Narration Speed
            </label>
            <div className="flex gap-2">
              {[0.75, 1.0, 1.25, 1.5].map((rate) => (
                <button
                  key={rate}
                  onClick={() => setSpeechRate(rate)}
                  className={`flex-1 py-1 text-xs rounded-lg border font-medium ${
                    speechRate === rate
                      ? "bg-indigo-600 text-white border-indigo-600 font-bold"
                      : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>
          </div>

          {/* Focus & Motion Toggles */}
          <div className="pt-2 border-t dark:border-slate-800 space-y-2">
            <label className="flex items-center justify-between text-xs font-medium cursor-pointer text-slate-700 dark:text-slate-300">
              <span>Reading Guide Line (Ruler)</span>
              <input
                type="checkbox"
                checked={readingRuler}
                onChange={(e) => setReadingRuler(e.target.checked)}
                className="w-4 h-4 accent-indigo-600 rounded"
              />
            </label>

            <label className="flex items-center justify-between text-xs font-medium cursor-pointer text-slate-700 dark:text-slate-300">
              <span>Reduce Motion & Animations</span>
              <input
                type="checkbox"
                checked={reducedMotion}
                onChange={(e) => setReducedMotion(e.target.checked)}
                className="w-4 h-4 accent-indigo-600 rounded"
              />
            </label>
          </div>
        </div>
      )}
    </aside>
  );
}
