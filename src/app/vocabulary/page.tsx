"use client";

import { useState } from "react";
import { LevelSelector } from "@/components/level-selector";
import { VocabularyCard } from "@/components/vocabulary-card";
import { useVocabularyByLevel } from "@/lib/hooks/use-rep12-api";
import { BookMarked, Loader, Search } from "lucide-react";

export default function VocabularyPage() {
  const [selectedLevel, setSelectedLevel] = useState<"A1" | "A2" | "B1" | "B2" | "C1">("A1");
  const [searchQuery, setSearchQuery] = useState("");
  const { data: vocabulary, isLoading, error } = useVocabularyByLevel(selectedLevel);

  // Filter vocabulary based on search query
  const filteredVocabulary = vocabulary?.filter(
    (word) =>
      word.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
      word.translation.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <BookMarked className="text-purple-600" size={32} />
            <h1 className="text-4xl font-bold text-gray-900">Vocabulary</h1>
          </div>
          <p className="text-gray-600 text-lg">
            Master German vocabulary organized by CEFR level
          </p>
        </div>

        {/* Level Selector */}
        <div className="mb-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Your Level</h2>
          <LevelSelector selectedLevel={selectedLevel} onSelect={setSelectedLevel} />
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-3.5 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search words or translations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 bg-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
            />
          </div>
        </div>

        {/* Vocabulary Grid */}
        <div className="space-y-6">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 bg-white rounded-lg">
              <Loader className="animate-spin text-purple-600 mb-3" size={32} />
              <p className="text-gray-600">Loading vocabulary...</p>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <p className="text-red-800 font-semibold">Error loading vocabulary</p>
              <p className="text-red-700 text-sm mt-1">
                Make sure your Rep12 API credentials are configured correctly.
              </p>
            </div>
          ) : filteredVocabulary.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredVocabulary.map((word) => (
                <VocabularyCard key={word.id} word={word} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg p-8 text-center">
              <p className="text-gray-600">
                {searchQuery ? "No vocabulary words match your search." : "No vocabulary available for this level yet."}
              </p>
            </div>
          )}
        </div>

        {/* Stats */}
        {vocabulary && vocabulary.length > 0 && (
          <div className="mt-12 bg-white rounded-lg shadow-md p-8">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-4xl font-bold text-purple-600">{vocabulary.length}</div>
                <p className="text-gray-600 mt-2">Total words in {selectedLevel}</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-600">
                  {new Set(vocabulary.map(w => w.partOfSpeech)).size}
                </div>
                <p className="text-gray-600 mt-2">Parts of speech</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-600">
                  {vocabulary.filter(w => w.audio).length}
                </div>
                <p className="text-gray-600 mt-2">Words with audio</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
