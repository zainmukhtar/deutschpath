"use client";

import { VocabularyWord } from "@/types/api";
import { Volume2, CheckCircle2, Circle } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

interface FlashcardProps {
  word: VocabularyWord;
  onMark?: (wordId: string, mastered: boolean) => void;
  isMastered?: boolean;
  isLearned?: boolean;
}

export function Flashcard({
  word,
  onMark,
  isMastered = false,
  isLearned = false,
}: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleAudio = () => {
    if (word.audio) {
      const audio = new Audio(word.audio);
      audio.play();
    }
  };

  const handleMarkMastered = () => {
    onMark?.(word.id, !isMastered);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Flashcard */}
      <motion.div
        onClick={() => setIsFlipped(!isFlipped)}
        className="w-full max-w-md h-64 cursor-pointer perspective"
        whileHover={{ scale: 1.02 }}
      >
        <motion.div
          className="relative w-full h-full"
          initial={false}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6 }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Front - German Word */}
          <div
            className="absolute w-full h-full bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl shadow-lg p-8 flex flex-col items-center justify-center text-white"
            style={{ backfaceVisibility: "hidden" }}
          >
            <p className="text-sm font-semibold text-blue-200 mb-4">Guess the translation</p>
            <p className="text-5xl font-bold text-center mb-6">{word.word}</p>
            <p className="text-sm text-blue-100">
              {word.partOfSpeech} • {word.cefrLevel}
            </p>
          </div>

          {/* Back - Translation */}
          <div
            className="absolute w-full h-full bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl shadow-lg p-8 flex flex-col items-center justify-center text-white"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <p className="text-sm font-semibold text-purple-200 mb-4">Translation</p>
            <p className="text-5xl font-bold text-center mb-6">{word.translation}</p>
            {word.audio && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAudio();
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white/20 backdrop-blur-md px-4 py-2 text-sm font-medium text-white hover:bg-white/30 transition-colors"
              >
                <Volume2 size={18} />
                Hear it
              </button>
            )}
          </div>
        </motion.div>
      </motion.div>

      {/* Card Info */}
      <p className="text-center text-gray-600 text-sm">Click card to reveal translation</p>

      {/* Action Buttons */}
      <div className="flex gap-4 w-full max-w-md">
        {/* Mark as Learned Button */}
        <button
          onClick={() => onMark?.(word.id, isMastered)}
          className={`flex-1 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 font-medium transition-all ${
            isLearned
              ? "bg-green-100 text-green-700 hover:bg-green-200"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          <CheckCircle2 size={20} />
          {isLearned ? "Learned" : "Mark Learned"}
        </button>

        {/* Mark as Mastered Button */}
        <button
          onClick={handleMarkMastered}
          className={`flex-1 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 font-medium transition-all ${
            isMastered
              ? "bg-purple-100 text-purple-700 hover:bg-purple-200"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          <span className="text-lg">⭐</span>
          {isMastered ? "Mastered" : "Master"}
        </button>
      </div>

      {/* Examples */}
      {word.examples && word.examples.length > 0 && (
        <div className="w-full max-w-md bg-blue-50 rounded-lg p-4 border border-blue-200">
          <p className="text-sm font-semibold text-gray-900 mb-3">Example Sentences:</p>
          <ul className="space-y-2">
            {word.examples.map((example, idx) => (
              <li key={idx} className="text-sm text-gray-700 italic">
                "{example}"
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
