// Types for rep12.com API responses
export interface VocabularyWord {
  id: string;
  word: string;
  translation: string;
  partOfSpeech: string;
  cefrLevel: "A1" | "A2" | "B1" | "B2" | "C1";
  examples: string[];
  image?: string;
  audio?: string;
}

export interface GrammarRule {
  id: string;
  title: string;
  description: string;
  cefrLevel: "A1" | "A2" | "B1" | "B2" | "C1";
  explanation: string;
  examples: string[];
}

export interface Sentence {
  id: string;
  german: string;
  english: string;
  cefrLevel: "A1" | "A2" | "B1" | "B2" | "C1";
  audio?: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  cefrLevel: "A1" | "A2" | "B1" | "B2" | "C1";
  vocabulary: VocabularyWord[];
  grammarRules: GrammarRule[];
  sentences: Sentence[];
}

export interface UserProgress {
  userId: string;
  lessonId: string;
  wordId: string;
  completed: boolean;
  mastered: boolean;
  reviewCount: number;
  lastReviewDate: Date;
}

export interface Rep12APIResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
