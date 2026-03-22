import SchreibenModule from "@/components/schreiben/SchreibenModule";
import { PenTool } from "lucide-react";

export default function SchreibenPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-float-in">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <PenTool className="w-5 h-5 text-osd-accent" />
          <h1 className="text-xl sm:text-2xl font-bold text-osd-text uppercase tracking-wider">
            Schreiben <span className="text-osd-accent text-glow-accent">Module</span>
          </h1>
        </div>
        <p className="text-xs text-osd-text-dim">
          Shkrim: Write in German and receive AI-powered B1-level feedback.
        </p>
      </div>

      {/* Writing Component */}
      <SchreibenModule />
    </div>
  );
}
