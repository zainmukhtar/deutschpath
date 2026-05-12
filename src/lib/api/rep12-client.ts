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
    this.baseURL = process.env.NEXT_PUBLIC_REP12_API_URL || "https://german-language.onrender.com";
    this.apiKey = process.env.REP12_API_KEY || "";

    this.client = axios.create({
      baseURL: this.baseURL,
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": this.apiKey,
      },
      timeout: 10000,
    });
  }

  /**
   * Get vocabulary words by CEFR level
   */
  async getVocabularyByLevel(level: "A1" | "A2" | "B1" | "B2" | "C1") {
    try {
      const levelParam = level.toLowerCase();
      const response = await this.client.get<any>(`/vocab`, {
        params: { level: levelParam, limit: 100 },
      });
      
      // Transform API response to match our types
      return (response.data.data || []).map((item: any) => ({
        id: item.id || `${item.german}-${Math.random()}`,
        word: item.german,
        translation: item.english,
        partOfSpeech: item.pos || "noun",
        cefrLevel: level,
        examples: item.example_de ? [`${item.example_de} (${item.example_en})`] : [],
        audio: item.audio_url || undefined,
      }));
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
      const response = await this.client.get<any>(`/vocab/${wordId}`);
      const item = response.data.data;
      
      return {
        id: item.id || wordId,
        word: item.german,
        translation: item.english,
        partOfSpeech: item.pos || "noun",
        cefrLevel: (item.level || "A1").toUpperCase() as any,
        examples: item.example_de ? [`${item.example_de} (${item.example_en})`] : [],
        audio: item.audio_url || undefined,
      };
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
      const response = await this.client.get<any>("/vocab/search", {
        params: { q: query, limit: 50 },
      });
      
      return (response.data.data || []).map((item: any) => ({
        id: item.id || `${item.german}-${Math.random()}`,
        word: item.german,
        translation: item.english,
        partOfSpeech: item.pos || "noun",
        cefrLevel: (item.level || "A1").toUpperCase() as any,
        examples: item.example_de ? [`${item.example_de} (${item.example_en})`] : [],
        audio: item.audio_url || undefined,
      }));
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
      const levelParam = level.toLowerCase();
      const response = await this.client.get<any>("/grammar", {
        params: { level: levelParam, limit: 50 },
      });
      
      return (response.data.data || []).map((item: any) => ({
        id: item.id || `grammar-${Math.random()}`,
        title: item.title || item.rule,
        description: item.description || "",
        cefrLevel: level,
        explanation: item.explanation || item.description || "",
        examples: item.examples || [],
      }));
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
      const response = await this.client.get<any>(`/grammar/${ruleId}`);
      const item = response.data.data;
      
      return {
        id: item.id || ruleId,
        title: item.title || item.rule,
        description: item.description || "",
        cefrLevel: (item.level || "A1").toUpperCase() as any,
        explanation: item.explanation || item.description || "",
        examples: item.examples || [],
      };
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
      const levelParam = level.toLowerCase();
      const response = await this.client.get<any>("/sentences", {
        params: { level: levelParam, limit: 50 },
      });
      
      return (response.data.data || []).map((item: any) => ({
        id: item.id || `sentence-${Math.random()}`,
        german: item.german || item.sentence_de,
        english: item.english || item.sentence_en,
        cefrLevel: level,
        audio: item.audio_url || undefined,
      }));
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
      const response = await this.client.get<any>(`/sentences/${sentenceId}`);
      const item = response.data.data;
      
      return {
        id: item.id || sentenceId,
        german: item.german || item.sentence_de,
        english: item.english || item.sentence_en,
        cefrLevel: (item.level || "A1").toUpperCase() as any,
        audio: item.audio_url || undefined,
      };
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
      // For demo purposes, we'll construct a lesson from vocabulary + grammar + sentences
      const [vocab, grammar, sentences] = await Promise.all([
        this.getVocabularyByLevel("A1"),
        this.getGrammarByLevel("A1"),
        this.getSentencesByLevel("A1"),
      ]);

      return {
        id: lessonId,
        title: `German Lesson - ${lessonId}`,
        description: "Learn German basics with vocabulary, grammar, and sentences",
        cefrLevel: "A1" as const,
        vocabulary: vocab.slice(0, 20),
        grammarRules: grammar.slice(0, 5),
        sentences: sentences.slice(0, 10),
      };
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
      const [vocab, grammar, sentences] = await Promise.all([
        this.getVocabularyByLevel(level),
        this.getGrammarByLevel(level),
        this.getSentencesByLevel(level),
      ]);

      // Create a mock lesson from the data
      const lessons: Lesson[] = [
        {
          id: `lesson-${level}-1`,
          title: `${level} Basics`,
          description: `Learn ${level} level German fundamentals`,
          cefrLevel: level,
          vocabulary: vocab.slice(0, 30),
          grammarRules: grammar.slice(0, 8),
          sentences: sentences.slice(0, 15),
        },
      ];

      return lessons;
    } catch (error) {
      console.error(`Error fetching lessons for level ${level}:`, error);
      throw error;
    }
  }
}

export const rep12Client = new Rep12Client();
