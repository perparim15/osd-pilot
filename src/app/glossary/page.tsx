"use client";

import { useState, useMemo } from "react";
import { useAppStore } from "@/store/useAppStore";
import glossaryData from "@/data/glossary.json";
import GlossaryEntry from "@/components/glossary/GlossaryEntry";
import GlossarySearch from "@/components/glossary/GlossarySearch";
import { BookText, Wrench } from "lucide-react";

export default function GlossaryPage() {
  const bookmarkedGlossary = useAppStore((s) => s.bookmarkedGlossary);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showBookmarked, setShowBookmarked] = useState(false);

  const filteredEntries = useMemo(() => {
    return glossaryData.entries.filter((entry) => {
      const matchesCategory =
        selectedCategory === "all" || entry.category === selectedCategory;
      const matchesSearch =
        !searchQuery ||
        entry.german.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.english.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesBookmark =
        !showBookmarked || bookmarkedGlossary.includes(entry.id);
      return matchesCategory && matchesSearch && matchesBookmark;
    });
  }, [selectedCategory, searchQuery, showBookmarked, bookmarkedGlossary]);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="animate-float-in">
        <div className="flex items-center gap-2 mb-1">
          <Wrench className="w-4 h-4 text-osd-accent" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-osd-text-dim">
            Technical Database
          </span>
        </div>
        <h1 className="text-xl font-bold text-osd-text">
          TGW Mechatronics Glossary
        </h1>
        <p className="text-xs text-osd-text-dim mt-1">
          German vocabulary for Mechatronics, Robotics, and Automation — your
          career toolkit for Austria.
        </p>
      </div>

      {/* Stats */}
      <div className="glass rounded-xl p-4 animate-float-in" style={{ animationDelay: "0.1s" }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookText className="w-3 h-3 text-osd-accent" />
            <span className="text-[10px] uppercase tracking-widest text-osd-text-dim">
              Database
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-osd-text-dim">
              Total: <span className="text-osd-accent font-bold">{glossaryData.entries.length}</span>
            </span>
            <span className="text-xs text-osd-text-dim">
              Bookmarked: <span className="text-osd-amber font-bold">{bookmarkedGlossary.length}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Search and filters */}
      <div className="animate-float-in" style={{ animationDelay: "0.15s" }}>
        <GlossarySearch
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          showBookmarked={showBookmarked}
          setShowBookmarked={setShowBookmarked}
        />
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-osd-text-dim">
          Showing <span className="text-osd-accent font-bold">{filteredEntries.length}</span> terms
        </span>
      </div>

      {/* Glossary grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filteredEntries.map((entry, i) => (
          <div
            key={entry.id}
            className="animate-float-in"
            style={{ animationDelay: `${0.03 * i}s` }}
          >
            <GlossaryEntry entry={entry} />
          </div>
        ))}
      </div>

      {filteredEntries.length === 0 && (
        <div className="glass rounded-xl p-8 text-center">
          <p className="text-sm text-osd-text-dim">
            No terms found. Try adjusting your search or filters.
          </p>
        </div>
      )}
    </div>
  );
}
