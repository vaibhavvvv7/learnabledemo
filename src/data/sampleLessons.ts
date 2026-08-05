export interface QuizOption {
  id: string;
  text: string;
  icon?: string;
  isCorrect: boolean;
  explanation: string;
}

export interface QuizQuestion {
  id: string;
  questionText: string;
  options: QuizOption[];
  hint: string;
}

export interface LessonStep {
  stepNumber: number;
  title: string;
  visualIcon: string;
  textContent: string;
  audioNarration: string;
  simplifiedSummary: string;
  handsOnIdea: string;
}

export interface Lesson {
  id: string;
  title: string;
  subject: string;
  eyebrow: string;
  estimatedMinutes: number;
  badgeIcon: string;
  themeColor: string;
  heroIllustration: string;
  description: string;
  steps: LessonStep[];
  quiz: QuizQuestion[];
  parentTip: string;
}

export const SAMPLE_LESSONS: Lesson[] = [
  {
    id: "plant-seeds",
    title: "How Does a Seed Grow?",
    subject: "Nature & Science",
    eyebrow: "Botany Adventure",
    estimatedMinutes: 10,
    badgeIcon: "🌱",
    themeColor: "emerald",
    heroIllustration: "sun-hill-flower",
    description: "Explore the magic journey of a tiny seed waking up, drinking water, and sprouting into a vibrant plant!",
    steps: [
      {
        stepNumber: 1,
        title: "The Sleeping Seed",
        visualIcon: "🌰",
        textContent: "Inside every tiny seed is a baby plant waiting to wake up. It stays safe underground in cozy soil.",
        audioNarration: "Imagine you are holding a tiny acorn or bean seed in your hand. Deep underground, that seed is resting and waiting for two magical ingredients: sunlight and water!",
        simplifiedSummary: "Seeds rest safe in dirt until they get water and warmth.",
        handsOnIdea: "Feel a dry bean seed with your fingers. Is it hard or soft? Place it on a wet paper towel."
      },
      {
        stepNumber: 2,
        title: "Drinking Fresh Water",
        visualIcon: "🌧️",
        textContent: "Rain falls! The seed absorbs water, grows plump, and bursts open its outer seed coat.",
        audioNarration: "When rain soaks into the soil, the seed drinks it all up! The outer shell gets soft and pops open so tiny roots can stretch downward.",
        simplifiedSummary: "Water makes the seed swell and pop open.",
        handsOnIdea: "Sprinkle a few drops of water on a dry sponge and watch how it expands."
      },
      {
        stepNumber: 3,
        title: "Reaching for the Sun",
        visualIcon: "🌻",
        textContent: "Roots push down into the soil for nutrients, while green leaves stretch upward to catch golden sunlight!",
        audioNarration: "The roots act like tiny drinking straws pulling water from the earth, while green leaves act like solar panels soaking up sunlight!",
        simplifiedSummary: "Roots go down for water. Leaves go up for sun.",
        handsOnIdea: "Stand tall, reach your feet down like deep roots, and stretch your arms up high like leaves catching the sun!"
      }
    ],
    quiz: [
      {
        id: "q1",
        questionText: "What two things does a seed need to wake up and start growing?",
        hint: "Think about what falls from clouds and what shines bright in the sky!",
        options: [
          { id: "a", text: "Ice cream & toys", icon: "🍦", isCorrect: false, explanation: "Yummy, but seeds prefer nature's drinks!" },
          { id: "b", text: "Water & Sunlight", icon: "☀️", isCorrect: true, explanation: "Spot on! Water softens the coat and sun feeds the leaves." },
          { id: "c", text: "Wind & Flashlights", icon: "🔦", isCorrect: false, explanation: "Flashlights are cozy, but sunlight has real plant energy!" }
        ]
      },
      {
        id: "q2",
        questionText: "Which direction do plant roots grow?",
        hint: "Roots drink water deep beneath the ground.",
        options: [
          { id: "a", text: "Up into the clouds", icon: "☁️", isCorrect: false, explanation: "Leaves grow up, but roots go down!" },
          { id: "b", text: "Down into the cozy soil", icon: "🪴", isCorrect: true, explanation: "Awesome! Roots dig down like anchors to hold the plant steady." }
        ]
      }
    ],
    parentTip: "Accommodation Idea: Place a wet bean inside a clear zip bag on a window. Your learner can observe daily root growth visually and tactilely."
  },
  {
    id: "solar-system",
    title: "Journey to the Solar System",
    subject: "Space & Astronomy",
    eyebrow: "Cosmic Odyssey",
    estimatedMinutes: 15,
    badgeIcon: "🪐",
    themeColor: "indigo",
    heroIllustration: "space-planets",
    description: "Blast off into space! Orbit giant gas planets, feel cosmic gravity, and meet our home planet Earth.",
    steps: [
      {
        stepNumber: 1,
        title: "The Sun is Our Star",
        visualIcon: "☀️",
        textContent: "The Sun is a giant, glowing ball of hot energy at the center of our solar system.",
        audioNarration: "Look up at the center of space. The Sun is so huge that over one million Earths could fit inside it! Its gravity holds all eight planets in a giant cosmic dance.",
        simplifiedSummary: "The Sun is a huge glowing star that holds the planets together.",
        handsOnIdea: "Hold a heavy flashlight in the center of a dark room while spinning around like a planet!"
      },
      {
        stepNumber: 2,
        title: "The Rocky Inner Planets",
        visualIcon: "🌍",
        textContent: "Mercury, Venus, Earth, and Mars are made of solid rock and metal.",
        audioNarration: "Mercury is closest and super hot. Venus is covered in thick clouds. Earth is our blue marble home with fresh oceans, and Mars is the dusty red planet!",
        simplifiedSummary: "Earth and Mars are rocky planets close to the Sun.",
        handsOnIdea: "Roll a small piece of clay into a ball to represent rocky Earth."
      },
      {
        stepNumber: 3,
        title: "The Gas Giants & Rings",
        visualIcon: "🪐",
        textContent: "Jupiter and Saturn are massive planets made of swirling gases and shiny ice rings.",
        audioNarration: "Jupiter is the king of planets with a storm bigger than Earth! Saturn wears magnificent rings made of sparkling ice, rocks, and space dust.",
        simplifiedSummary: "Saturn has ice rings and Jupiter is the biggest planet.",
        handsOnIdea: "Spin a hula hoop or paper ring around a ball to build Saturn's rings!"
      }
    ],
    quiz: [
      {
        id: "q1",
        questionText: "Which planet is famous for its bright, sparkling ice rings?",
        hint: "It wears a cosmic crown made of ice and dust!",
        options: [
          { id: "a", text: "Saturn", icon: "🪐", isCorrect: true, explanation: "Bingo! Saturn's rings are millions of miles wide!" },
          { id: "b", text: "Mercury", icon: "🌑", isCorrect: false, explanation: "Mercury is small and rocky without rings." }
        ]
      }
    ],
    parentTip: "Sensory Tip: Turn off harsh overhead lights and play soft background cosmic white noise for learners sensitive to noise or brightness."
  },
  {
    id: "pizza-fractions",
    title: "Pizza Math & Visual Fractions",
    subject: "Mathematics",
    eyebrow: "Practical Math",
    estimatedMinutes: 12,
    badgeIcon: "🍕",
    themeColor: "amber",
    heroIllustration: "pizza-fractions",
    description: "Slice up delicious virtual pizzas to master halves, quarters, and equal parts visually!",
    steps: [
      {
        stepNumber: 1,
        title: "What is a Whole?",
        visualIcon: "🟡",
        textContent: "A whole pizza has 1 complete piece before anyone cuts it.",
        audioNarration: "Imagine a hot, fresh round pizza fresh out of the oven. When nobody has taken a slice yet, we call it 1 whole pizza!",
        simplifiedSummary: "1 Whole = the complete pizza with zero slices missing.",
        handsOnIdea: "Trace a full circle on paper using a cup."
      },
      {
        stepNumber: 2,
        title: "Halves (1/2)",
        visualIcon: "🌓",
        textContent: "Cut straight down the middle to make 2 equal slices. Each slice is 1/2 (one-half).",
        audioNarration: "If you share equally with a friend, slice right down the middle! Now there are 2 equal parts. You get 1 out of 2 parts, written as 1/2.",
        simplifiedSummary: "Cut in half = 2 equal pieces (1/2).",
        handsOnIdea: "Fold your paper circle exactly in half so the edges line up!"
      }
    ],
    quiz: [
      {
        id: "q1",
        questionText: "If you cut a whole pie into 2 equal parts and eat 1 slice, what fraction did you eat?",
        hint: "1 piece eaten out of 2 total pieces.",
        options: [
          { id: "a", text: "1/2 (One-Half)", icon: "🍕", isCorrect: true, explanation: "Perfect! 1 out of 2 equal parts is 1/2!" },
          { id: "b", text: "10 whole pizzas", icon: "🍕🍕", isCorrect: false, explanation: "That would be a lot of pizza!" }
        ]
      }
    ],
    parentTip: "Tactile Math: Use playdough or real bread slices during lunch to practice cutting halves and quarters."
  }
];
