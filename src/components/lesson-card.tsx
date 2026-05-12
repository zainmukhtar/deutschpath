"use client";

import { Lesson } from "@/types/api";
import { ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";

interface LessonCardProps {
  lesson: Lesson;
}

export function LessonCard({ lesson }: LessonCardProps) {
  return (
    <Link href={`/lessons/${lesson.id}`}>
      <div className="group rounded-lg border border-gray-200 bg-white p-6 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all cursor-pointer">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-100 p-2">
              <BookOpen className="text-blue-600" size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{lesson.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{lesson.description}</p>
            </div>
          </div>
          <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800">
            {lesson.cefrLevel}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between pt-4 border-t border-gray-200">
          <div className="flex gap-4 text-sm text-gray-600">
            <span>📚 {lesson.vocabulary.length} words</span>
            <span>📖 {lesson.grammarRules.length} rules</span>
            <span>✍️ {lesson.sentences.length} sentences</span>
          </div>
          <ArrowRight className="text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" size={20} />
        </div>
      </div>
    </Link>
  );
}
