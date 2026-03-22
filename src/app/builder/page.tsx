"use client";

import SentenceBuilder from "@/components/builder/SentenceBuilder";
import { Puzzle } from "lucide-react";

export default function BuilderPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="animate-float-in">
        <div className="flex items-center gap-2 mb-1">
          <Puzzle className="w-4 h-4 text-osd-accent" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-osd-text-dim">
            Syntax Engine
          </span>
        </div>
        <h1 className="text-xl font-bold text-osd-text">Sentence Builder Lab</h1>
        <p className="text-xs text-osd-text-dim mt-1">
          Master German word order. Click to select words and build correct Hauptsatz & Nebensatz structures.
        </p>
      </div>

      {/* Builder */}
      <div className="animate-float-in" style={{ animationDelay: "0.1s" }}>
        <SentenceBuilder />
      </div>

      {/* Info panel */}
      <div className="glass rounded-xl p-4 animate-float-in" style={{ animationDelay: "0.2s" }}>
        <h3 className="text-xs uppercase tracking-widest text-osd-accent mb-3">
          Quick Reference
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-osd-text-dim leading-relaxed">
          <div>
            <p className="text-osd-green font-semibold mb-1">Hauptsatz (Main Clause)</p>
            <p>Subject + <span className="text-osd-accent">Verb (Pos. 2)</span> + Object/Time/Place</p>
            <p className="mt-1 text-osd-text-muted">Ich <span className="text-osd-accent">gehe</span> zur Arbeit.</p>
          </div>
          <div>
            <p className="text-osd-amber font-semibold mb-1">Nebensatz (Sub Clause)</p>
            <p>Connector + Subject + ... + <span className="text-osd-accent">Verb (End)</span></p>
            <p className="mt-1 text-osd-text-muted">..., weil ich zur Arbeit <span className="text-osd-accent">gehe</span>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
