"use client";

import React, { useState } from "react";
import { StudentProfile } from "../data/studentProfiles";
import { Lesson } from "../data/sampleLessons";
import { useAccessibility } from "../context/AccessibilityContext";
import { Sparkles, Wand2, BookOpen, Volume2, CheckCircle, Lightbulb, RefreshCw, ArrowRight } from "lucide-react";

interface AILessonGeneratorProps {
  student: StudentProfile;
  onLessonCreated: (lesson: Lesson) => void;
}

export function AILessonGenerator({ student, onLessonCreated }: AILessonGeneratorProps) {
  const { speakText } = useAccessibility();
  const [topic, setTopic] = useState<string>("Volcanoes & Lava Science");
  const [grade, setGrade] = useState<string>("3rd Grade");
  const [learningModality, setLearningModality] = useState<string>("Visual");
  const [accommodations, setAccommodations] = useState<string[]>([
    "ADHD Focus Breaks",
    "Dyslexic Font Enabled",
  ]);

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedLesson, setGeneratedLesson] = useState<Lesson | null>(null);

  const toggleAccommodation = (item: string) => {
    setAccommodations(prev =>
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    speakText(`Generating an adaptive lesson on ${topic} tailored for ${student.name}.`);

    setTimeout(() => {
      const newLesson: Lesson = {
        id: `ai-gen-${Date.now()}`,
        title: topic,
        subject: "AI Adaptive Discovery",
        eyebrow: "AI Custom Lesson",
        estimatedMinutes: 8,
        badgeIcon: "🌋",
        themeColor: "indigo",
        heroIllustration: "volcano-magma",
        description: `An AI-generated multi-sensory lesson exploring ${topic}, specially tailored with ${accommodations.join(", ")}.`,
        steps: [
          {
            stepNumber: 1,
            title: `Deep Inside ${topic}`,
            visualIcon: "🌋",
            textContent: `Deep inside planet Earth, extreme heat melts rock into super-hot liquid magma. When pressure builds up, it rushes upward!`,
            audioNarration: `Picture deep underground caves filled with glowing orange liquid magma! When the mountain can't hold it anymore, WHOOSH! It bursts open as a magnificent volcano!`,
            simplifiedSummary: `Hot magma builds up underground and bursts out of volcanoes.`,
            handsOnIdea: `Mix baking soda and warm water in a paper cup to feel how pressure bubbles rise up!`
          },
          {
            stepNumber: 2,
            title: "Lava Flows & Cool Rocks",
            visualIcon: "🪨",
            textContent: "Once magma flows onto Earth's surface, we call it lava! As lava cools in fresh air, it hardens into dark volcanic rock.",
            audioNarration: "When hot lava touches cool air, it slows down and turns into shiny black rocks like obsidian and pumice that can even float on water!",
            simplifiedSummary: "Lava cools down into cool black rocks.",
            handsOnIdea: "Place an ice cube on warm water to see how temperature transforms liquids into solids."
          }
        ],
        quiz: [
          {
            id: "ai-q1",
            questionText: "What do we call liquid melted rock once it flows OUT of a volcano?",
            hint: "It rhymes with 'java'!",
            options: [
              { id: "opt1", text: "Lava", icon: "🌋", isCorrect: true, explanation: "Correct! Underground it is magma, and on top it is lava!" },
              { id: "opt2", text: "Hot Cocoa", icon: "☕", isCorrect: false, explanation: "Yummy, but cocoa is chocolate, not melted rock!" }
            ]
          }
        ],
        parentTip: `AI Tip for ${student.name}: This lesson uses simplified steps and high-clarity voice narration.`
      };

      setGeneratedLesson(newLesson);
      setIsGenerating(false);
      speakText(`Lesson ready! ${newLesson.title} has been built.`);
    }, 1800);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white p-8 rounded-3xl border border-purple-800/50 shadow-2xl space-y-3">
        <div className="inline-flex items-center gap-2 bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-purple-500/30">
          <Wand2 className="w-3.5 h-3.5" /> AI Engine
        </div>
        <h1 className="text-3xl font-black text-white">
          AI Adaptive Lesson Generator
        </h1>
        <p className="text-sm text-slate-300 max-w-xl font-medium">
          Create customized, accessible, multi-sensory lessons on any topic in seconds—tailored specifically for <strong className="text-amber-300">{student.name}</strong>.
        </p>
      </div>

      {/* Generator Form */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
        
        {/* Topic Input */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center justify-between">
            <span>What would you like to learn about today?</span>
            <button
              onClick={() => speakText("Enter any topic your child is curious about, like Ocean Reefs, Dino Fossils, or Fractions.")}
              className="text-indigo-600 dark:text-indigo-400 font-normal hover:underline text-xs flex items-center gap-1"
            >
              <Volume2 className="w-3 h-3" /> Help
            </button>
          </label>

          <div className="flex gap-2">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Oceans & Dolphins, Space Rockets, Ancient Rome, Fractions..."
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white px-4 py-3 rounded-2xl font-semibold text-base focus:ring-2 focus:ring-purple-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {["🌋 Volcanoes", "🪐 Solar System", "🐬 Coral Reefs", "🦖 Dinosaurs", "🍕 Fractions", "🧘 Emotional Calm"].map((preset) => (
              <button
                key={preset}
                onClick={() => setTopic(preset.replace(/^[^a-zA-Z]+/, ""))}
                className="text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-purple-100 text-slate-700 dark:text-slate-300 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        {/* Accommodation Selectors */}
        <div className="space-y-3 pt-4 border-t dark:border-slate-800">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Select Accessibility Accommodations to Inject
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: "ADHD Focus Breaks", icon: "⚡", desc: "Chunked 2-minute steps" },
              { label: "Dyslexic Font & Spacing", icon: "📖", desc: "High readability typography" },
              { label: "Autism Sensory-Friendly", icon: "🌿", desc: "Calm tone & muted visuals" },
              { label: "Visual Impairment Audio Script", icon: "♫", desc: "Detailed descriptive narration" },
            ].map((acc) => {
              const isChecked = accommodations.includes(acc.label);
              return (
                <button
                  key={acc.label}
                  onClick={() => toggleAccommodation(acc.label)}
                  className={`p-3.5 rounded-2xl border text-left flex items-start gap-3 transition-all ${
                    isChecked
                      ? "bg-purple-50 dark:bg-purple-950/60 border-purple-500 text-purple-950 dark:text-purple-100"
                      : "bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  <span className="text-2xl">{acc.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between font-bold text-xs">
                      <span>{acc.label}</span>
                      {isChecked && <CheckCircle className="w-4 h-4 text-purple-600 dark:text-purple-400" />}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{acc.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Generate Action Button */}
        <button
          onClick={handleGenerate}
          disabled={isGenerating || !topic.trim()}
          className="w-full bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-black text-base py-4 rounded-2xl shadow-xl shadow-purple-500/25 flex items-center justify-center gap-2 transform active:scale-98 transition-all"
        >
          {isGenerating ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin" />
              <span>Generating Multi-Sensory Lesson...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span>Generate AI Lesson for {student.name}</span>
            </>
          )}
        </button>

      </div>

      {/* Generated Lesson Preview */}
      {generatedLesson && (
        <div className="bg-gradient-to-b from-white to-purple-50 dark:from-slate-900 dark:to-slate-900 rounded-3xl p-6 sm:p-8 border-2 border-purple-400 shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <span className="bg-purple-600 text-white font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
              Ready to Play
            </span>
            <span className="text-3xl">{generatedLesson.badgeIcon}</span>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {generatedLesson.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              {generatedLesson.description}
            </p>
          </div>

          <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4" /> Lesson Steps Generated:
            </h3>
            <ul className="text-xs text-slate-700 dark:text-slate-300 space-y-1.5 list-disc pl-4 font-medium">
              {generatedLesson.steps.map((s, idx) => (
                <li key={idx}><strong>Step {s.stepNumber}:</strong> {s.title} ({s.visualIcon})</li>
              ))}
            </ul>
          </div>

          <button
            onClick={() => onLessonCreated(generatedLesson)}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-3.5 rounded-2xl shadow-lg flex items-center justify-center gap-2 text-base"
          >
            <span>Launch Generated Quest Now</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}

    </div>
  );
}
