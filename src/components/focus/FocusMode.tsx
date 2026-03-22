"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useAppStore } from "@/store/useAppStore";
import glossaryData from "@/data/glossary.json";
import {
  X,
  Play,
  Pause,
  RotateCcw,
  AlertTriangle,
  Timer,
  Eye,
  EyeOff,
  ChevronRight,
} from "lucide-react";

export default function FocusMode() {
  const { focusMode, toggleFocusMode, setFocusTimer, setTimerRunning } =
    useAppStore();
  const [currentEntry, setCurrentEntry] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [tabWarning, setTabWarning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(focusMode.timerSeconds);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Random entry on mount
  useEffect(() => {
    // eslint-disable-next-line
    setCurrentEntry(Math.floor(Math.random() * glossaryData.entries.length));
  }, []);

  // Timer countdown
  useEffect(() => {
    if (focusMode.timerRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setTimerRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [focusMode.timerRunning, timeLeft, setTimerRunning]);

  // Tab visibility detection
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && focusMode.active) {
        setTabWarning(true);
        // Also try to show a notification
        if ("Notification" in window && Notification.permission === "granted") {
          new Notification("⚠ SYSTEM WARNING", {
            body: "Focus breach detected! Return to your mission.",
            icon: "/icons/icon-192.png",
          });
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Request notification permission
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [focusMode.active]);

  const handleNextEntry = useCallback(() => {
    setCurrentEntry((prev) => (prev + 1) % glossaryData.entries.length);
    setShowAnswer(false);
  }, []);

  const handleResetTimer = () => {
    setTimeLeft(focusMode.timerSeconds);
    setTimerRunning(false);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  if (!focusMode.active) return null;

  const entry = glossaryData.entries[currentEntry];

  return (
    <div className="focus-overlay flex flex-col items-center justify-center p-6">
      {/* Tab Warning Overlay */}
      {tabWarning && (
        <div className="fixed inset-0 z-[110] bg-osd-warn/10 flex items-center justify-center animate-float-in">
          <div className="glass glow-warn rounded-2xl p-8 max-w-md mx-4 text-center">
            <AlertTriangle className="w-12 h-12 text-osd-warn mx-auto mb-4" />
            <h2 className="text-lg font-bold text-osd-warn uppercase tracking-wider mb-2">
              System Warning
            </h2>
            <p className="text-sm text-osd-text-dim mb-4">
              Focus breach detected! You left the mission area.
            </p>
            <button
              onClick={() => setTabWarning(false)}
              className="bg-osd-warn/20 text-osd-warn border border-osd-warn/30 rounded-lg px-6 py-2 text-xs uppercase tracking-wider hover:bg-osd-warn/30 transition-colors"
            >
              Acknowledge & Resume
            </button>
          </div>
        </div>
      )}

      {/* Exit button */}
      <button
        onClick={toggleFocusMode}
        className="absolute top-4 right-4 glass glass-hover rounded-lg p-2 text-osd-text-dim hover:text-osd-warn transition-colors"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Focus header */}
      <div className="text-center mb-8">
        <p className="text-[10px] uppercase tracking-[0.5em] text-osd-accent mb-2">
          Modaliteti Fokus
        </p>
        <h2 className="text-xs text-osd-text-dim">
          Translate the TGW-related term
        </h2>
      </div>

      {/* Timer */}
      <div className="glass rounded-2xl px-8 py-4 mb-8">
        <div className="flex items-center gap-4">
          <Timer className="w-4 h-4 text-osd-text-dim" />
          <span
            className={`text-3xl font-bold tabular-nums ${
              timeLeft <= 10 ? "text-osd-warn animate-flicker" : "text-osd-accent"
            } text-glow-accent`}
          >
            {formatTime(timeLeft)}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setTimerRunning(!focusMode.timerRunning)}
              className="text-osd-text-dim hover:text-osd-accent transition-colors"
            >
              {focusMode.timerRunning ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4" />
              )}
            </button>
            <button
              onClick={handleResetTimer}
              className="text-osd-text-dim hover:text-osd-accent transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Challenge card */}
      <div className="glass glow-accent rounded-2xl p-8 max-w-lg w-full text-center">
        {/* German term */}
        <p className="text-2xl font-bold text-osd-accent text-glow-accent mb-2">
          {entry.german}
        </p>
        <p className="text-xs text-osd-text-dim mb-6">Pl: {entry.plural}</p>

        {/* Answer section */}
        {showAnswer ? (
          <div className="animate-float-in">
            <p className="text-lg text-osd-green text-glow-green font-semibold">
              {entry.english}
            </p>
            <p className="text-xs text-osd-text-dim mt-3 italic">
              &quot;{entry.example}&quot;
            </p>
          </div>
        ) : (
          <button
            onClick={() => setShowAnswer(true)}
            className="flex items-center gap-2 mx-auto text-osd-text-dim hover:text-osd-accent transition-colors"
          >
            <Eye className="w-4 h-4" />
            <span className="text-xs uppercase tracking-wider">
              Reveal Translation
            </span>
          </button>
        )}
      </div>

      {/* Next button */}
      <button
        onClick={handleNextEntry}
        className="mt-6 bg-osd-accent/20 text-osd-accent border border-osd-accent/30 rounded-lg px-6 py-3 text-xs uppercase tracking-wider hover:bg-osd-accent/30 transition-colors flex items-center gap-2"
      >
        Next Term
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Timer presets */}
      <div className="mt-6 flex items-center gap-2">
        <span className="text-[10px] text-osd-text-dim uppercase tracking-widest">
          Timer:
        </span>
        {[60, 120, 300, 600].map((secs) => (
          <button
            key={secs}
            onClick={() => {
              setFocusTimer(secs);
              setTimeLeft(secs);
              setTimerRunning(false);
            }}
            className={`px-2 py-1 rounded text-[10px] transition-colors ${
              focusMode.timerSeconds === secs
                ? "bg-osd-accent/15 text-osd-accent border border-osd-accent/30"
                : "text-osd-text-muted hover:text-osd-text-dim"
            }`}
          >
            {secs >= 60 ? `${secs / 60}m` : `${secs}s`}
          </button>
        ))}
      </div>
    </div>
  );
}
