"use client";

import { GrammarRule } from "@/types/api";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

interface GrammarRuleCardProps {
  rule: GrammarRule;
}

export function GrammarRuleCard({ rule }: GrammarRuleCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      className="rounded-lg border border-gray-200 bg-white overflow-hidden"
      layout
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-6 py-4 flex items-start justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="flex-1 text-left">
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-semibold text-gray-900">{rule.title}</h3>
            <span className="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800">
              {rule.cefrLevel}
            </span>
          </div>
          <p className="text-sm text-gray-600 mt-1">{rule.description}</p>
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="ml-4 flex-shrink-0"
        >
          <ChevronDown className="text-gray-400" size={24} />
        </motion.div>
      </button>

      <motion.div
        initial={false}
        animate={{ height: isExpanded ? "auto" : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden border-t border-gray-200"
      >
        <div className="px-6 py-4 bg-blue-50 space-y-4">
          {/* Explanation */}
          <div>
            <p className="font-semibold text-gray-900 mb-2">How it works:</p>
            <p className="text-gray-700 leading-relaxed">{rule.explanation}</p>
          </div>

          {/* Examples */}
          {rule.examples && rule.examples.length > 0 && (
            <div>
              <p className="font-semibold text-gray-900 mb-2">Examples:</p>
              <ul className="space-y-2">
                {rule.examples.map((example, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="text-blue-600 font-bold flex-shrink-0">•</span>
                    <span className="text-gray-700 italic">"{example}"</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
