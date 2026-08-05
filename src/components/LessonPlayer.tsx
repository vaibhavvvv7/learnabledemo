"use client";

import React, { useState } from "react";
import { Lesson, QuizQuestion } from "../data/sampleLessons";
import { StudentProfile } from "../data/studentProfiles";
import { useAccessibility } from "../context/AccessibilityContext";
import { 
  Volume2, 
  CheckCircle, 
  XCircle, 
  HelpCircle, 
  ArrowRight, 
  ArrowLeft, 
  Award, 
  RotateCcw,
  Sparkles,
  Smile,
  Zap,
  Hand
} from "lucide-react";
import confetti from "canvas-confetti";

interface LessonPlayerProps {
  lesson: Lesson;
  student: StudentProfile;
  onBack: () => void;
  onComplete: () => void;
}

export function LessonPlayer({ lesson, student, onBack, onComplete }: LessonPlayerProps) {
  const { speakText, speakingId, stopSpeech } = useAccessibility();
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<"story" | "audio" | "simplified" | "handsOn">("story");
  
  // Quiz state
  const [inQuizMode, setInQuizMode] = useState<boolean>(false);
  const [currentQuizIndex, setCurrentQuizIndex] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isCorrectAnswer, setIsCorrectAnswer] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const currentStep = lesson.steps[currentStepIndex];
  const currentQuiz = lesson.quiz[currentQuizIndex];

  const handleNextStep = () => {
    stopSpeech();
    if (currentStepIndex < lesson.steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      // Transition to quiz mode
      setInQuizMode(true);
      speakText(`Great job completing the story! Let's answer a fun question. ${lesson.quiz[0].questionText}`);
    }
  };

  const handlePrevStep = () => {
    stopSpeech();
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const handleOptionSelect = (optionId: string) => {
    if (selectedOptionId !== null) return; // locked

    const option = currentQuiz.options.find(o => o.id === optionId);
    if (!option) return;

    setSelectedOptionId(optionId);
    if (option.isCorrect) {
      setIsCorrectAnswer(true);
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      speakText(`Woohoo! That is correct. ${option.explanation}`);
    } else {
      setIsCorrectAnswer(false);
      speakText(`Good try! ${option.explanation}`);
    }
  };

  const handleNextQuiz = () => {
    setSelectedOptionId(null);
    setIsCorrectAnswer(null);
    setShowHint(false);

    if (currentQuizIndex < lesson.quiz.length - 1) {
      setCurrentQuizIndex(prev => prev + 1);
      speakText(lesson.quiz[currentQuizIndex + 1].questionText);
    } else {
      // Finished lesson!
      setIsFinished(true);
      confetti({ particleCount: 150, spread: 100, origin: { y: 0.5 } });
      speakText(`Congratulations ${student.name}! You earned a new star badge for completing ${lesson.title}!`);
      onComplete();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      
      {/* Top Bar Navigation */}
      <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <button
          onClick={() => {
            stopSpeech();
            onBack();
          }}
          className="flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white px-3 py-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Quests
        </button>

        <div className="flex items-center gap-3">
          <span className="text-2xl">{lesson.badgeIcon}</span>
          <div>
            <h1 className="font-extrabold text-slate-900 dark:text-white text-base sm:text-lg">
              {lesson.title}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              {lesson.subject} • Step {inQuizMode ? "Quiz" : `${currentStepIndex + 1} of ${lesson.steps.length}`}
            </p>
          </div>
        </div>

        <button
          onClick={() => speakText(`${lesson.title}. ${currentStep ? currentStep.textContent : ""}`)}
          className="flex items-center gap-1.5 bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-indigo-100"
        >
          <Volume2 className="w-4 h-4" /> Listen
        </button>
      </div>

      {/* Finished Celebration State */}
      {isFinished ? (
        <div className="bg-gradient-to-b from-indigo-900 via-purple-900 to-slate-950 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl border-4 border-amber-400">
          <div className="w-24 h-24 mx-auto rounded-full bg-amber-400 text-slate-950 flex items-center justify-center text-5xl shadow-lg shadow-amber-400/50 animate-bounce">
            🌟
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-amber-300">
            Quest Completed!
          </h2>
          <p className="text-lg text-slate-200 max-w-lg mx-auto font-medium">
            You did an incredible job, <strong className="text-amber-300">{student.name}</strong>! You mastered <span className="underline decoration-amber-400">{lesson.title}</span> and earned a new learning badge!
          </p>

          <div className="flex items-center justify-center gap-4 pt-4">
            <button
              onClick={() => {
                setIsFinished(false);
                setInQuizMode(false);
                setCurrentStepIndex(0);
                setCurrentQuizIndex(0);
              }}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-bold px-6 py-3 rounded-2xl border border-slate-700"
            >
              <RotateCcw className="w-5 h-5" /> Repeat Lesson
            </button>

            <button
              onClick={onBack}
              className="flex items-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-black px-8 py-3 rounded-2xl shadow-xl transform hover:scale-105 transition-transform"
            >
              <Sparkles className="w-5 h-5" /> Continue Learning
            </button>
          </div>
        </div>
      ) : !inQuizMode ? (
        /* Lesson Steps Mode */
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
          
          {/* Multi-Sensory Modality Selector */}
          <div className="flex flex-wrap gap-2 border-b pb-4 dark:border-slate-800">
            <button
              onClick={() => setActiveTab("story")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === "story"
                  ? "bg-indigo-600 text-white shadow-md"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              }`}
            >
              <span>📖 Visual Story</span>
            </button>

            <button
              onClick={() => {
                setActiveTab("audio");
                speakText(currentStep.audioNarration, "audio-tab");
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === "audio"
                  ? "bg-purple-600 text-white shadow-md"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              }`}
            >
              <Volume2 className="w-4 h-4" />
              <span>♫ Audio Storytelling</span>
            </button>

            <button
              onClick={() => setActiveTab("simplified")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === "simplified"
                  ? "bg-emerald-600 text-white shadow-md"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>🧠 Chunked Summary</span>
            </button>

            <button
              onClick={() => setActiveTab("handsOn")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === "handsOn"
                  ? "bg-amber-500 text-slate-950 shadow-md"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              }`}
            >
              <Hand className="w-4 h-4" />
              <span>✋ Hands-On Activity</span>
            </button>
          </div>

          {/* Active Content Display */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center min-h-[300px]">
            {/* Visual Icon Illustration */}
            <div className="md:col-span-5 flex flex-col items-center justify-center p-8 bg-slate-50 dark:bg-slate-800/60 rounded-3xl border border-slate-200/80 dark:border-slate-800">
              <div className="text-8xl transform hover:scale-110 transition-transform cursor-pointer drop-shadow-lg select-none">
                {currentStep.visualIcon}
              </div>
              <span className="mt-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Step {currentStep.stepNumber} Illustration
              </span>
            </div>

            {/* Content Text Box */}
            <div className="md:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                {currentStep.title}
              </h2>

              {activeTab === "story" && (
                <div 
                  className={`p-4 rounded-2xl transition-all ${
                    speakingId === "step-text" 
                      ? "bg-amber-100 dark:bg-amber-950/60 border-2 border-amber-400 shadow-md" 
                      : "bg-slate-50 dark:bg-slate-800/40"
                  }`}
                >
                  <p className="text-base sm:text-lg text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                    {currentStep.textContent}
                  </p>
                  <button
                    onClick={() => speakText(currentStep.textContent, "step-text")}
                    className="mt-3 flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> Read story aloud
                  </button>
                </div>
              )}

              {activeTab === "audio" && (
                <div className="p-5 bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 rounded-2xl space-y-3">
                  <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300 font-bold text-sm">
                    <Volume2 className="w-5 h-5 animate-pulse" /> Audio Narration Mode
                  </div>
                  <p className="text-base text-slate-800 dark:text-slate-200 leading-relaxed font-medium italic">
                    &ldquo;{currentStep.audioNarration}&rdquo;
                  </p>
                  <button
                    onClick={() => speakText(currentStep.audioNarration, "audio-narrate")}
                    className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2 shadow"
                  >
                    <Volume2 className="w-4 h-4" /> Play Voice Narration
                  </button>
                </div>
              )}

              {activeTab === "simplified" && (
                <div className="p-5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl space-y-3">
                  <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-bold text-sm">
                    <Zap className="w-5 h-5" /> Cognitive Focus Highlight
                  </div>
                  <p className="text-lg text-slate-900 dark:text-emerald-100 font-black leading-snug">
                    {currentStep.simplifiedSummary}
                  </p>
                </div>
              )}

              {activeTab === "handsOn" && (
                <div className="p-5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-2xl space-y-3">
                  <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-bold text-sm">
                    <Hand className="w-5 h-5" /> Home Sensory & Tactile Activity
                  </div>
                  <p className="text-base text-slate-800 dark:text-slate-200 font-medium">
                    {currentStep.handsOnIdea}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Progress Bar & Step Control Buttons */}
          <div className="pt-6 border-t dark:border-slate-800 flex items-center justify-between">
            <button
              onClick={handlePrevStep}
              disabled={currentStepIndex === 0}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-sm transition-all ${
                currentStepIndex === 0
                  ? "opacity-40 cursor-not-allowed bg-slate-100 dark:bg-slate-800 text-slate-400"
                  : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
              }`}
            >
              <ArrowLeft className="w-4 h-4" /> Previous
            </button>

            <div className="flex items-center gap-2">
              {lesson.steps.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-3 h-3 rounded-full transition-all ${
                    idx === currentStepIndex
                      ? "bg-indigo-600 w-8"
                      : idx < currentStepIndex
                      ? "bg-emerald-500"
                      : "bg-slate-200 dark:bg-slate-700"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNextStep}
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-black px-6 py-2.5 rounded-2xl shadow-lg shadow-indigo-500/25 active:scale-95 transition-all"
            >
              <span>{currentStepIndex === lesson.steps.length - 1 ? "Start Activity Quiz" : "Next Step"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      ) : (
        /* Quiz & Activity Mode */
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b pb-4 dark:border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Interactive Quiz Challenge ({currentQuizIndex + 1} of {lesson.quiz.length})
            </span>
            
            <button
              onClick={() => speakText(currentQuiz.questionText)}
              className="text-xs bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold px-3 py-1 rounded-xl flex items-center gap-1.5"
            >
              <Volume2 className="w-3.5 h-3.5" /> Read Question
            </button>
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
            {currentQuiz.questionText}
          </h3>

          {/* Options Grid */}
          <div className="grid grid-cols-1 gap-3 pt-2">
            {currentQuiz.options.map((option) => {
              const isSelected = selectedOptionId === option.id;

              let buttonStyle = "bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-indigo-400";
              if (isSelected) {
                if (option.isCorrect) {
                  buttonStyle = "bg-emerald-50 dark:bg-emerald-950/80 border-2 border-emerald-500 text-emerald-950 dark:text-emerald-100 font-bold";
                } else {
                  buttonStyle = "bg-red-50 dark:bg-red-950/80 border-2 border-red-500 text-red-950 dark:text-red-100 font-bold";
                }
              }

              return (
                <button
                  key={option.id}
                  onClick={() => handleOptionSelect(option.id)}
                  disabled={selectedOptionId !== null}
                  className={`p-4 rounded-2xl border text-left flex items-center justify-between transition-all transform active:scale-98 ${buttonStyle}`}
                >
                  <div className="flex items-center gap-3">
                    {option.icon && <span className="text-2xl">{option.icon}</span>}
                    <span className="text-base sm:text-lg font-bold">{option.text}</span>
                  </div>

                  {isSelected && (
                    <div>
                      {option.isCorrect ? (
                        <CheckCircle className="w-6 h-6 text-emerald-500" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-500" />
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Hint & Feedback area */}
          <div className="flex items-center justify-between pt-4">
            <button
              onClick={() => {
                setShowHint(true);
                speakText(`Hint: ${currentQuiz.hint}`);
              }}
              className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
            >
              <HelpCircle className="w-4 h-4" /> Need a hint?
            </button>

            {selectedOptionId && (
              <button
                onClick={handleNextQuiz}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-black px-6 py-2.5 rounded-2xl shadow-lg flex items-center gap-2 animate-bounce"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {showHint && (
            <div className="p-3 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-xl text-xs font-medium text-amber-900 dark:text-amber-200">
              💡 <strong>Hint:</strong> {currentQuiz.hint}
            </div>
          )}

        </div>
      )}

      {/* Parent Accommodation Footer Note */}
      <div className="p-4 bg-indigo-50/70 dark:bg-slate-800/40 rounded-2xl border border-indigo-100 dark:border-slate-800 text-xs text-indigo-900 dark:text-slate-300 font-medium flex items-center gap-2">
        <span>💡 <strong>Educator Accommodation Note:</strong> {lesson.parentTip}</span>
      </div>

    </div>
  );
}
