import axios, { AxiosInstance } from "axios";
import {
  VocabularyWord,
  GrammarRule,
  Lesson,
  Sentence,
  UserProgress,
  Rep12APIResponse,
} from "@/types/api";

class Rep12Client {
  private client: AxiosInstance;
  private baseURL: string;
  private apiKey: string;

  constructor() {
    this.baseURL = process.env.NEXT_PUBLIC_REP12_API_URL || "https://api.rep12.com";
    this.apiKey = process.env.REP12_API_KEY || "";

    this.client = axios.create({
      baseURL: this.baseURL,
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${this.apiKey}`,
      },
      timeout: 10000,
    });
  }

  /**
   * Get vocabulary words by CEFR level
   */
  async getVocabularyByLevel(level: "A1" | "A2" | "B1" | "B2" | "C1") {
    try {
      const response = await this.client.get<Rep12APIResponse<VocabularyWord[]>>(
        `/vocabulary/level/${level}`
      );
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching vocabulary for level ${level}:`, error);
      throw error;
    }
  }

  /**
   * Get a specific vocabulary word
   */
  async getVocabularyWord(wordId: string) {
    try {
      const response = await this.client.get<Rep12APIResponse<VocabularyWord>>(
        `/vocabulary/${wordId}`
      );
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching vocabulary word ${wordId}:`, error);
      throw error;
    }
  }

  /**
   * Search vocabulary words
   */
  async searchVocabulary(query: string) {
    try {
      const response = await this.client.get<Rep12APIResponse<VocabularyWord[]>>(
        "/vocabulary/search",
        { params: { q: query } }
      );
      return response.data.data;
    } catch (error) {
      console.error("Error searching vocabulary:", error);
      throw error;
    }
  }

  /**
   * Get grammar rules by CEFR level
   */
  async getGrammarByLevel(level: "A1" | "A2" | "B1" | "B2" | "C1") {
    try {
      const response = await this.client.get<Rep12APIResponse<GrammarRule[]>>(
        `/grammar/level/${level}`
      );
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching grammar for level ${level}:`, error);
      throw error;
    }
  }

  /**
   * Get a specific grammar rule
   */
  async getGrammarRule(ruleId: string) {
    try {
      const response = await this.client.get<Rep12APIResponse<GrammarRule>>(
        `/grammar/${ruleId}`
      );
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching grammar rule ${ruleId}:`, error);
      throw error;
    }
  }

  /**
   * Get sentences by CEFR level
   */
  async getSentencesByLevel(level: "A1" | "A2" | "B1" | "B2" | "C1") {
    try {
      const response = await this.client.get<Rep12APIResponse<Sentence[]>>(
        `/sentences/level/${level}`
      );
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching sentences for level ${level}:`, error);
      throw error;
    }
  }

  /**
   * Get a specific sentence
   */
  async getSentence(sentenceId: string) {
    try {
      const response = await this.client.get<Rep12APIResponse<Sentence>>(
        `/sentences/${sentenceId}`
      );
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching sentence ${sentenceId}:`, error);
      throw error;
    }
  }

  /**
   * Get a lesson with all associated content
   */
  async getLesson(lessonId: string) {
    try {
      const response = await this.client.get<Rep12APIResponse<Lesson>>(
        `/lessons/${lessonId}`
      );
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching lesson ${lessonId}:`, error);
      throw error;
    }
  }

  /**
   * Get lessons by CEFR level
   */
  async getLessonsByLevel(level: "A1" | "A2" | "B1" | "B2" | "C1") {
    try {
      const response = await this.client.get<Rep12APIResponse<Lesson[]>>(
        `/lessons/level/${level}`
      );
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching lessons for level ${level}:`, error);
      throw error;
    }
  }
}

export const rep12Client = new Rep12Client();
