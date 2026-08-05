"use client";

import React, { useState } from "react";
import { useAccessibility } from "../context/AccessibilityContext";
import { 
  Sparkles, 
  ArrowRight, 
  Volume2, 
  Eye, 
  Type, 
  CheckCircle, 
  Heart, 
  BookOpen, 
  Wand2, 
  ShieldCheck, 
  Play, 
  Compass, 
  Sliders
} from "lucide-react";

interface LandingShowcaseProps {
  onExploreStudentHub: () => void;
  onExploreAIGenerator: () => void;
}

export function LandingShowcase({ onExploreStudentHub, onExploreAIGenerator }: LandingShowcaseProps) {
  const { speakText, setTheme, theme, setFontFamily, fontFamily, setReadingRuler, readingRuler } = useAccessibility();
  const [demoText, setDemoText] = useState<string>("LearnAble helps every child learn comfortably in their own unique way.");

  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 lg:py-24">
        {/* Background glow effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-tr from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-sm">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Inclusive AI Homeschooling Platform</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1]">
                Every child deserves to learn <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent italic">their way.</span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl font-medium leading-relaxed">
                LearnAble adapts to children with visual, hearing, cognitive, ADHD, autism, and physical learning strengths. Empowering families with AI-customized multi-sensory lessons.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={onExploreStudentHub}
                  className="w-full sm:w-auto bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-black text-base px-8 py-4 rounded-2xl shadow-xl shadow-indigo-500/25 flex items-center justify-center gap-2 transform hover:scale-105 active:scale-95 transition-all"
                >
                  <BookOpen className="w-5 h-5" />
                  <span>Launch Student Hub</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button
                  onClick={onExploreAIGenerator}
                  className="w-full sm:w-auto bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 font-extrabold text-base px-7 py-4 rounded-2xl shadow-md flex items-center justify-center gap-2"
                >
                  <Wand2 className="w-5 h-5 text-purple-500" />
                  <span>Try AI Lesson Builder</span>
                </button>
              </div>

              <div className="pt-4 flex items-center justify-center lg:justify-start gap-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-500" /> WCAG Compliant</span>
                <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-500" /> Web Speech TTS</span>
                <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-500" /> Screen Reader Friendly</span>
              </div>
            </div>

            {/* Hero Visual Card / Interactive Preview */}
            <div className="lg:col-span-5">
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border-2 border-indigo-500/30 shadow-2xl space-y-6 relative">
                
                <div className="flex items-center justify-between border-b pb-4 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-amber-400" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400" />
                    <span className="text-xs font-bold text-slate-400 ml-2">Accessibility Live Simulator</span>
                  </div>

                  <span className="text-xs bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold px-2.5 py-0.5 rounded-lg">
                    Interactive
                  </span>
                </div>

                {/* Lesson Preview Box */}
                <div className="space-y-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700">
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">Nature & Science</span>
                  <h2 className="text-xl font-black text-slate-900 dark:text-white">How does a seed grow?</h2>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                    &ldquo;{demoText}&rdquo;
                  </p>

                  <button
                    onClick={() => speakText(demoText)}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2 rounded-xl text-xs shadow"
                  >
                    <Volume2 className="w-4 h-4" /> Speak Text Aloud
                  </button>
                </div>

                {/* Live Controls */}
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Test Accessibility Controls</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setTheme(theme === "high-contrast" ? "standard" : "high-contrast")}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 ${
                        theme === "high-contrast" ? "bg-black text-yellow-300 border-yellow-400" : "bg-slate-100 dark:bg-slate-800"
                      }`}
                    >
                      <Eye className="w-4 h-4" /> High Contrast
                    </button>

                    <button
                      onClick={() => setFontFamily(fontFamily === "dyslexic" ? "standard" : "dyslexic")}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 ${
                        fontFamily === "dyslexic" ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800"
                      }`}
                    >
                      <Type className="w-4 h-4" /> Dyslexia Font
                    </button>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-3 py-1 rounded-full">
            Made to unlock possibility
          </span>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">
            Designed for the Whole Child
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
            When learning feels personal, accessible, and encouraging, every child has room to flourish.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-4 hover:border-indigo-500 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-2xl font-bold">
              ✦
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Adapts to Every Learner</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              Flexible multi-sensory lessons meet children where they are, offering Visual, Audio, Tactile, and Simplified options.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-4 hover:border-purple-500 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center text-2xl font-bold">
              ◉
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Accessible by Design</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              Keyboard navigation, reading focus ruler, OpenDyslexic font options, and Web Speech TTS make reading comfortable.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-4 hover:border-pink-500 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-pink-100 dark:bg-pink-950 text-pink-600 dark:text-pink-400 flex items-center justify-center text-2xl font-bold">
              ♥
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Built for Parents & IEPs</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              Parents get a clear IEP progress tracker, sensory mood log, and printable summary reports for homeschooling.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
