"use client";

import React, { useState } from "react";
import { StudentProfile } from "../data/studentProfiles";
import { SAMPLE_LESSONS, Lesson } from "../data/sampleLessons";
import { LessonPlayer } from "./LessonPlayer";
import { useAccessibility } from "../context/AccessibilityContext";
import { 
  Flame, 
  Star, 
  Sparkles, 
  BookOpen, 
  CheckCircle, 
  Play, 
  Volume2, 
  ShieldCheck, 
  Compass
} from "lucide-react";

interface StudentHubProps {
  student: StudentProfile;
  onOpenAIGenerator: () => void;
}

export function StudentHub({ student, onOpenAIGenerator }: StudentHubProps) {
  const { speakText } = useAccessibility();
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(student.completedLessons);
  const [stars, setStars] = useState<number>(student.starsEarned);
  const [filterSubject, setFilterSubject] = useState<string>("All");

  const handleLessonComplete = (lessonId: string) => {
    if (!completedLessonIds.includes(lessonId)) {
      setCompletedLessonIds(prev => [...prev, lessonId]);
      setStars(prev => prev + 5);
    }
  };

  if (activeLesson) {
    return (
      <LessonPlayer
        lesson={activeLesson}
        student={student}
        onBack={() => setActiveLesson(null)}
        onComplete={() => handleLessonComplete(activeLesson.id)}
      />
    );
  }

  const filteredLessons = filterSubject === "All"
    ? SAMPLE_LESSONS
    : SAMPLE_LESSONS.filter(l => l.subject.includes(filterSubject));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Student Welcome Banner */}
      <div className={`bg-gradient-to-r ${student.avatarBg} text-white rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6`}>
        <div className="space-y-3 z-10 text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <span>{student.grade} Learner</span>
            <span>•</span>
            <span>{student.primaryModality} Modality</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black">
            Welcome back, {student.name}! {student.avatarIcon}
          </h1>

          <p className="text-white/90 text-sm sm:text-base max-w-xl font-medium">
            Your personalized learning path is loaded with multi-sensory lessons designed for your strengths!
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
            {student.accommodations.map((acc, idx) => (
              <span key={idx} className="bg-white/10 border border-white/30 text-white text-xs font-semibold px-2.5 py-1 rounded-lg">
                ✓ {acc}
              </span>
            ))}
          </div>
        </div>

        {/* Stats Badges */}
        <div className="flex items-center gap-4 z-10 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
          <div className="text-center px-2">
            <div className="flex items-center justify-center text-amber-300 gap-1 text-2xl font-black">
              <Flame className="w-6 h-6 fill-amber-300 text-amber-300" />
              <span>{student.streakDays}</span>
            </div>
            <span className="text-xs font-bold text-white/80 uppercase">Day Streak</span>
          </div>

          <div className="w-px h-10 bg-white/20" />

          <div className="text-center px-2">
            <div className="flex items-center justify-center text-amber-300 gap-1 text-2xl font-black">
              <Star className="w-6 h-6 fill-amber-300 text-amber-300" />
              <span>{stars}</span>
            </div>
            <span className="text-xs font-bold text-white/80 uppercase">Stars Earned</span>
          </div>
        </div>

        {/* Audio greeting button */}
        <button
          onClick={() => speakText(`Hello ${student.name}! You have a ${student.streakDays} day streak and ${stars} stars. Let's start learning!`)}
          className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full backdrop-blur-md"
          title="Read Banner"
          aria-label="Read Banner"
        >
          <Volume2 className="w-5 h-5" />
        </button>
      </div>

      {/* Main Content Area */}
      <div className="space-y-6">
        
        {/* Section Header & Filters */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Compass className="w-6 h-6 text-indigo-600" />
              Today&apos;s Learning Quests
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
              Pick a quest to start your audio, visual, and tactile learning adventure!
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 w-full sm:w-auto">
            {["All", "Science", "Space", "Math"].map((sub) => (
              <button
                key={sub}
                onClick={() => setFilterSubject(sub)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  filterSubject === sub
                    ? "bg-indigo-600 text-white shadow-md"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                }`}
              >
                {sub}
              </button>
            ))}

            <button
              onClick={onOpenAIGenerator}
              className="flex items-center gap-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-xl shadow-md hover:opacity-90 ml-auto sm:ml-0"
            >
              <Sparkles className="w-3.5 h-3.5" /> AI Custom Quest
            </button>
          </div>
        </div>

        {/* Lesson Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLessons.map((lesson) => {
            const isCompleted = completedLessonIds.includes(lesson.id);

            return (
              <article
                key={lesson.id}
                className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between space-y-4 group relative"
              >
                {isCompleted && (
                  <div className="absolute top-4 right-4 bg-emerald-500 text-white p-1 rounded-full shadow">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                )}

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-4xl group-hover:scale-110 transition-transform">
                      {lesson.badgeIcon}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-2.5 py-1 rounded-lg">
                      {lesson.estimatedMinutes} Mins
                    </span>
                  </div>

                  <div>
                    <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                      {lesson.eyebrow}
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1 leading-snug">
                      {lesson.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                    {lesson.description}
                  </p>
                </div>

                <div className="pt-4 border-t dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-semibold">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>Accessible Mode</span>
                  </div>

                  <button
                    onClick={() => {
                      speakText(`Starting ${lesson.title}`);
                      setActiveLesson(lesson);
                    }}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-md active:scale-95 transition-transform"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{isCompleted ? "Review" : "Start Quest"}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

      </div>

    </div>
  );
}
