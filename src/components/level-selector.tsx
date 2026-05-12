"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type CEFRLevel = "A1" | "A2" | "B1" | "B2" | "C1";

interface LevelSelectorProps {
  onSelect: (level: CEFRLevel) => void;
  selectedLevel?: CEFRLevel;
}

const levels: { level: CEFRLevel; label: string; description: string }[] = [
  { level: "A1", label: "Beginner", description: "Basic words and phrases" },
  { level: "A2", label: "Elementary", description: "Simple conversations" },
  { level: "B1", label: "Intermediate", description: "Everyday topics" },
  { level: "B2", label: "Upper-Intermediate", description: "Complex ideas" },
  { level: "C1", label: "Advanced", description: "Fluent expression" },
];

export function LevelSelector({ onSelect, selectedLevel }: LevelSelectorProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
      {levels.map((item) => (
        <motion.button
          key={item.level}
          onClick={() => onSelect(item.level)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`rounded-lg p-4 text-left transition-all ${
            selectedLevel === item.level
              ? "bg-blue-600 text-white shadow-lg"
              : "bg-gray-100 text-gray-900 hover:bg-gray-200"
          }`}
        >
          <div className="font-semibold text-lg">{item.level}</div>
          <div className={`text-sm mt-1 ${selectedLevel === item.level ? "text-blue-100" : "text-gray-600"}`}>
            {item.label}
          </div>
          <div className={`text-xs mt-2 ${selectedLevel === item.level ? "text-blue-100" : "text-gray-500"}`}>
            {item.description}
          </div>
        </motion.button>
      ))}
    </div>
  );
}
