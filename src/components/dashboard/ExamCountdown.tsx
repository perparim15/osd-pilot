"use client";

import { useState, useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";
import { formatCountdown } from "@/lib/utils";
import { Rocket, Settings, X } from "lucide-react";

export default function ExamCountdown() {
  const { examDate, setExamDate } = useAppStore();
  const [mounted, setMounted] = useState(false);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, total: 0, expired: false });
  const [editing, setEditing] = useState(false);
  const [dateInput, setDateInput] = useState("");

  // Only start countdown after client mount to avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
    setCountdown(formatCountdown(examDate));
  }, [examDate]);

  useEffect(() => {
    if (!mounted) return;
    const interval = setInterval(() => {
      setCountdown(formatCountdown(examDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [examDate, mounted]);

  const handleSaveDate = () => {
    if (dateInput) {
      setExamDate(new Date(dateInput).toISOString());
      setEditing(false);
    }
  };

  return (
    <div className="glass glass-hover rounded-xl p-4 sm:p-6 animate-float-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Rocket className="w-4 h-4 text-osd-accent" />
          <span className="text-xs uppercase tracking-widest text-osd-text-dim">
            Koha deri në Provim
          </span>
        </div>
        <button
          onClick={() => { setEditing(!editing); setDateInput(""); }}
          className="text-osd-text-dim hover:text-osd-accent transition-colors"
        >
          {editing ? <X className="w-4 h-4" /> : <Settings className="w-4 h-4" />}
        </button>
      </div>

      {editing ? (
        <div className="flex flex-col gap-3">
          <label className="text-xs text-osd-text-dim">Set ÖSD Exam Date</label>
          <input
            type="date"
            value={dateInput}
            onChange={(e) => setDateInput(e.target.value)}
            className="bg-osd-surface-2 border border-osd-border rounded-lg px-3 py-2 text-sm text-osd-text focus:border-osd-accent focus:outline-none"
          />
          <button
            onClick={handleSaveDate}
            className="bg-osd-accent/20 text-osd-accent border border-osd-accent/30 rounded-lg px-4 py-2 text-sm hover:bg-osd-accent/30 transition-colors"
          >
            Lock Target
          </button>
        </div>
      ) : !mounted ? (
        <div className="grid grid-cols-4 gap-2 sm:gap-4">
          {[
            { label: "DAYS" },
            { label: "HRS" },
            { label: "MIN" },
            { label: "SEC" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="text-xl sm:text-3xl font-bold text-osd-accent text-glow-accent tabular-nums">
                --
              </div>
              <div className="text-[10px] sm:text-xs text-osd-text-dim tracking-widest mt-1">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      ) : countdown.expired ? (
        <div className="text-center py-4">
          <p className="text-2xl font-bold text-osd-green text-glow-green animate-flicker">
            MISSION DEPLOYED
          </p>
          <p className="text-xs text-osd-text-dim mt-2">Exam day has arrived. Viel Erfolg!</p>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-2 sm:gap-4">
          {[
            { value: countdown.days, label: "DAYS" },
            { value: countdown.hours, label: "HRS" },
            { value: countdown.minutes, label: "MIN" },
            { value: countdown.seconds, label: "SEC" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="text-xl sm:text-3xl font-bold text-osd-accent text-glow-accent tabular-nums">
                {String(item.value).padStart(2, "0")}
              </div>
              <div className="text-[10px] sm:text-xs text-osd-text-dim tracking-widest mt-1">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
