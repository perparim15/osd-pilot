"use client";

import ModuleCard from "@/components/dashboard/ModuleCard";
import ExamCountdown from "@/components/dashboard/ExamCountdown";
import PWAInstallButton from "@/components/dashboard/PWAInstallButton";
import { useAppStore } from "@/store/useAppStore";
import { Activity, Shield, TrendingUp } from "lucide-react";

export default function DashboardPage() {
  const modules = useAppStore((s) => s.modules);
  const learnedRedemittel = useAppStore((s) => s.learnedRedemittel);
  const sentencesCompleted = useAppStore((s) => s.sentencesCompleted);

  const avgHealth =
    Math.round(
      (modules.lesen + modules.hoeren + modules.schreiben + modules.sprechen) / 4
    );

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Welcome banner */}
      <div className="animate-float-in">
        <div className="flex items-center gap-2 mb-1">
          <Shield className="w-4 h-4 text-osd-accent" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-osd-text-dim">
            Mission Overview
          </span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-osd-text">
          Willkommen (Mirësevjen), <span className="text-osd-accent text-glow-accent">Pilot</span>
        </h1>
        <p className="text-xs text-osd-text-dim mt-1">
          ÖSD B1 Exam preparation dashboard. All systems monitored.
        </p>
      </div>

      {/* PWA Install Banner */}
      <div className="animate-float-in" style={{ animationDelay: "0.05s" }}>
        <PWAInstallButton />
      </div>

      {/* Countdown (visible on mobile) */}
      <div className="sm:hidden animate-float-in" style={{ animationDelay: "0.1s" }}>
        <ExamCountdown />
      </div>

      {/* Quick stats */}
      <div
        className="grid grid-cols-3 gap-3 animate-float-in"
        style={{ animationDelay: "0.15s" }}
      >
        <div className="glass rounded-xl p-3 text-center">
          <Activity className="w-4 h-4 text-osd-accent mx-auto mb-1" />
          <p className="text-lg font-bold text-osd-accent">{avgHealth}%</p>
          <p className="text-[9px] text-osd-text-dim uppercase tracking-widest">
            Shëndeti Mesatar
          </p>
        </div>
        <div className="glass rounded-xl p-3 text-center">
          <TrendingUp className="w-4 h-4 text-osd-green mx-auto mb-1" />
          <p className="text-lg font-bold text-osd-green">
            {learnedRedemittel.length}
          </p>
          <p className="text-[9px] text-osd-text-dim uppercase tracking-widest">
            Redemittel
          </p>
        </div>
        <div className="glass rounded-xl p-3 text-center">
          <Shield className="w-4 h-4 text-osd-amber mx-auto mb-1" />
          <p className="text-lg font-bold text-osd-amber">{sentencesCompleted}</p>
          <p className="text-[9px] text-osd-text-dim uppercase tracking-widest">
            Sentences
          </p>
        </div>
      </div>

      {/* Module cards grid */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-4 bg-osd-accent rounded-full" />
          <h2 className="text-xs uppercase tracking-[0.3em] text-osd-text-dim">
            Module Systems
          </h2>
        </div>
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-float-in"
          style={{ animationDelay: "0.2s" }}
        >
          <ModuleCard moduleKey="lesen" />
          <ModuleCard moduleKey="hoeren" />
          <ModuleCard moduleKey="schreiben" />
          <ModuleCard moduleKey="sprechen" />
        </div>
      </div>

      {/* System status footer */}
      <div
        className="glass rounded-xl p-4 animate-float-in"
        style={{ animationDelay: "0.3s" }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-osd-green animate-pulse" />
            <span className="text-[10px] text-osd-text-dim uppercase tracking-widest">
              All systems operational
            </span>
          </div>
          <span className="text-[10px] text-osd-text-muted">
            v1.0 — OSD Pilot B1
          </span>
        </div>
      </div>
    </div>
  );
}
