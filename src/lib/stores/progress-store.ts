import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface UserProgress {
  wordId: string;
  isLearned: boolean;
  isMastered: boolean;
  lastReviewedAt: Date;
  reviewCount: number;
}

interface ProgressStore {
  progress: Record<string, UserProgress>;
  learnedWords: Set<string>;
  masteredWords: Set<string>;

  // Actions
  markWordAsLearned: (wordId: string) => void;
  unmarkWordAsLearned: (wordId: string) => void;
  toggleWordAsMastered: (wordId: string) => void;
  getWordProgress: (wordId: string) => UserProgress | undefined;
  isWordLearned: (wordId: string) => boolean;
  isWordMastered: (wordId: string) => boolean;
  getStats: () => {
    totalLearned: number;
    totalMastered: number;
  };
  clearProgress: () => void;
}

export const useProgressStore = create<ProgressStore>()(
  persist(
    (set, get) => ({
      progress: {},
      learnedWords: new Set(),
      masteredWords: new Set(),

      markWordAsLearned: (wordId: string) => {
        set((state) => {
          const updated = { ...state.progress };
          const current = updated[wordId] || {
            wordId,
            isLearned: false,
            isMastered: false,
            lastReviewedAt: new Date(),
            reviewCount: 0,
          };

          updated[wordId] = {
            ...current,
            isLearned: true,
            lastReviewedAt: new Date(),
            reviewCount: current.reviewCount + 1,
          };

          return {
            progress: updated,
            learnedWords: new Set([...state.learnedWords, wordId]),
          };
        });
      },

      unmarkWordAsLearned: (wordId: string) => {
        set((state) => {
          const updated = { ...state.progress };
          if (updated[wordId]) {
            updated[wordId].isLearned = false;
          }
          const newLearned = new Set(state.learnedWords);
          newLearned.delete(wordId);
          return {
            progress: updated,
            learnedWords: newLearned,
          };
        });
      },

      toggleWordAsMastered: (wordId: string) => {
        set((state) => {
          const updated = { ...state.progress };
          const current = updated[wordId] || {
            wordId,
            isLearned: false,
            isMastered: false,
            lastReviewedAt: new Date(),
            reviewCount: 0,
          };

          const newMasteredState = !current.isMastered;
          updated[wordId] = {
            ...current,
            isMastered: newMasteredState,
            isLearned: newMasteredState || current.isLearned, // If mastered, also mark as learned
            lastReviewedAt: new Date(),
            reviewCount: current.reviewCount + 1,
          };

          const newMastered = new Set(state.masteredWords);
          if (newMasteredState) {
            newMastered.add(wordId);
          } else {
            newMastered.delete(wordId);
          }

          return {
            progress: updated,
            masteredWords: newMastered,
            learnedWords: new Set([...state.learnedWords, wordId]), // Always add to learned if mastering
          };
        });
      },

      getWordProgress: (wordId: string) => {
        return get().progress[wordId];
      },

      isWordLearned: (wordId: string) => {
        return get().learnedWords.has(wordId);
      },

      isWordMastered: (wordId: string) => {
        return get().masteredWords.has(wordId);
      },

      getStats: () => {
        const state = get();
        return {
          totalLearned: state.learnedWords.size,
          totalMastered: state.masteredWords.size,
        };
      },

      clearProgress: () => {
        set({
          progress: {},
          learnedWords: new Set(),
          masteredWords: new Set(),
        });
      },
    }),
    {
      name: "deutsch-progress-storage",
      storage: createJSONStorage(() => localStorage),
      // Custom serialization for Sets
      partialize: (state: ProgressStore) => ({
        progress: state.progress,
        learnedWords: Array.from(state.learnedWords),
        masteredWords: Array.from(state.masteredWords),
      }),
    } as any
  )
);

// Helper hook to sync Sets after hydration
export function useProgressStoreHydration() {
  const store = useProgressStore();

  // Hydrate Sets from persisted arrays
  if (typeof store.learnedWords === "object" && !("has" in store.learnedWords)) {
    const state = useProgressStore.getState() as any;
    state.learnedWords = new Set(state.learnedWords || []);
    state.masteredWords = new Set(state.masteredWords || []);
  }

  return store;
}
