"use client";

import { useState, useCallback, useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";
import sentenceData from "@/data/sentence-parts.json";
import {
  Shuffle,
  Check,
  X,
  RotateCcw,
  ChevronRight,
  Lightbulb,
  Zap,
} from "lucide-react";

interface Challenge {
  id: string;
  type: string;
  difficulty: string;
  correctOrder: string[];
  translation: string;
  hint: string;
}

export default function SentenceBuilder() {
  const { sentencesCompleted, incrementSentencesCompleted } = useAppStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [result, setResult] = useState<"correct" | "incorrect" | null>(null);
  const [showHint, setShowHint] = useState(false);

  const challenge: Challenge = sentenceData.challenges[currentIndex];

  const shuffleArray = useCallback((arr: string[]) => {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }, []);

  const resetChallenge = useCallback(() => {
    setSelectedWords([]);
    setAvailableWords(shuffleArray(challenge.correctOrder));
    setResult(null);
    setShowHint(false);
  }, [challenge, shuffleArray]);

  useEffect(() => {
    // eslint-disable-next-line
    resetChallenge();
  }, [currentIndex, resetChallenge]);

  const handleSelectWord = (word: string, index: number) => {
    if (result) return;
    setSelectedWords([...selectedWords, word]);
    setAvailableWords(availableWords.filter((_, i) => i !== index));
  };

  const handleRemoveWord = (word: string, index: number) => {
    if (result) return;
    setAvailableWords([...availableWords, word]);
    setSelectedWords(selectedWords.filter((_, i) => i !== index));
  };

  const handleCheck = () => {
    const isCorrect =
      JSON.stringify(selectedWords) === JSON.stringify(challenge.correctOrder);
    setResult(isCorrect ? "correct" : "incorrect");
    if (isCorrect) {
      incrementSentencesCompleted();
    }
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev + 1 >= sentenceData.challenges.length ? 0 : prev + 1
    );
  };

  const difficultyColor = {
    easy: "text-osd-green",
    medium: "text-osd-amber",
    hard: "text-osd-warn",
  }[challenge.difficulty] || "text-osd-accent";

  return (
    <div className="space-y-6">
      {/* Header stats */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-osd-green" />
            <span className="text-xs text-osd-text-dim">
              Completed:{" "}
              <span className="text-osd-green font-bold">{sentencesCompleted}</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-osd-text-dim">Challenge:</span>
            <span className="text-xs text-osd-accent font-bold">
              {currentIndex + 1}/{sentenceData.challenges.length}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`px-2 py-0.5 rounded text-[10px] uppercase tracking-wider ${difficultyColor} bg-osd-surface-2 border border-osd-border`}
          >
            {challenge.difficulty}
          </span>
          <span className="px-2 py-0.5 rounded text-[10px] uppercase tracking-wider text-osd-accent bg-osd-surface-2 border border-osd-border">
            {challenge.type}
          </span>
        </div>
      </div>

      {/* Translation prompt */}
      <div className="glass rounded-xl p-4">
        <p className="text-xs text-osd-text-dim uppercase tracking-widest mb-2">
          Build this sentence:
        </p>
        <p className="text-sm text-osd-text leading-relaxed">
          &quot;{challenge.translation}&quot;
        </p>
      </div>

      {/* Sentence assembly zone */}
      <div
        className={`glass rounded-xl p-4 min-h-[80px] transition-all duration-300 ${
          result === "correct"
            ? "border-osd-green/50 glow-green"
            : result === "incorrect"
            ? "border-osd-warn/50 glow-warn"
            : ""
        }`}
      >
        <p className="text-[10px] text-osd-text-dim uppercase tracking-widest mb-3">
          Your Sentence:
        </p>
        <div className="flex flex-wrap gap-2 min-h-[40px]">
          {selectedWords.length === 0 ? (
            <span className="text-xs text-osd-text-muted italic">
              Click words below to build your sentence...
            </span>
          ) : (
            selectedWords.map((word, i) => (
              <button
                key={`selected-${i}`}
                onClick={() => handleRemoveWord(word, i)}
                className={`px-3 py-1.5 rounded-lg text-sm transition-all duration-200 ${
                  result === "correct"
                    ? "bg-osd-green/15 text-osd-green border border-osd-green/30"
                    : result === "incorrect"
                    ? "bg-osd-warn/15 text-osd-warn border border-osd-warn/30"
                    : "bg-osd-accent/15 text-osd-accent border border-osd-accent/30 hover:bg-osd-accent/25 cursor-pointer"
                }`}
                disabled={result !== null}
              >
                {word}
              </button>
            ))
          )}
        </div>

        {/* Result indicator */}
        {result && (
          <div className="mt-3 pt-3 border-t border-osd-border flex items-center gap-2">
            {result === "correct" ? (
              <>
                <Check className="w-4 h-4 text-osd-green" />
                <span className="text-xs text-osd-green uppercase tracking-wider">
                  Correct! Well done.
                </span>
              </>
            ) : (
              <>
                <X className="w-4 h-4 text-osd-warn" />
                <span className="text-xs text-osd-warn uppercase tracking-wider">
                  Not quite. Correct: {challenge.correctOrder.join(" ")}
                </span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Available word pool */}
      <div className="glass rounded-xl p-4">
        <p className="text-[10px] text-osd-text-dim uppercase tracking-widest mb-3">
          Word Pool:
        </p>
        <div className="flex flex-wrap gap-2 min-h-[40px]">
          {availableWords.length === 0 && !result ? (
            <span className="text-xs text-osd-text-muted italic">
              All words placed. Check your answer!
            </span>
          ) : (
            availableWords.map((word, i) => (
              <button
                key={`available-${i}`}
                onClick={() => handleSelectWord(word, i)}
                className="px-3 py-1.5 rounded-lg text-sm bg-osd-surface-2 text-osd-text border border-osd-border hover:border-osd-accent hover:text-osd-accent transition-all duration-200 cursor-pointer"
                disabled={result !== null}
              >
                {word}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Hint */}
      {showHint && (
        <div className="glass rounded-xl p-4 border-osd-amber/30">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb className="w-4 h-4 text-osd-amber" />
            <span className="text-xs text-osd-amber uppercase tracking-widest">
              Hint
            </span>
          </div>
          <p className="text-xs text-osd-text-dim leading-relaxed">
            {challenge.hint}
          </p>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowHint(!showHint)}
            className="glass glass-hover rounded-lg px-3 py-2 flex items-center gap-2 text-xs uppercase tracking-wider text-osd-amber hover:text-osd-amber transition-colors"
          >
            <Lightbulb className="w-3 h-3" />
            Hint
          </button>
          <button
            onClick={resetChallenge}
            className="glass glass-hover rounded-lg px-3 py-2 flex items-center gap-2 text-xs uppercase tracking-wider text-osd-text-dim hover:text-osd-text transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>

        <div className="flex items-center gap-2">
          {!result && selectedWords.length === challenge.correctOrder.length && (
            <button
              onClick={handleCheck}
              className="bg-osd-accent/20 text-osd-accent border border-osd-accent/30 rounded-lg px-4 py-2 text-xs uppercase tracking-wider hover:bg-osd-accent/30 transition-colors flex items-center gap-2"
            >
              <Check className="w-3 h-3" />
              Check
            </button>
          )}
          {result && (
            <button
              onClick={handleNext}
              className="bg-osd-green/20 text-osd-green border border-osd-green/30 rounded-lg px-4 py-2 text-xs uppercase tracking-wider hover:bg-osd-green/30 transition-colors flex items-center gap-2"
            >
              Next
              <ChevronRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
