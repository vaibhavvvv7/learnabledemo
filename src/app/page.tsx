"use client";

import React, { useState } from "react";
import { AccessibilityProvider } from "../context/AccessibilityContext";
import { AccessibilityToolbar } from "../components/AccessibilityToolbar";
import { ReadingRuler } from "../components/ReadingRuler";
import { Header, ActiveTab } from "../components/Header";
import { STUDENT_PROFILES, StudentProfile } from "../data/studentProfiles";
import { LandingShowcase } from "../components/LandingShowcase";
import { StudentHub } from "../components/StudentHub";
import { AILessonGenerator } from "../components/AILessonGenerator";
import { ParentDashboard } from "../components/ParentDashboard";
import { SAMPLE_LESSONS, Lesson } from "../data/sampleLessons";

function AppContent() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("student-hub");
  const [activeStudent, setActiveStudent] = useState<StudentProfile>(STUDENT_PROFILES[0]);

  const handleLessonCreated = (newLesson: Lesson) => {
    SAMPLE_LESSONS.unshift(newLesson);
    setActiveTab("student-hub");
  };

  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:p-4 focus:bg-indigo-600 focus:text-white focus:z-50">
        Skip to main content
      </a>

      {/* Persistent Top Navigation Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeStudent={activeStudent}
        setActiveStudent={setActiveStudent}
      />

      {/* Main Interactive Workspace */}
      <main id="main-content" className="flex-1">
        {activeTab === "landing" && (
          <LandingShowcase
            onExploreStudentHub={() => setActiveTab("student-hub")}
            onExploreAIGenerator={() => setActiveTab("ai-generator")}
          />
        )}

        {activeTab === "student-hub" && (
          <StudentHub
            student={activeStudent}
            onOpenAIGenerator={() => setActiveTab("ai-generator")}
          />
        )}

        {activeTab === "ai-generator" && (
          <AILessonGenerator
            student={activeStudent}
            onLessonCreated={handleLessonCreated}
          />
        )}

        {activeTab === "parent-dashboard" && (
          <ParentDashboard activeStudent={activeStudent} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-8 transition-colors">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-2">
          <p className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
            LearnAble — Inclusive, AI-Powered Homeschooling Platform
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Empowering children of all visual, auditory, physical, and cognitive abilities to learn their way.
          </p>
        </div>
      </footer>

      {/* Global Accessibility Floating Toolbar & Overlay Reading Ruler */}
      <AccessibilityToolbar />
      <ReadingRuler />
    </div>
  );
}

export default function Home() {
  return (
    <AccessibilityProvider>
      <AppContent />
    </AccessibilityProvider>
  );
}
