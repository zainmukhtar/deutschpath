"use client";

import { useState } from "react";
import { LevelSelector } from "@/components/level-selector";
import { LessonCard } from "@/components/lesson-card";
import { useLessonsByLevel } from "@/lib/hooks/use-rep12-api";
import { BookOpen, Loader } from "lucide-react";

export default function LessonsPage() {
  const [selectedLevel, setSelectedLevel] = useState<"A1" | "A2" | "B1" | "B2" | "C1">("A1");
  const { data: lessons, isLoading, error } = useLessonsByLevel(selectedLevel);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="text-blue-600" size={32} />
            <h1 className="text-4xl font-bold text-gray-900">German Lessons</h1>
          </div>
          <p className="text-gray-600 text-lg">
            Choose your level and start learning with structured lessons
          </p>
        </div>

        {/* Level Selector */}
        <div className="mb-12 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Your Level</h2>
          <LevelSelector selectedLevel={selectedLevel} onSelect={setSelectedLevel} />
        </div>

        {/* Lessons Grid */}
        <div className="space-y-6">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 bg-white rounded-lg">
              <Loader className="animate-spin text-blue-600 mb-3" size={32} />
              <p className="text-gray-600">Loading lessons...</p>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <p className="text-red-800 font-semibold">Error loading lessons</p>
              <p className="text-red-700 text-sm mt-1">
                Make sure your Rep12 API credentials are configured correctly.
              </p>
            </div>
          ) : lessons && lessons.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {lessons.map((lesson) => (
                <LessonCard key={lesson.id} lesson={lesson} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg p-8 text-center">
              <p className="text-gray-600">No lessons available for this level yet.</p>
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">About CEFR Levels</h3>
          <div className="grid md:grid-cols-5 gap-4 text-sm">
            <div>
              <span className="font-semibold text-blue-600">A1</span>
              <p className="text-gray-600 mt-1">Complete beginner level</p>
            </div>
            <div>
              <span className="font-semibold text-blue-600">A2</span>
              <p className="text-gray-600 mt-1">Elementary proficiency</p>
            </div>
            <div>
              <span className="font-semibold text-blue-600">B1</span>
              <p className="text-gray-600 mt-1">Intermediate proficiency</p>
            </div>
            <div>
              <span className="font-semibold text-blue-600">B2</span>
              <p className="text-gray-600 mt-1">Upper-intermediate</p>
            </div>
            <div>
              <span className="font-semibold text-blue-600">C1</span>
              <p className="text-gray-600 mt-1">Advanced proficiency</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
