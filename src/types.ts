export interface Question {
  id: string;
  text: string;
  translatedText?: string;
  options: { [key: string]: string };
  translatedOptions?: { [key: string]: string };
  correctAnswer: string;
  explanation: string;
  translatedExplanation?: string;
  category: string;
  part: 5 | 6 | 7;
  passage?: string; // For Part 6 & 7
  translatedPassage?: string;
  passageImage?: string; // URL or Base64 for Part 7 images
}

export interface Test {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
  createdAt: number;
  userId: string;
  isPublic?: boolean;
}

export interface TestAttempt {
  id: string;
  testId: string;
  userId: string;
  score: number;
  totalQuestions: number;
  timeSpent: number; // in seconds
  answers: { [questionId: string]: string };
  feedback: string;
  completedAt: number;
}

export interface UserProgress {
  userId: string;
  totalTestsTaken: number;
  averageScore: number;
  improvementAreas: string[];
}
