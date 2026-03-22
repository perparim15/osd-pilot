"use client";

import { useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import redemittelData from "@/data/redemittel.json";
import { CheckCircle, Circle, Filter, Search } from "lucide-react";

type Register = "all" | "general" | "formal" | "informal" | "austrian";

const REGISTER_OPTIONS: { value: Register; label: string }[] = [
  { value: "all", label: "All" },
  { value: "general", label: "General" },
  { value: "formal", label: "Formal" },
  { value: "informal", label: "Informal" },
  { value: "austrian", label: "Austrian" },
];

export default function CategoryFilter({
  selectedCategory,
  setSelectedCategory,
  selectedRegister,
  setSelectedRegister,
  searchQuery,
  setSearchQuery,
}: {
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedRegister: Register;
  setSelectedRegister: (reg: Register) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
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
          placeholder="Search phrases..."
          className="w-full bg-osd-surface-2 border border-osd-border rounded-lg pl-10 pr-4 py-2.5 text-sm text-osd-text placeholder:text-osd-text-muted focus:border-osd-accent focus:outline-none transition-colors"
        />
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        <button
          onClick={() => setSelectedCategory("all")}
          className={`shrink-0 px-3 py-1.5 rounded-lg text-xs uppercase tracking-wider transition-colors
            ${selectedCategory === "all"
              ? "bg-osd-accent/15 text-osd-accent border border-osd-accent/30"
              : "text-osd-text-dim hover:text-osd-text bg-osd-surface-2 border border-osd-border"
            }`}
        >
          All
        </button>
        {redemittelData.categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`shrink-0 px-3 py-1.5 rounded-lg text-xs uppercase tracking-wider transition-colors
              ${selectedCategory === cat.id
                ? "bg-osd-accent/15 text-osd-accent border border-osd-accent/30"
                : "text-osd-text-dim hover:text-osd-text bg-osd-surface-2 border border-osd-border"
              }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Register filter */}
      <div className="flex items-center gap-2">
        <Filter className="w-3 h-3 text-osd-text-dim" />
        <div className="flex gap-1.5">
          {REGISTER_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setSelectedRegister(opt.value)}
              className={`px-2.5 py-1 rounded text-[10px] uppercase tracking-wider transition-colors
                ${selectedRegister === opt.value
                  ? `badge-${opt.value === "all" ? "general" : opt.value}`
                  : "text-osd-text-muted hover:text-osd-text-dim"
                }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
