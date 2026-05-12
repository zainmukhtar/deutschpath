"use client";

import { Sentence } from "@/types/api";
import { Volume2, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

interface SentencePracticeProps {
  sentence: Sentence;
}

export function SentencePractice({ sentence }: SentencePracticeProps) {
  const [showTranslation, setShowTranslation] = useState(false);

  const handleAudio = () => {
    if (sentence.audio) {
      const audio = new Audio(sentence.audio);
      audio.play();
    }
  };

  return (
    <motion.div
      className="rounded-lg border border-gray-200 bg-white p-6 hover:shadow-md transition-shadow"
      whileHover={{ y: -2 }}
    >
      <div className="flex items-start justify-between mb-4">
        <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800">
          {sentence.cefrLevel}
        </span>
        {sentence.audio && (
          <button
            onClick={handleAudio}
            className="inline-flex items-center gap-2 rounded-md bg-blue-100 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-200 transition-colors"
          >
            <Volume2 size={16} />
            Listen
          </button>
        )}
      </div>

      {/* German Sentence */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-gray-600 mb-2">German:</p>
        <p className="text-xl font-semibold text-gray-900 leading-relaxed">
          {sentence.german}
        </p>
      </div>

      {/* English Translation with Toggle */}
      <motion.div
        initial={false}
        animate={{ opacity: showTranslation ? 1 : 0.5 }}
      >
        <button
          onClick={() => setShowTranslation(!showTranslation)}
          className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors mb-2"
        >
          {showTranslation ? (
            <>
              <EyeOff size={16} />
              Hide translation
            </>
          ) : (
            <>
              <Eye size={16} />
              Show translation
            </>
          )}
        </button>

        {showTranslation && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <p className="text-sm font-semibold text-gray-600 mb-2">English:</p>
            <p className="text-lg text-gray-700 leading-relaxed bg-blue-50 rounded-lg p-4">
              {sentence.english}
            </p>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
