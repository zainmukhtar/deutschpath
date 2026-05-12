"use client";

import Link from "next/link";
import { BookOpen, BookMarked, Zap, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const features = [
    {
      icon: BookOpen,
      title: "Structured Lessons",
      description: "Learn German systematically from A1 to C1 CEFR levels",
    },
    {
      icon: BookMarked,
      title: "Vocabulary Mastery",
      description: "Master 8,242+ German vocabulary words with audio",
    },
    {
      icon: Zap,
      title: "Offline Learning",
      description: "Access your lessons anywhere, anytime - even offline",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700">
      {/* Navigation */}
      <nav className="bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-white/20 backdrop-blur-md rounded-lg p-2">
              <BookOpen className="text-white" size={24} />
            </div>
            <span className="text-white font-bold text-xl hidden sm:inline">DeutschPath</span>
          </Link>
          <div className="flex gap-4">
            <Link
              href="/lessons"
              className="px-4 py-2 rounded-lg text-white hover:bg-white/20 transition-colors"
            >
              Lessons
            </Link>
            <Link
              href="/vocabulary"
              className="px-4 py-2 rounded-lg text-white hover:bg-white/20 transition-colors"
            >
              Vocabulary
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.div
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.h1
          className="text-5xl sm:text-6xl font-bold text-white mb-6"
          variants={itemVariants}
        >
          Master German the Modern Way
        </motion.h1>
        <motion.p
          className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto"
          variants={itemVariants}
        >
          DeutschPath is a modern PWA-based German learning app with 8,242 vocabulary words,
          365 grammar rules, and 2,300 sentences spanning A1–C1 CEFR levels.
        </motion.p>
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          variants={itemVariants}
        >
          <Link
            href="/lessons"
            className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors"
          >
            Start Learning
            <ArrowRight size={20} />
          </Link>
          <Link
            href="/vocabulary"
            className="inline-flex items-center justify-center gap-2 bg-white/20 backdrop-blur-md text-white font-semibold px-8 py-3 rounded-lg hover:bg-white/30 transition-colors border border-white/30"
          >
            Browse Vocabulary
          </Link>
        </motion.div>
      </motion.div>

      {/* Features Section */}
      <motion.div
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.h2
          className="text-3xl font-bold text-white mb-12 text-center"
          variants={itemVariants}
        >
          Why Choose DeutschPath?
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6 hover:bg-white/20 transition-colors"
                variants={itemVariants}
              >
                <div className="bg-white/20 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                  <Icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-blue-100">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Stats Section */}
      <motion.div
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          {[
            { number: "8,242", label: "Vocabulary Words" },
            { number: "365", label: "Grammar Rules" },
            { number: "2,300", label: "Sentences" },
            { number: "5", label: "CEFR Levels" },
          ].map((stat, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
              <p className="text-blue-100">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Footer */}
      <div className="border-t border-white/10 bg-black/20 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-blue-100">
          <p>DeutschPath © 2026 — Powered by rep12.com API</p>
        </div>
      </div>
    </div>
  );
}
