"use client";

import { useState, useMemo } from "react";
import { useAppStore } from "@/store/useAppStore";
import redemittelData from "@/data/redemittel.json";
import CategoryFilter from "@/components/redemittel/CategoryFilter";
import RedemittelCard from "@/components/redemittel/RedemittelCard";
import { MessageSquareText, CheckCircle2, BarChart3 } from "lucide-react";

type Register = "all" | "general" | "formal" | "informal" | "austrian";

export default function RedemittelPage() {
  const learnedRedemittel = useAppStore((s) => s.learnedRedemittel);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedRegister, setSelectedRegister] = useState<Register>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPhrases = useMemo(() => {
    return redemittelData.phrases.filter((phrase) => {
      const matchesCategory =
        selectedCategory === "all" || phrase.category === selectedCategory;
      const matchesRegister =
        selectedRegister === "all" || phrase.register === selectedRegister;
      const matchesSearch =
        !searchQuery ||
        phrase.german.toLowerCase().includes(searchQuery.toLowerCase()) ||
        phrase.english.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesRegister && matchesSearch;
    });
  }, [selectedCategory, selectedRegister, searchQuery]);

  const totalPhrases = redemittelData.phrases.length;
  const learnedCount = learnedRedemittel.length;
  const progressPercent = totalPhrases > 0 ? Math.round((learnedCount / totalPhrases) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="animate-float-in">
        <div className="flex items-center gap-2 mb-1">
          <MessageSquareText className="w-4 h-4 text-osd-accent" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-osd-text-dim">
            Language Matrix
          </span>
        </div>
        <h1 className="text-xl font-bold text-osd-text">Redemittel Matrix</h1>
        <p className="text-xs text-osd-text-dim mt-1">
          B1-level fixed sentence patterns for ÖSD exam success.
        </p>
      </div>

      {/* Progress bar */}
      <div className="glass rounded-xl p-4 animate-float-in" style={{ animationDelay: "0.1s" }}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-3 h-3 text-osd-accent" />
            <span className="text-[10px] uppercase tracking-widest text-osd-text-dim">
              Learning Progress
            </span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-3 h-3 text-osd-green" />
            <span className="text-xs text-osd-green font-bold">
              {learnedCount}/{totalPhrases}
            </span>
          </div>
        </div>
        <div className="w-full h-2 bg-osd-surface-2 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-osd-green transition-all duration-700"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Filters */}
      <div className="animate-float-in" style={{ animationDelay: "0.15s" }}>
        <CategoryFilter
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedRegister={selectedRegister}
          setSelectedRegister={setSelectedRegister}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-osd-text-dim">
          Showing{" "}
          <span className="text-osd-accent font-bold">
            {filteredPhrases.length}
          </span>{" "}
          phrases
        </span>
      </div>

      {/* Phrase grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filteredPhrases.map((phrase, i) => (
          <div
            key={phrase.id}
            className="animate-float-in"
            style={{ animationDelay: `${0.05 * i}s` }}
          >
            <RedemittelCard phrase={phrase} />
          </div>
        ))}
      </div>

      {filteredPhrases.length === 0 && (
        <div className="glass rounded-xl p-8 text-center">
          <p className="text-sm text-osd-text-dim">
            No phrases found. Try adjusting your filters.
          </p>
        </div>
      )}
    </div>
  );
}
