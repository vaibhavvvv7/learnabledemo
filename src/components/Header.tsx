"use client";

import React from "react";
import { STUDENT_PROFILES, StudentProfile } from "../data/studentProfiles";
import { useAccessibility } from "../context/AccessibilityContext";
import { Sparkles, BookOpen, UserCheck, HeartHandshake, Compass, Volume2 } from "lucide-react";

export type ActiveTab = "landing" | "student-hub" | "ai-generator" | "parent-dashboard";

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  activeStudent: StudentProfile;
  setActiveStudent: (student: StudentProfile) => void;
}

export function Header({ activeTab, setActiveTab, activeStudent, setActiveStudent }: HeaderProps) {
  const { speakText } = useAccessibility();

  return (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Slogan */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab("landing")}>
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white text-xl font-black shadow-lg shadow-indigo-500/20 transform hover:scale-105 transition-transform">
              ✦
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                LearnAble
              </span>
              <span className="hidden sm:block text-xs font-semibold text-slate-500 dark:text-slate-400">
                Inclusive Homeschooling for Every Child
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setActiveTab("landing")}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-xl transition-all ${
                activeTab === "landing"
                  ? "bg-white dark:bg-slate-950 text-indigo-600 dark:text-indigo-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Showcase</span>
            </button>

            <button
              onClick={() => setActiveTab("student-hub")}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-xl transition-all ${
                activeTab === "student-hub"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/30"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Student Hub</span>
            </button>

            <button
              onClick={() => setActiveTab("ai-generator")}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-xl transition-all ${
                activeTab === "ai-generator"
                  ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>AI Lesson Builder</span>
            </button>

            <button
              onClick={() => setActiveTab("parent-dashboard")}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-xl transition-all ${
                activeTab === "parent-dashboard"
                  ? "bg-white dark:bg-slate-950 text-purple-600 dark:text-purple-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Parent Portal</span>
            </button>
          </nav>

          {/* Student Profile Switcher */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => speakText(`Welcome back ${activeStudent.name}. You are in ${activeTab} view.`)}
              className="p-2.5 rounded-full bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 transition-colors"
              title="Read Page Status"
              aria-label="Read Page Status"
            >
              <Volume2 className="w-5 h-5" />
            </button>

            <div className="relative group">
              <label htmlFor="student-profile-select" className="sr-only">Select Student Profile</label>
              <select
                id="student-profile-select"
                value={activeStudent.id}
                onChange={(e) => {
                  const selected = STUDENT_PROFILES.find((s) => s.id === e.target.value);
                  if (selected) setActiveStudent(selected);
                }}
                className="appearance-none bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-bold pl-10 pr-8 py-2 rounded-2xl border border-slate-300 dark:border-slate-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
              >
                {STUDENT_PROFILES.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.avatarIcon} {student.name} ({student.grade})
                  </option>
                ))}
              </select>
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg pointer-events-none">
                {activeStudent.avatarIcon}
              </span>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="md:hidden flex items-center justify-around py-2 border-t border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setActiveTab("student-hub")}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg ${
              activeTab === "student-hub" ? "bg-indigo-600 text-white" : "text-slate-600 dark:text-slate-300"
            }`}
          >
            🎒 Learning
          </button>
          <button
            onClick={() => setActiveTab("ai-generator")}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg ${
              activeTab === "ai-generator" ? "bg-purple-600 text-white" : "text-slate-600 dark:text-slate-300"
            }`}
          >
            🪄 AI Builder
          </button>
          <button
            onClick={() => setActiveTab("parent-dashboard")}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg ${
              activeTab === "parent-dashboard" ? "bg-indigo-900 text-white" : "text-slate-600 dark:text-slate-300"
            }`}
          >
            📊 Parent
          </button>
        </div>

      </div>
    </header>
  );
}
