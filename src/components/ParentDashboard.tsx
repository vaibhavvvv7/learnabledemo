"use client";

import React, { useState } from "react";
import { StudentProfile, STUDENT_PROFILES } from "../data/studentProfiles";
import { useAccessibility } from "../context/AccessibilityContext";
import { 
  UserCheck, 
  BarChart3, 
  Heart, 
  Smile, 
  TrendingUp, 
  FileText, 
  PlusCircle, 
  Printer, 
  Volume2, 
  ShieldCheck,
  Clock,
  Award
} from "lucide-react";

interface ParentDashboardProps {
  activeStudent: StudentProfile;
}

export function ParentDashboard({ activeStudent }: ParentDashboardProps) {
  const { speakText } = useAccessibility();
  const [moodLog, setMoodLog] = useState<{ time: string; mood: string; note: string }[]>([
    { time: "10:15 AM", mood: "😃 Excited", note: "Enjoyed space rocket audio narration" },
    { time: "02:30 PM", mood: "😌 Calm", note: "Used warm pastel theme during reading" },
  ]);

  const [newAccommodation, setNewAccommodation] = useState<string>("");
  const [studentAccommodations, setStudentAccommodations] = useState<string[]>(activeStudent.accommodations);

  const handleAddAccommodation = () => {
    if (!newAccommodation.trim()) return;
    setStudentAccommodations(prev => [...prev, newAccommodation.trim()]);
    setNewAccommodation("");
  };

  const handleLogMood = (mood: string) => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMoodLog(prev => [
      { time: timeStr, mood, note: `Recorded sensory state during lesson` },
      ...prev
    ]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-indigo-500/30">
            <UserCheck className="w-3.5 h-3.5" /> Parent & Educator Portal
          </div>
          <h1 className="text-3xl font-black">
            {activeStudent.name}&apos;s IEP & Progress Dashboard
          </h1>
          <p className="text-sm text-slate-300 max-w-xl font-medium">
            Monitor mastery, manage sensory accommodation settings, and track individualized growth.
          </p>
        </div>

        <button
          onClick={() => {
            speakText(`Parent Dashboard for ${activeStudent.name}. All IEP goals are on track.`);
            window.print();
          }}
          className="flex items-center gap-2 bg-white text-slate-900 hover:bg-slate-100 font-bold px-5 py-2.5 rounded-2xl shadow-lg text-sm"
        >
          <Printer className="w-4 h-4" /> Print IEP Summary Report
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-indigo-600 dark:text-indigo-400">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Learning Mastery</span>
            <TrendingUp className="w-5 h-5" />
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">92%</p>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">↑ 8% from last week</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-amber-500">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Active Learning Time</span>
            <Clock className="w-5 h-5" />
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">3h 45m</p>
          <p className="text-xs text-slate-500 font-medium">Target: 4 hours / week</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-purple-600 dark:text-purple-400">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Quests Completed</span>
            <Award className="w-5 h-5" />
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">{activeStudent.completedLessons.length + 2}</p>
          <p className="text-xs text-slate-500 font-medium">{activeStudent.starsEarned} total stars earned</p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-emerald-600">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Primary Modality</span>
            <ShieldCheck className="w-5 h-5" />
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">{activeStudent.primaryModality}</p>
          <p className="text-xs text-slate-500 font-medium">Optimal sensory response</p>
        </div>

      </div>

      {/* Main Grid: IEP Accommodations & Mood Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: IEP Accommodation Manager */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b pb-4 dark:border-slate-800">
            <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-indigo-600" />
              IEP & Accessibility Accommodations
            </h2>
            <button
              onClick={() => speakText(`Managing accessibility accommodations for ${activeStudent.name}`)}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              <Volume2 className="w-3.5 h-3.5" /> Read
            </button>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
            Active features configured for {activeStudent.name}&apos;s learning sessions:
          </p>

          <div className="space-y-3">
            {studentAccommodations.map((acc, idx) => (
              <div
                key={idx}
                className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{acc}</span>
                </div>
                <span className="text-xs bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold px-2.5 py-0.5 rounded-lg">
                  Active
                </span>
              </div>
            ))}
          </div>

          {/* Add custom accommodation input */}
          <div className="pt-2 flex gap-2">
            <input
              type="text"
              value={newAccommodation}
              onChange={(e) => setNewAccommodation(e.target.value)}
              placeholder="Add custom IEP requirement (e.g., 5-min sensory break)..."
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white px-4 py-2.5 rounded-2xl text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
            <button
              onClick={handleAddAccommodation}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2.5 rounded-2xl text-xs flex items-center gap-1 shadow whitespace-nowrap"
            >
              <PlusCircle className="w-4 h-4" /> Add
            </button>
          </div>
        </div>

        {/* Right Column: Sensory & Emotional Mood Tracker */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b pb-4 dark:border-slate-800">
            <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Heart className="w-5 h-5 text-pink-500" />
              Sensory & Mood Tracker
            </h2>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
            Log {activeStudent.name}&apos;s current emotional state during learning:
          </p>

          {/* Mood Quick Log Buttons */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "😃 Excited", color: "hover:bg-amber-100 text-amber-900 border-amber-300" },
              { label: "😌 Calm", color: "hover:bg-emerald-100 text-emerald-900 border-emerald-300" },
              { label: "🤔 Focused", color: "hover:bg-indigo-100 text-indigo-900 border-indigo-300" },
              { label: "😴 Tired", color: "hover:bg-purple-100 text-purple-900 border-purple-300" },
            ].map((m) => (
              <button
                key={m.label}
                onClick={() => handleLogMood(m.label)}
                className={`py-2 px-3 rounded-xl border font-bold text-xs bg-slate-50 dark:bg-slate-800 ${m.color} transition-all`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Log History list */}
          <div className="space-y-2 pt-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Recent Mood Log</span>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {moodLog.map((entry, idx) => (
                <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl text-xs space-y-1">
                  <div className="flex items-center justify-between font-bold">
                    <span>{entry.mood}</span>
                    <span className="text-slate-400 text-[10px]">{entry.time}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 font-medium">{entry.note}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
