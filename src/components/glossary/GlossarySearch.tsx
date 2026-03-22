"use client";

import { Search, Filter } from "lucide-react";
import glossaryData from "@/data/glossary.json";

export default function GlossarySearch({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  showBookmarked,
  setShowBookmarked,
}: {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (c: string) => void;
  showBookmarked: boolean;
  setShowBookmarked: (b: boolean) => void;
}) {
  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-osd-text-dim" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search terms (DE or EN)..."
          className="w-full bg-osd-surface-2 border border-osd-border rounded-lg pl-10 pr-4 py-2.5 text-sm text-osd-text placeholder:text-osd-text-muted focus:border-osd-accent focus:outline-none transition-colors"
        />
      </div>

      {/* Category + Bookmark filter */}
      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="w-3 h-3 text-osd-text-dim shrink-0" />

        <button
          onClick={() => setSelectedCategory("all")}
          className={`px-3 py-1.5 rounded-lg text-xs uppercase tracking-wider transition-colors
            ${selectedCategory === "all"
              ? "bg-osd-accent/15 text-osd-accent border border-osd-accent/30"
              : "text-osd-text-dim hover:text-osd-text bg-osd-surface-2 border border-osd-border"
            }`}
        >
          All
        </button>

        {glossaryData.categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3 py-1.5 rounded-lg text-xs uppercase tracking-wider transition-colors
              ${selectedCategory === cat.id
                ? "bg-osd-accent/15 text-osd-accent border border-osd-accent/30"
                : "text-osd-text-dim hover:text-osd-text bg-osd-surface-2 border border-osd-border"
              }`}
          >
            {cat.name}
          </button>
        ))}

        <button
          onClick={() => setShowBookmarked(!showBookmarked)}
          className={`px-3 py-1.5 rounded-lg text-xs uppercase tracking-wider transition-colors ml-auto
            ${showBookmarked
              ? "bg-osd-amber/15 text-osd-amber border border-osd-amber/30"
              : "text-osd-text-dim hover:text-osd-text bg-osd-surface-2 border border-osd-border"
            }`}
        >
          ★ Bookmarked
        </button>
      </div>
    </div>
  );
}
