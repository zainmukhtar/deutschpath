import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { rep12Client } from "@/lib/api/rep12-client";
import type {
  VocabularyWord,
  GrammarRule,
  Sentence,
  Lesson,
} from "@/types/api";

// Vocabulary hooks
export function useVocabularyByLevel(level: "A1" | "A2" | "B1" | "B2" | "C1") {
  return useQuery({
    queryKey: ["vocabulary", level],
    queryFn: () => rep12Client.getVocabularyByLevel(level),
    staleTime: 1000 * 60 * 60, // 1 hour
    gcTime: 1000 * 60 * 60 * 24, // 24 hours (formerly cacheTime)
  });
}

export function useVocabularyWord(wordId: string) {
  return useQuery({
    queryKey: ["vocabulary", wordId],
    queryFn: () => rep12Client.getVocabularyWord(wordId),
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 24,
    enabled: !!wordId,
  });
}

export function useSearchVocabulary(query: string) {
  return useQuery({
    queryKey: ["vocabulary", "search", query],
    queryFn: () => rep12Client.searchVocabulary(query),
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 60,
    enabled: query.length > 0,
  });
}

// Grammar hooks
export function useGrammarByLevel(level: "A1" | "A2" | "B1" | "B2" | "C1") {
  return useQuery({
    queryKey: ["grammar", level],
    queryFn: () => rep12Client.getGrammarByLevel(level),
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 24,
  });
}

export function useGrammarRule(ruleId: string) {
  return useQuery({
    queryKey: ["grammar", ruleId],
    queryFn: () => rep12Client.getGrammarRule(ruleId),
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 24,
    enabled: !!ruleId,
  });
}

// Sentence hooks
export function useSentencesByLevel(level: "A1" | "A2" | "B1" | "B2" | "C1") {
  return useQuery({
    queryKey: ["sentences", level],
    queryFn: () => rep12Client.getSentencesByLevel(level),
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 24,
  });
}

export function useSentence(sentenceId: string) {
  return useQuery({
    queryKey: ["sentences", sentenceId],
    queryFn: () => rep12Client.getSentence(sentenceId),
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 24,
    enabled: !!sentenceId,
  });
}

// Lesson hooks
export function useLesson(lessonId: string) {
  return useQuery({
    queryKey: ["lessons", lessonId],
    queryFn: () => rep12Client.getLesson(lessonId),
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 24,
    enabled: !!lessonId,
  });
}

export function useLessonsByLevel(level: "A1" | "A2" | "B1" | "B2" | "C1") {
  return useQuery({
    queryKey: ["lessons", level],
    queryFn: () => rep12Client.getLessonsByLevel(level),
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 24,
  });
}
