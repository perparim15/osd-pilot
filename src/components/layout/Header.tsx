"use client";

import { useAppStore } from "@/store/useAppStore";
import ExamCountdown from "@/components/dashboard/ExamCountdown";
import { Focus, Crosshair } from "lucide-react";

export default function Header() {
  const { focusMode, toggleFocusMode } = useAppStore();

  if (focusMode.active) return null;

  return (
    <header className="sticky top-0 z-20 bg-osd-bg/80 backdrop-blur-md border-b border-osd-border">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3">
        {/* Title - hidden on mobile (shown in sidebar) */}
        <div className="hidden lg:flex items-center gap-3">
          <Crosshair className="w-5 h-5 text-osd-accent" />
          <div>
            <h1 className="text-sm font-bold tracking-[0.3em] text-osd-accent text-glow-accent">
              OSD PILOT
            </h1>
            <p className="text-[9px] text-osd-text-dim tracking-[0.2em]">
              ÖSD B1 MISSION CONTROL
            </p>
          </div>
        </div>

        {/* Spacer for mobile */}
        <div className="lg:hidden" />

        {/* Right side: Countdown + Focus Toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block w-64">
            <ExamCountdown />
          </div>

          <button
            onClick={toggleFocusMode}
            className="glass glass-hover rounded-lg px-3 py-2 flex items-center gap-2 text-xs uppercase tracking-wider text-osd-text-dim hover:text-osd-green transition-colors"
            title="Modaliteti Fokus"
          >
            <Focus className="w-4 h-4" />
            <span className="hidden sm:inline">Fokus</span>
          </button>
        </div>
      </div>
    </header>
  );
}
