"use client";

import { useAppStore } from "@/store/useAppStore";
import { CheckCircle2, Circle, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface Phrase {
  id: string;
  category: string;
  german: string;
  english: string;
  register: string;
  example: string;
}

export default function RedemittelCard({ phrase }: { phrase: Phrase }) {
  const { learnedRedemittel, toggleRedemittel } = useAppStore();
  const isLearned = learnedRedemittel.includes(phrase.id);
  const [expanded, setExpanded] = useState(false);

  const registerBadgeClass = `badge-${phrase.register}`;

  return (
    <div
      className={`glass rounded-xl p-4 transition-all duration-300 ${
        isLearned ? "border-osd-green/30" : ""
      }`}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-sm text-osd-text font-medium leading-relaxed">
            {phrase.german}
          </p>
          <p className="text-xs text-osd-text-dim mt-1">{phrase.english}</p>
        </div>

        <button
          onClick={() => toggleRedemittel(phrase.id)}
          className={`shrink-0 transition-colors ${
            isLearned ? "text-osd-green" : "text-osd-text-muted hover:text-osd-text-dim"
          }`}
          title={isLearned ? "Mark as unlearned" : "Mark as learned"}
        >
          {isLearned ? (
            <CheckCircle2 className="w-5 h-5" />
          ) : (
            <Circle className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Bottom row */}
      <div className="flex items-center justify-between mt-3">
        <span
          className={`px-2 py-0.5 rounded text-[10px] uppercase tracking-wider ${registerBadgeClass}`}
        >
          {phrase.register}
        </span>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-[10px] text-osd-text-dim hover:text-osd-accent transition-colors uppercase tracking-wider"
        >
          Example
          {expanded ? (
            <ChevronUp className="w-3 h-3" />
          ) : (
            <ChevronDown className="w-3 h-3" />
          )}
        </button>
      </div>

      {/* Expandable example */}
      {expanded && (
        <div className="mt-3 pt-3 border-t border-osd-border">
          <p className="text-xs text-osd-accent/80 italic leading-relaxed">
            &quot;{phrase.example}&quot;
          </p>
        </div>
      )}
    </div>
  );
}
