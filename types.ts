export type TopicId = 'gender' | 'agreement' | 'articles' | 'accents' | 'exceptions';

export interface Example {
  id: string;
  spanish: string;
  translation: string;
  logic: string;
}

export interface Mistake {
  id: string;
  incorrect: string;
  correct: string;
  explanation: string;
}

export interface LessonContent {
  title: string;
  description: string;
  logicOverview: string;
  subtopics: {
    title: string;
    description: string;
    examples: Example[];
  }[];
  commonMistakes: Mistake[];
}

export interface SortingItem {
  id: string;
  word: string;
  category: string; // 'masculine' | 'feminine'
  hint: string;
  explanation: string;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface AccentItem {
  id: string;
  word: string; // original word with accents
  unaccented: string; // word without tilde
  syllables: string[]; // ['es', 'tu', 'dian', 'te'] or ['co', 'ra', 'zón']
  stressedSyllableIndex: number; // 0-indexed index of stressed syllable in unaccented
  needsTilde: boolean;
  classification: 'aguda' | 'llana' | 'esdrújula' | 'sobresdrújula';
  explanation: string;
}

export interface TopicExercise {
  sorting?: SortingItem[];
  questions?: Question[];
  accents?: AccentItem[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}

export interface GrammarAnalysis {
  sentence: string;
  isCorrect: boolean;
  score: number; // 0 to 100
  analysis: {
    category: string;
    status: 'correct' | 'warning' | 'error';
    feedback: string;
  }[];
  explanation: string;
  suggestions: string[];
}
