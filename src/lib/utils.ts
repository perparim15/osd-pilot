import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatCountdown(targetDate: string): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
  expired: boolean;
} {
  const now = new Date().getTime();
  const target = new Date(targetDate).getTime();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0, expired: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
    total: diff,
    expired: false,
  };
}

export function getHealthColor(value: number): string {
  if (value >= 80) return "text-osd-green";
  if (value >= 50) return "text-osd-accent";
  if (value >= 25) return "text-osd-amber";
  return "text-osd-warn";
}

export function getHealthGlow(value: number): string {
  if (value >= 80) return "glow-green";
  if (value >= 50) return "glow-accent";
  return "glow-warn";
}
