"use client";

import { useAppStore, type ModuleHealth } from "@/store/useAppStore";
import { getHealthColor } from "@/lib/utils";
import { BookOpen, Headphones, PenTool, Mic } from "lucide-react";
import Link from "next/link";

const MODULE_CONFIG: {
  key: keyof ModuleHealth;
  name: string;
  nameEn: string;
  icon: React.ElementType;
  href: string;
  description: string;
}[] = [
  {
    key: "lesen",
    name: "Lesen",
    nameEn: "Lexim",
    icon: BookOpen,
    href: "/lesen",
    description: "Text comprehension & vocabulary",
  },
  {
    key: "hoeren",
    name: "Hören",
    nameEn: "Dëgjim",
    icon: Headphones,
    href: "/glossary",
    description: "Audio understanding & response",
  },
  {
    key: "schreiben",
    name: "Schreiben",
    nameEn: "Shkrim",
    icon: PenTool,
    href: "/schreiben",
    description: "AI-powered writing feedback",
  },
  {
    key: "sprechen",
    name: "Sprechen",
    nameEn: "Të folur",
    icon: Mic,
    href: "/builder",
    description: "Oral fluency & sentence building",
  },
];

function HealthRing({ value, size = 72 }: { value: number; size?: number }) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;
  const colorClass = getHealthColor(value);

  // Map tailwind class to actual color
  const colorMap: Record<string, string> = {
    "text-osd-green": "#39ff14",
    "text-osd-accent": "#00d4ff",
    "text-osd-amber": "#ffb800",
    "text-osd-warn": "#ff3b3b",
  };

  const strokeColor = colorMap[colorClass] || "#00d4ff";

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="health-ring -rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#222222"
          strokeWidth="4"
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{ transition: "stroke-dashoffset 0.8s ease-out" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={`text-sm font-bold ${colorClass}`}>{value}%</span>
      </div>
    </div>
  );
}

export default function ModuleCard({
  moduleKey,
}: {
  moduleKey: keyof ModuleHealth;
}) {
  const modules = useAppStore((s) => s.modules);
  const config = MODULE_CONFIG.find((m) => m.key === moduleKey)!;
  const value = modules[moduleKey];
  const Icon = config.icon;

  return (
    <Link href={config.href} className="block group">
      <div className="glass glass-hover rounded-xl p-4 sm:p-5 transition-all duration-300 group-hover:scale-[1.02]">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Icon className="w-4 h-4 text-osd-accent" />
              <h3 className="text-sm font-semibold text-osd-text uppercase tracking-wider">
                {config.name}
              </h3>
            </div>
            <p className="text-xs text-osd-text-dim">{config.nameEn}</p>
          </div>
          <HealthRing value={value} size={64} />
        </div>

        {/* Description */}
        <p className="text-xs text-osd-text-muted mb-3">{config.description}</p>

        {/* Status bar */}
        <div className="w-full h-1 bg-osd-surface-2 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${value}%`,
              background: value >= 80 ? "#39ff14" : value >= 50 ? "#00d4ff" : value >= 25 ? "#ffb800" : "#ff3b3b",
            }}
          />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-3">
          <span className="text-[10px] uppercase tracking-widest text-osd-text-dim">
            Gjendja e Sistemit
          </span>
          <span className={`text-[10px] uppercase tracking-widest ${getHealthColor(value)}`}>
            {value >= 80 ? "OPTIMALE" : value >= 50 ? "NOMINALE" : value >= 25 ? "E DEGRADUAR" : "KRITIKE"}
          </span>
        </div>
      </div>
    </Link>
  );
}

export { MODULE_CONFIG };
