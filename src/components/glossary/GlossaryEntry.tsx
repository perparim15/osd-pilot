"use client";

import { useAppStore } from "@/store/useAppStore";
import { Bookmark, BookmarkCheck } from "lucide-react";

interface GlossaryItem {
  id: string;
  german: string;
  plural: string;
  english: string;
  category: string;
  example: string;
}

const CATEGORY_COLORS: Record<string, string> = {
  robotics: "text-osd-accent bg-osd-accent/10 border-osd-accent/30",
  automation: "text-osd-green bg-osd-green/10 border-osd-green/30",
  mechatronics: "text-osd-amber bg-osd-amber/10 border-osd-amber/30",
  logistics: "text-purple-400 bg-purple-400/10 border-purple-400/30",
  electrical: "text-rose-400 bg-rose-400/10 border-rose-400/30",
};

export default function GlossaryEntry({ entry }: { entry: GlossaryItem }) {
  const { bookmarkedGlossary, toggleGlossaryBookmark } = useAppStore();
  const isBookmarked = bookmarkedGlossary.includes(entry.id);
  const categoryColorClass = CATEGORY_COLORS[entry.category] || "text-osd-text-dim";

  return (
    <div className={`glass rounded-xl p-4 transition-all duration-300 ${isBookmarked ? "border-osd-accent/30" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          {/* German word */}
          <p className="text-sm font-semibold text-osd-text">
            {entry.german}
          </p>
          {/* Plural */}
          <p className="text-xs text-osd-text-dim mt-0.5">
            Pl: {entry.plural}
          </p>
        </div>

        <button
          onClick={() => toggleGlossaryBookmark(entry.id)}
          className={`shrink-0 transition-colors ${
            isBookmarked ? "text-osd-accent" : "text-osd-text-muted hover:text-osd-text-dim"
          }`}
          title={isBookmarked ? "Remove bookmark" : "Bookmark"}
        >
          {isBookmarked ? (
            <BookmarkCheck className="w-5 h-5" />
          ) : (
            <Bookmark className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* English */}
      <p className="text-xs text-osd-accent mt-2">{entry.english}</p>

      {/* Category badge */}
      <div className="mt-3">
        <span
          className={`px-2 py-0.5 rounded text-[10px] uppercase tracking-wider border ${categoryColorClass}`}
        >
          {entry.category}
        </span>
      </div>

      {/* Example */}
      <div className="mt-3 pt-3 border-t border-osd-border">
        <p className="text-[10px] text-osd-text-dim uppercase tracking-widest mb-1">
          Beispiel:
        </p>
        <p className="text-xs text-osd-text-dim/80 italic leading-relaxed">
          &quot;{entry.example}&quot;
        </p>
      </div>
    </div>
  );
}
