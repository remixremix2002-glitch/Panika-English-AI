export enum AppView {
  HOME = 'HOME',
  CHAT = 'CHAT',
  LESSON = 'LESSON',
  QUIZ = 'QUIZ'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  corrections?: string;
}

export interface LessonSection {
  heading: string;
  content: string;
}

export interface Lesson {
  title: string;
  level: string;
  sections: LessonSection[];
  summary: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface Quiz {
  topic: string;
  questions: QuizQuestion[];
}

export interface UserProfile {
  name: string;
  xp: number;
  level: number;
  streak: number;
  isPremium: boolean;
}