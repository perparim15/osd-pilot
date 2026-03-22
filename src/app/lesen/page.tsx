import LesenTest from "@/components/lesen/LesenTest";
import { BookOpen } from "lucide-react";

export default function LesenPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-float-in">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <BookOpen className="w-5 h-5 text-osd-accent" />
          <h1 className="text-xl sm:text-2xl font-bold text-osd-text uppercase tracking-wider">
            Lesen <span className="text-osd-accent text-glow-accent">Module</span>
          </h1>
        </div>
        <p className="text-xs text-osd-text-dim">
          Lexim: Test comprehension and vocabulary.
        </p>
      </div>

      {/* Test Component */}
      <LesenTest />
    </div>
  );
}
