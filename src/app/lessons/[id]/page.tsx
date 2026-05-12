"use client";

import { useLesson } from "@/lib/hooks/use-rep12-api";
import { useProgressStore } from "@/lib/stores/progress-store";
import { Flashcard } from "@/components/flashcard";
import { GrammarRuleCard } from "@/components/grammar-rule-card";
import { SentencePractice } from "@/components/sentence-practice";
import { ArrowLeft, BookOpen, Loader, Volume2, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";

interface LessonDetailPageProps {
  params: {
    id: string;
  };
}

type Tab = "vocabulary" | "grammar" | "sentences";

export default function LessonDetailPage({ params }: LessonDetailPageProps) {
  const [activeTab, setActiveTab] = useState<Tab>("vocabulary");
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  const { data: lesson, isLoading, error } = useLesson(params.id);
  const {
    markWordAsLearned,
    toggleWordAsMastered,
    isWordLearned,
    isWordMastered,
    getStats,
  } = useProgressStore();

  const stats = getStats();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader className="animate-spin text-blue-600" size={40} />
          <p className="text-gray-600 font-medium">Loading lesson...</p>
        </div>
      </div>
    );
  }

  if (error || !lesson) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-8 max-w-md text-center">
          <p className="text-red-800 font-semibold mb-2">Error Loading Lesson</p>
          <p className="text-red-700 text-sm mb-4">
            We couldn't load this lesson. Please make sure your Rep12 API credentials are configured.
          </p>
          <Link
            href="/lessons"
            className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Lessons
          </Link>
        </div>
      </div>
    );
  }

  const currentWord = lesson.vocabulary[currentWordIndex];

  const handleNextWord = () => {
    if (currentWordIndex < lesson.vocabulary.length - 1) {
      setCurrentWordIndex(currentWordIndex + 1);
    }
  };

  const handlePrevWord = () => {
    if (currentWordIndex > 0) {
      setCurrentWordIndex(currentWordIndex - 1);
    }
  };

  const handleMarkWord = (wordId: string, isMastered: boolean) => {
    if (isMastered) {
      toggleWordAsMastered(wordId);
    } else {
      markWordAsLearned(wordId);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/lessons"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-4 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Lessons
          </Link>

          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <BookOpen className="text-blue-600" size={32} />
                  <h1 className="text-3xl font-bold text-gray-900">{lesson.title}</h1>
                </div>
                <p className="text-gray-600">{lesson.description}</p>
              </div>
              <span className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-lg font-semibold text-blue-800">
                {lesson.cefrLevel}
              </span>
            </div>

            {/* Progress Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-200 mt-4">
              <div>
                <p className="text-sm text-gray-600">Words in Lesson</p>
                <p className="text-2xl font-bold text-gray-900">{lesson.vocabulary.length}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Grammar Rules</p>
                <p className="text-2xl font-bold text-gray-900">{lesson.grammarRules.length}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Sentences</p>
                <p className="text-2xl font-bold text-gray-900">{lesson.sentences.length}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Learned</p>
                <p className="text-2xl font-bold text-green-600">{stats.totalLearned}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 bg-white rounded-lg shadow-sm p-2">
          {(["vocabulary", "grammar", "sentences"] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setCurrentWordIndex(0);
              }}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === tab
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {tab === "vocabulary" && "📚 Vocabulary"}
              {tab === "grammar" && "📖 Grammar"}
              {tab === "sentences" && "✍️ Sentences"}
            </button>
          ))}
        </div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Vocabulary Tab */}
          {activeTab === "vocabulary" && currentWord && (
            <div className="space-y-8">
              {/* Current Word Counter */}
              <div className="bg-white rounded-lg shadow-sm p-4 text-center">
                <p className="text-sm text-gray-600 mb-1">Progress</p>
                <p className="text-lg font-bold text-gray-900">
                  Word {currentWordIndex + 1} of {lesson.vocabulary.length}
                </p>
                <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${((currentWordIndex + 1) / lesson.vocabulary.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Flashcard */}
              <Flashcard
                word={currentWord}
                onMark={handleMarkWord}
                isLearned={isWordLearned(currentWord.id)}
                isMastered={isWordMastered(currentWord.id)}
              />

              {/* Navigation Buttons */}
              <div className="flex gap-4 justify-center">
                <button
                  onClick={handlePrevWord}
                  disabled={currentWordIndex === 0}
                  className="px-6 py-3 rounded-lg bg-gray-200 text-gray-900 font-medium hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  ← Previous
                </button>
                <button
                  onClick={handleNextWord}
                  disabled={currentWordIndex === lesson.vocabulary.length - 1}
                  className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  Next →
                </button>
              </div>

              {/* Quick Navigation */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <p className="font-semibold text-gray-900 mb-4">Jump to word:</p>
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
                  {lesson.vocabulary.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentWordIndex(idx)}
                      className={`p-2 rounded-lg font-medium text-sm transition-all ${
                        idx === currentWordIndex
                          ? "bg-blue-600 text-white"
                          : isWordMastered(lesson.vocabulary[idx].id)
                          ? "bg-purple-100 text-purple-800"
                          : isWordLearned(lesson.vocabulary[idx].id)
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Grammar Tab */}
          {activeTab === "grammar" && (
            <div className="space-y-4">
              {lesson.grammarRules.length > 0 ? (
                lesson.grammarRules.map((rule) => (
                  <GrammarRuleCard key={rule.id} rule={rule} />
                ))
              ) : (
                <div className="bg-white rounded-lg p-8 text-center">
                  <p className="text-gray-600">No grammar rules available for this lesson.</p>
                </div>
              )}
            </div>
          )}

          {/* Sentences Tab */}
          {activeTab === "sentences" && (
            <div className="space-y-4">
              {lesson.sentences.length > 0 ? (
                lesson.sentences.map((sentence) => (
                  <SentencePractice key={sentence.id} sentence={sentence} />
                ))
              ) : (
                <div className="bg-white rounded-lg p-8 text-center">
                  <p className="text-gray-600">No sentences available for this lesson.</p>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
