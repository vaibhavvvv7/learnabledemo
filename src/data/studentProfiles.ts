export interface StudentProfile {
  id: string;
  name: string;
  age: number;
  grade: string;
  avatarBg: string;
  avatarIcon: string;
  accommodations: string[];
  primaryModality: "Visual" | "Auditory" | "Tactile" | "Simplified";
  streakDays: number;
  starsEarned: number;
  completedLessons: string[];
}

export const STUDENT_PROFILES: StudentProfile[] = [
  {
    id: "leo",
    name: "Leo Miller",
    age: 8,
    grade: "3rd Grade",
    avatarBg: "from-amber-400 to-orange-500",
    avatarIcon: "🦁",
    accommodations: ["ADHD Focus Breaks", "Dyslexic Font Enabled", "Visual Story Cards"],
    primaryModality: "Visual",
    streakDays: 5,
    starsEarned: 24,
    completedLessons: ["plant-seeds"],
  },
  {
    id: "maya",
    name: "Maya Chen",
    age: 11,
    grade: "5th Grade",
    avatarBg: "from-purple-500 to-indigo-600",
    avatarIcon: "🎨",
    accommodations: ["Screen Reader Audio", "High Contrast Theme", "Audio Answer Option"],
    primaryModality: "Auditory",
    streakDays: 12,
    starsEarned: 48,
    completedLessons: ["plant-seeds", "solar-system"],
  },
  {
    id: "sam",
    name: "Sam Taylor",
    age: 6,
    grade: "1st Grade",
    avatarBg: "from-emerald-400 to-teal-600",
    avatarIcon: "🚀",
    accommodations: ["Calm Colors / Reduced Motion", "Chunked Steps", "Tactile Prompts"],
    primaryModality: "Simplified",
    streakDays: 3,
    starsEarned: 15,
    completedLessons: [],
  },
];
