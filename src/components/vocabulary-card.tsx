"use client";

import { VocabularyWord } from "@/types/api";
import { Volume2 } from "lucide-react";

interface VocabularyCardProps {
  word: VocabularyWord;
  onMark?: (wordId: string) => void;
}

export function VocabularyCard({ word, onMark }: VocabularyCardProps) {
  const handleAudio = () => {
    if (word.audio) {
      const audio = new Audio(word.audio);
      audio.play();
    }
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-gray-900">{word.word}</h3>
          <p className="text-sm text-gray-500 mt-1">{word.partOfSpeech}</p>
        </div>
        <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800">
          {word.cefrLevel}
        </span>
      </div>

      <p className="text-lg text-gray-700 mb-4">{word.translation}</p>

      {word.audio && (
        <button
          onClick={handleAudio}
          className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
        >
          <Volume2 size={16} />
          Hear pronunciation
        </button>
      )}

      {word.examples && word.examples.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-sm font-medium text-gray-700 mb-2">Examples:</p>
          <ul className="space-y-1 text-sm text-gray-600">
            {word.examples.map((example, idx) => (
              <li key={idx} className="italic">
                "{example}"
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
